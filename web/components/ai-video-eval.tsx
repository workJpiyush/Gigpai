
"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Video, VideoOff, RefreshCw, Sparkles, CheckCircle2, Loader2, Play } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

export function AIVideoEval() {
    const [isRecording, setIsRecording] = useState(false);
    const [videoBlob, setVideoBlob] = useState<Blob | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [results, setResults] = useState<any | null>(null);

    const videoRef = useRef<HTMLVideoElement>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const chunksRef = useRef<Blob[]>([]);

    const startCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }

            const mediaRecorder = new MediaRecorder(stream);
            mediaRecorderRef.current = mediaRecorder;
            chunksRef.current = [];

            mediaRecorder.ondataavailable = (e) => {
                if (e.data.size > 0) chunksRef.current.push(e.data);
            };

            mediaRecorder.onstop = () => {
                const blob = new Blob(chunksRef.current, { type: "video/webm" });
                setVideoBlob(blob);
                setPreviewUrl(URL.createObjectURL(blob));
                // Stop all tracks
                stream.getTracks().forEach(track => track.stop());
            };

            mediaRecorder.start();
            setIsRecording(true);
            toast.info("Recording started. Introduce yourself!");
        } catch (err) {
            toast.error("Could not access camera/microphone");
        }
    };

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop();
            setIsRecording(false);
        }
    };

    const handleAnalyze = async () => {
        if (!videoBlob) return;

        setIsAnalyzing(true);
        try {
            const formData = new FormData();
            formData.append("file", videoBlob, "intro.webm");

            const response = await fetch("/api/ai/analyze-video", {
                method: "POST",
                body: formData,
            });

            if (!response.ok) throw new Error("Analysis failed");

            const data = await response.json();
            setResults(data);
            toast.success("AI Analysis Complete!");
        } catch (error) {
            toast.error("Failed to analyze video. Please try again.");
        } finally {
            setIsAnalyzing(false);
        }
    };

    return (
        <Card className="bg-black/40 backdrop-blur-xl border-white/10 overflow-hidden shadow-2xl">
            <CardContent className="p-0">
                <div className="relative aspect-video bg-black/60 flex items-center justify-center">
                    <AnimatePresence mode="wait">
                        {!previewUrl ? (
                            <video
                                key="live"
                                ref={videoRef}
                                autoPlay
                                muted
                                playsInline
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <video
                                key="preview"
                                src={previewUrl}
                                controls
                                className="w-full h-full object-cover"
                            />
                        )}
                    </AnimatePresence>

                    {/* Overlays */}
                    <div className="absolute top-4 left-4 z-10">
                        <Badge variant="outline" className="bg-black/60 backdrop-blur-md border-white/20 text-white flex items-center gap-1.5 py-1">
                            <Sparkles className="h-3.5 w-3.5 text-primary" />
                            AI Soft Skills Evaluator
                        </Badge>
                    </div>

                    {!isRecording && !previewUrl && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 z-20">
                            <Button onClick={startCamera} className="rounded-full bg-primary hover:bg-primary/90 px-8 py-6 h-auto text-lg shadow-xl shadow-primary/20">
                                <Video className="mr-2 h-6 w-6" /> Start Recording
                            </Button>
                        </div>
                    )}

                    {isRecording && (
                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20">
                            <Button onClick={stopRecording} variant="destructive" className="rounded-full px-8 py-6 h-auto text-lg animate-pulse">
                                Stop Recording
                            </Button>
                        </div>
                    )}
                </div>

                <div className="p-6 space-y-6">
                    <AnimatePresence>
                        {previewUrl && !results && (
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-4">
                                <div className="flex justify-between items-center bg-white/5 p-4 rounded-xl border border-white/10">
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium">Video Recorded</p>
                                        <p className="text-xs text-muted-foreground">Ready for AI analysis</p>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button variant="ghost" size="sm" onClick={() => { setPreviewUrl(null); setResults(null); }} className="hover:bg-white/10">
                                            <RefreshCw className="h-4 w-4 mr-2" /> Redo
                                        </Button>
                                        <Button onClick={handleAnalyze} disabled={isAnalyzing} className="bg-primary hover:bg-primary/90">
                                            {isAnalyzing ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Sparkles className="h-4 w-4 mr-2" />}
                                            Analyze Skills
                                        </Button>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {results && (
                            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-4">
                                <div className="flex items-center justify-between pb-2 border-b border-white/10">
                                    <h3 className="font-bold text-lg flex items-center gap-2">
                                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                                        AI Analysis Result
                                    </h3>
                                    <p className="text-2xl font-black text-primary">{results.total_score}/10</p>
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    {results.details?.map((detail: any, idx: number) => (
                                        <div key={idx} className="bg-white/5 p-3 rounded-lg border border-white/5">
                                            <p className="text-xs text-muted-foreground uppercase tracking-wider">{detail.skill}</p>
                                            <div className="flex justify-between items-end mt-1">
                                                <span className="font-bold text-sm">{detail.score}/10</span>
                                            </div>
                                            <p className="text-[10px] text-gray-400 mt-1 line-clamp-2">{detail.reason}</p>
                                        </div>
                                    ))}
                                </div>
                                <Button variant="outline" className="w-full bg-white/5 border-white/10" onClick={() => { setPreviewUrl(null); setResults(null); }}>
                                    Try Again
                                </Button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </CardContent>
        </Card>
    );
}
