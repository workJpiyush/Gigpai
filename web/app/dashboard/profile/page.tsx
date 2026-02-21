
"use client";

import { useAuth } from "@/contexts/AuthContext";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Briefcase, Star, Settings, LogOut, Loader2, Sparkles, ShieldCheck } from "lucide-react";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { AIVideoEval } from "@/components/ai-video-eval";

export default function ProfilePage() {
    const { user, profile, loading } = useAuth();
    const router = useRouter();

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[50vh]">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    if (!user) {
        return (
            <div className="flex flex-col items-center justify-center h-[50vh] space-y-4">
                <h2 className="text-xl font-semibold">Not Signed In</h2>
                <Button onClick={() => router.push("/auth")}>Login to View Profile</Button>
            </div>
        );
    }

    const handleLogout = async () => {
        try {
            await auth.signOut();
            toast.success("Logged out successfully");
            router.push("/");
        } catch (error) {
            toast.error("Logout failed");
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 pb-20">
            {/* Header Profile Info */}
            <div className="relative h-48 rounded-xl bg-gradient-to-r from-primary/20 via-purple-500/10 to-blue-500/20 overflow-hidden border border-white/5">
                <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10" />
                <div className="absolute -bottom-16 left-8 flex items-end gap-6">
                    <Avatar className="h-32 w-32 border-4 border-background shadow-2xl">
                        <AvatarImage src={user.photoURL || ""} />
                        <AvatarFallback className="text-4xl bg-primary text-white">
                            {user.displayName?.charAt(0) || user.email?.charAt(0)}
                        </AvatarFallback>
                    </Avatar>
                </div>
                <div className="absolute top-4 right-4 flex gap-2">
                    <Button variant="outline" size="sm" className="bg-black/40 backdrop-blur-md border-white/10" onClick={() => router.push("/dashboard/settings")}>
                        <Settings className="h-4 w-4 mr-2" /> Settings
                    </Button>
                    <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-300 hover:bg-red-500/10" onClick={handleLogout}>
                        <LogOut className="h-4 w-4 mr-2" /> Logout
                    </Button>
                </div>
            </div>

            <div className="pt-20 px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Left Column: Basic Info */}
                <div className="space-y-6">
                    <div className="space-y-1">
                        <h1 className="text-3xl font-bold">{user.displayName || "Gigger"}</h1>
                        <p className="text-muted-foreground">{profile?.email}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">Creative</Badge>
                        <Badge variant="secondary" className="bg-blue-500/10 text-blue-400 border-blue-500/20">Pro</Badge>
                    </div>
                    <div className="space-y-4 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <MapPin className="h-4 w-4" /> Mumbai, India
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" /> 4.9 (24 Reviews)
                        </div>
                    </div>
                </div>

                {/* Right Column: Stats & Experience */}
                <div className="md:col-span-2 space-y-6">
                    <div className="grid grid-cols-3 gap-4">
                        <Card className="bg-card/50 border-white/5 p-4 flex flex-col items-center text-center">
                            <p className="text-2xl font-bold">12</p>
                            <p className="text-xs text-muted-foreground uppercase tracking-wider">Gigs Done</p>
                        </Card>
                        <Card className="bg-card/50 border-white/5 p-4 flex flex-col items-center text-center">
                            <p className="text-2xl font-bold">$4.2k</p>
                            <p className="text-xs text-muted-foreground uppercase tracking-wider">Earned</p>
                        </Card>
                        <Card className="bg-card/50 border-white/5 p-4 flex flex-col items-center text-center">
                            <p className="text-2xl font-bold">98%</p>
                            <p className="text-xs text-muted-foreground uppercase tracking-wider">Completion</p>
                        </Card>
                    </div>

                    <Card className="bg-card border-white/10">
                        <CardHeader>
                            <CardTitle className="text-lg flex items-center">
                                <Briefcase className="mr-2 h-5 w-5 text-primary" /> About Me
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-300 leading-relaxed">
                                {profile?.bio || "No bio added yet. Add a bio to help people know you better!"}
                            </p>
                        </CardContent>
                    </Card>

                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="h-5 w-5 text-primary" />
                            <h3 className="text-lg font-bold">AI Skills Verification</h3>
                        </div>
                        <p className="text-sm text-muted-foreground"> Record a 30-second intro to get an AI-certified soft skills rating. This increases your hiring probability by 40%.</p>
                        <AIVideoEval />
                    </div>
                </div>
            </div>
        </div>
    );
}
