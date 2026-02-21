
"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Heart,
    Share2,
    MapPin,
    DollarSign,
    MessageCircle,
    ArrowRight,
    TrendingUp,
    Briefcase
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

interface Gig {
    id: string;
    title: string;
    description: string;
    pay: number;
    location_name: string;
    type: string;
    image?: string;
    creator_id: string;
}

export function GigReels() {
    const [gigs, setGigs] = useState<Gig[]>([]);
    const [loading, setLoading] = useState(true);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        async function fetchGigs() {
            const { data, error } = await supabase
                .from("gigs")
                .select("*")
                .eq("status", "open")
                .order("created_at", { ascending: false });

            if (data) setGigs(data);
            setLoading(false);
        }
        fetchGigs();
    }, []);

    if (loading) {
        return (
            <div className="h-full w-full flex items-center justify-center bg-black">
                <div className="flex flex-col items-center gap-4">
                    <TrendingUp className="h-10 w-10 text-primary animate-pulse" />
                    <p className="text-muted-foreground text-sm uppercase tracking-widest animate-pulse">Loading Gigs...</p>
                </div>
            </div>
        );
    }

    return (
        <div
            className="h-[calc(100vh-4rem)] w-full overflow-y-scroll snap-y snap-mandatory bg-black scrollbar-hide"
            ref={containerRef}
        >
            {gigs.length > 0 ? (
                gigs.map((gig) => (
                    <div key={gig.id} className="h-full w-full snap-start relative overflow-hidden group">
                        {/* Background Image/Video Placeholder */}
                        <div className="absolute inset-0 z-0">
                            <img
                                src={gig.image || `https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1000`}
                                alt={gig.title}
                                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
                        </div>

                        {/* Content Overlay */}
                        <div className="absolute inset-0 z-10 p-6 flex flex-col justify-end">
                            <div className="max-w-[85%] space-y-4">
                                <div className="flex items-center gap-2">
                                    <Badge className="bg-primary/20 text-primary border-primary/30 backdrop-blur-md">
                                        {gig.type || "Gig"}
                                    </Badge>
                                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30 backdrop-blur-md flex items-center gap-1">
                                        <DollarSign className="h-3 w-3" /> {gig.pay}
                                    </Badge>
                                </div>

                                <div className="space-y-1">
                                    <h2 className="text-3xl font-black text-white leading-tight">{gig.title}</h2>
                                    <p className="text-sm text-gray-300 line-clamp-2 leading-relaxed">
                                        {gig.description}
                                    </p>
                                </div>

                                <div className="flex items-center gap-2 text-sm text-gray-400">
                                    <MapPin className="h-4 w-4 text-primary" />
                                    {gig.location_name}
                                </div>

                                <Button className="rounded-full bg-white text-black hover:bg-gray-200 px-8 py-6 h-auto text-lg font-bold shadow-2xl shadow-white/10 group/btn">
                                    Quick Apply <ArrowRight className="ml-2 h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
                                </Button>
                            </div>
                        </div>

                        {/* Side Actions Overlay */}
                        <div className="absolute right-4 bottom-24 z-20 flex flex-col items-center gap-6">
                            <div className="flex flex-col items-center gap-1 group/action" onClick={() => toast.success("Gig liked!")}>
                                <div className="p-3 bg-white/10 backdrop-blur-md rounded-full border border-white/10 cursor-pointer hover:bg-red-500/20 hover:border-red-500/30 transition-all active:scale-90">
                                    <Heart className="h-6 w-6 text-white group-hover/action:text-red-500 transition-colors" />
                                </div>
                                <span className="text-[10px] font-bold text-white/70">1.2k</span>
                            </div>

                            <div className="flex flex-col items-center gap-1 group/action" onClick={() => toast.info("Opening chat...")}>
                                <div className="p-3 bg-white/10 backdrop-blur-md rounded-full border border-white/10 cursor-pointer hover:bg-primary/20 hover:border-primary/30 transition-all active:scale-90">
                                    <MessageCircle className="h-6 w-6 text-white group-hover/action:text-primary transition-colors" />
                                </div>
                                <span className="text-[10px] font-bold text-white/70">24</span>
                            </div>

                            <div className="flex flex-col items-center gap-1 group/action" onClick={() => toast.success("Share link copied!")}>
                                <div className="p-3 bg-white/10 backdrop-blur-md rounded-full border border-white/10 cursor-pointer hover:bg-blue-500/20 hover:border-blue-500/30 transition-all active:scale-90">
                                    <Share2 className="h-6 w-6 text-white group-hover/action:text-blue-500 transition-colors" />
                                </div>
                                <span className="text-[10px] font-bold text-white/70">Share</span>
                            </div>

                            <Avatar className="h-10 w-10 border-2 border-primary shadow-xl cursor-pointer hover:scale-110 transition-transform">
                                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${gig.creator_id}`} />
                                <AvatarFallback className="bg-primary text-white font-bold">GP</AvatarFallback>
                            </Avatar>
                        </div>
                    </div>
                ))
            ) : (
                <div className="h-full w-full flex flex-col items-center justify-center text-center p-8 gap-4 bg-black">
                    <Briefcase className="h-12 w-12 text-muted-foreground" />
                    <p className="text-xl font-bold">No gigs found</p>
                    <p className="text-sm text-muted-foreground">Try adjusting your filters or post a new gig.</p>
                    <Button variant="outline" onClick={() => window.location.reload()}>Refresh</Button>
                </div>
            )}
        </div>
    );
}
