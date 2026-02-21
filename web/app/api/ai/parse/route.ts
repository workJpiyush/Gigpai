
import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { PDFParse } from "pdf-parse";

// Cache the AI model
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_API_KEY || "");
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const file = formData.get("file") as File;

        if (!file) {
            return NextResponse.json({ error: "No file provided" }, { status: 400 });
        }

        // Convert PDF to text using the new pdf-parse class structure
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        const parser = new PDFParse({ data: buffer });
        const data = await parser.getText();
        const resumeText = data.text;

        if (!resumeText) {
            return NextResponse.json({ error: "Could not extract text from PDF" }, { status: 400 });
        }

        const prompt = `
      You are an expert resume parser for a Gen Z gig platform called Gigpai. 
      Parse the following resume text and return a JSON object ONLY. 
      Do not include markdown formatting or backticks.
      
      JSON fields:
      - full_name: string
      - email: string
      - bio: A catchy, energetic 2-sentence bio for a gig profile.
      - skills: string[] (A mix of 5-8 hard and soft skills)
      - suggested_role: A short title like 'Frontend Developer' or 'Motion Designer'

      Resume Text: ${resumeText}
    `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text().trim();

        // Remove markdown backticks if Gemini includes them
        const jsonString = text.replace(/```json/g, "").replace(/```/g, "").trim();

        try {
            const parsedData = JSON.parse(jsonString);
            return NextResponse.json(parsedData);
        } catch (e) {
            console.error("AI returned invalid JSON:", text);
            return NextResponse.json({ error: "AI failed to produce valid JSON" }, { status: 500 });
        }
    } catch (error: any) {
        console.error("Resume Parsing Error:", error);
        return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
    }
}
