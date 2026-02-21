
import { AuthForm } from "@/components/auth-form";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function AuthPage() {
    return (
        <div className="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden bg-background">

            {/* Background Effects */}
            <div className="absolute top-0 left-0 w-full h-full bg-[url('/grid-pattern.svg')] opacity-20 pointer-events-none" />
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-30 animate-pulse" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl opacity-30" />

            <div className="absolute top-8 left-8">
                <Link href="/">
                    <Button variant="ghost" className="gap-2 text-muted-foreground hover:text-primary">
                        <ArrowLeft className="h-4 w-4" /> Back
                    </Button>
                </Link>
            </div>

            <div className="w-full max-w-md px-4 relative z-10">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                        Gigpai
                    </h1>
                    <p className="text-sm text-muted-foreground mt-2">
                        The AI-powered gig marketplace
                    </p>
                </div>
                <AuthForm />
            </div>
        </div>
    );
}
