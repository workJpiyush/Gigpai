
"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea" // Need to install textarea or use Input
import { FileText, Upload, CheckCircle2, Loader2, Sparkles, User, Briefcase } from "lucide-react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

export default function OnboardingPage() {
    const router = useRouter()
    const [step, setStep] = useState(1)
    const [isAnalyzing, setIsAnalyzing] = useState(false)

    // Form State
    const [formData, setFormData] = useState({
        name: "",
        role: "",
        bio: "",
        skills: "",
        resume: null as File | null
    })

    // Real AI Analysis
    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        setIsAnalyzing(true)
        setFormData(prev => ({ ...prev, resume: file }))

        try {
            const uploadData = new FormData()
            uploadData.append("file", file)

            const response = await fetch("/api/ai/parse", {
                method: "POST",
                body: uploadData,
            })

            if (!response.ok) {
                const err = await response.json()
                throw new Error(err.error || "Failed to parse resume")
            }

            const data = await response.json()

            setFormData(prev => ({
                ...prev,
                name: data.full_name || prev.name || "User",
                role: data.suggested_role || prev.role || "Professional",
                bio: data.bio || prev.bio || "",
                skills: Array.isArray(data.skills) ? data.skills.join(", ") : data.skills || ""
            }))
            setStep(2)
            toast.success("AI successfully parsed your resume!")
        } catch (error: any) {
            console.error(error)
            toast.error(error.message || "AI parsing failed. Please enter manually.")
            setStep(2) // Fallback to manual entry
        } finally {
            setIsAnalyzing(false)
        }
    }

    const handleComplete = () => {
        router.push("/dashboard")
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background overflow-hidden relative">
            {/* Background Orbs */}
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="w-full max-w-md z-10">
                <div className="mb-8 text-center space-y-2">
                    <h1 className="text-3xl font-bold tracking-tight">Create Your Profile</h1>
                    <p className="text-muted-foreground">step {step} of 3</p>
                    <div className="flex h-1 w-full bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-primary"
                            initial={{ width: "0%" }}
                            animate={{ width: `${(step / 3) * 100}%` }}
                        />
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div
                            key="step1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                        >
                            <Card className="p-6 space-y-6 bg-white/5 border-white/10 backdrop-blur-md">
                                <div className="text-center space-y-2">
                                    <div className="mx-auto h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center">
                                        <Sparkles className="h-6 w-6 text-primary" />
                                    </div>
                                    <h2 className="text-xl font-semibold">Instant AI Setup</h2>
                                    <p className="text-sm text-muted-foreground">
                                        Upload your resume and let our Vertex AI extract your details instantly.
                                    </p>
                                </div>

                                <div className="relative border-2 border-dashed border-white/20 rounded-xl p-8 hover:bg-white/5 transition-colors group cursor-pointer text-center">
                                    <Input
                                        type="file"
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        onChange={handleFileUpload}
                                        accept=".pdf,.doc,.docx"
                                    />
                                    {isAnalyzing ? (
                                        <div className="flex flex-col items-center gap-2">
                                            <Loader2 className="h-8 w-8 text-primary animate-spin" />
                                            <span className="text-sm">Analyzing soft skills...</span>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center gap-2">
                                            <Upload className="h-8 w-8 text-muted-foreground group-hover:text-primary transition-colors" />
                                            <span className="text-sm font-medium">Drop valid Resume (PDF)</span>
                                            <span className="text-xs text-muted-foreground">or click to browse</span>
                                        </div>
                                    )}
                                </div>

                                <div className="text-center">
                                    <Button variant="link" className="text-xs text-muted-foreground" onClick={() => setStep(2)}>
                                        Skip for manual entry
                                    </Button>
                                </div>
                            </Card>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                        >
                            <Card className="p-6 space-y-6 bg-white/5 border-white/10 backdrop-blur-md">
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label>Full Name</Label>
                                        <div className="relative">
                                            <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                            <Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="pl-10" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Role / Profession</Label>
                                        <div className="relative">
                                            <Briefcase className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                            <Input value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} className="pl-10" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Skills (Auto-detected)</Label>
                                        <Input value={formData.skills} onChange={(e) => setFormData({ ...formData, skills: e.target.value })} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Bio</Label>
                                        <textarea
                                            className="flex min-h-[80px] w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                            value={formData.bio}
                                            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <Button className="w-full" onClick={() => setStep(3)}>
                                    Confirm & Continue
                                </Button>
                            </Card>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="text-center"
                        >
                            <div className="mx-auto mb-6 h-20 w-20 bg-green-500/20 rounded-full flex items-center justify-center animate-in zoom-in duration-500">
                                <CheckCircle2 className="h-10 w-10 text-green-500" />
                            </div>
                            <h2 className="text-2xl font-bold mb-2">You're All Set!</h2>
                            <p className="text-muted-foreground mb-8 max-w-xs mx-auto">
                                Your AI Portfolio is ready. You can now start swiping on gigs or post your own.
                            </p>
                            <Button size="lg" className="w-full rounded-full bg-white text-black hover:bg-gray-200" onClick={handleComplete}>
                                Go to Dashboard
                            </Button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    )
}
