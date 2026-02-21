
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CheckCircle2, MapPin, Play, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <div className="relative overflow-hidden bg-background">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-gradient-to-b from-primary/20 via-primary/5 to-transparent blur-3xl opacity-40 pointer-events-none" />

      <div className="container mx-auto px-4 pt-20 pb-32 relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-8">

          <Badge variant="outline" className="px-4 py-2 rounded-full border-primary/50 text-primary bg-primary/10 backdrop-blur-sm animate-fade-in-up">
            <span className="mr-2">✨</span> The Future of Gig Work is Here
          </Badge>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-gray-400 drop-shadow-sm">
            Find Your Next Gig with <br />
            <span className="text-primary">AI Precision</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
            Gigpai connects talent with opportunity using **Gemini 1.5 Pro** video analysis and real-time location matching.
            Discover jobs via **Gig Reels**, get rated by AI, and get hired instantly.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4">

            <Link href="/auth">
              <Button size="lg" className="h-12 px-8 text-lg rounded-full bg-primary hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/25">
                Get Started <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="h-12 px-8 text-lg rounded-full border-white/10 bg-white/5 hover:bg-white/10 backdrop-blur-md">
              <Play className="mr-2 h-5 w-5" /> Watch Demo
            </Button>
          </div>

          <div className="mt-16 w-full grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <FeatureCard
              icon={<Zap className="h-6 w-6 text-yellow-400" />}
              title="AI Skill Rating"
              description="Vertex AI analyzes your video portfolio to give you a verified 1-5 star skill rating."
            />
            <FeatureCard
              icon={<MapPin className="h-6 w-6 text-blue-400" />}
              title="Hyper-Local Matching"
              description="Find gigs within walking distance using our precise Google Maps integration."
            />
            <FeatureCard
              icon={<CheckCircle2 className="h-6 w-6 text-green-400" />}
              title="Instant Verification"
              description="Smart resume parsing and automated background checks speed up hiring."
            />
          </div>
        </div>
      </div>

      {/* Footer / Gradient */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <Card className="bg-card/50 border-white/5 backdrop-blur-sm hover:bg-card/80 transition-all duration-300 group">
      <CardContent className="p-6 space-y-4">
        <div className="p-3 bg-white/5 w-fit rounded-xl group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  )
}
