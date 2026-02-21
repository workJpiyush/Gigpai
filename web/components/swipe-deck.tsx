
"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useTransform, useAnimation, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X, Heart, MapPin, DollarSign, Briefcase, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function SwipeDeck() {
    const [gigs, setGigs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchGigs = async () => {
            const { data, error } = await supabase
                .from("gigs")
                .select("*")
                .eq("status", "open")
                .order("created_at", { ascending: false });

            if (!error && data) {
                setGigs(data);
            }
            setLoading(false);
        };

        fetchGigs();
    }, []);

    const removeCard = (id: string) => {
        setGigs((prev) => prev.filter((gig) => gig.id !== id));
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[50vh]">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center justify-center h-[calc(100vh-12rem)] w-full relative overflow-hidden">
            <div className="relative w-full max-w-sm aspect-[3/4]">
                <AnimatePresence>
                    {gigs.map((gig, index) => (
                        <SwipeCard
                            key={gig.id}
                            data={gig}
                            active={index === 0} // Show the first card in the stack
                            removeCard={removeCard}
                        />
                    ))}
                </AnimatePresence>
                {gigs.length === 0 && (
                    <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-card/10 rounded-3xl border-2 border-dashed border-white/10">
                        <Briefcase className="h-12 w-12 text-muted-foreground mb-4" />
                        <h3 className="text-lg font-medium">No gigs found</h3>
                        <p className="text-muted-foreground mt-2">Check back later or try changing your filters.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

function SwipeCard({ data, active, removeCard }: { data: any, active: boolean, removeCard: (id: string) => void }) {
    const x = useMotionValue(0);
    const rotate = useTransform(x, [-200, 200], [-18, 18]);
    const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

    const controls = useAnimation();

    useEffect(() => {
        if (active) {
            controls.start({ scale: 1, opacity: 1, transition: { duration: 0.3 } });
        }
    }, [active, controls]);

    const handleDragEnd = async (event: any, info: any) => {
        const offset = info.offset.x;
        if (Math.abs(offset) > 100) {
            await controls.start({ x: offset < 0 ? -500 : 500 });
            removeCard(data.id);
        } else {
            controls.start({ x: 0 });
        }
    };

    if (!active) return null;

    return (
        <motion.div
            style={{ x, rotate, opacity }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={handleDragEnd}
            animate={controls}
            initial={{ scale: 0.95, opacity: 0 }}
            exit={{ x: x.get() < 0 ? -500 : 500, opacity: 0 }}
            className="absolute inset-0 cursor-grab active:cursor-grabbing"
        >
            <Card className="h-full w-full overflow-hidden border-0 shadow-2xl relative bg-black">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/90 pointer-events-none z-10" />

                {/* Placeholder image if none provided */}
                <img
                    src={data.image || `https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&q=80&w=600`}
                    alt={data.title}
                    className="h-full w-full object-cover"
                />

                <div className="absolute top-4 left-4 z-20">
                    <Badge className="bg-white/20 backdrop-blur-md text-white hover:bg-white/30 border-0">{data.type || "Gig"}</Badge>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 z-20 text-white space-y-2">
                    <h2 className="text-3xl font-bold leading-none">{data.title}</h2>
                    <div className="flex items-center gap-4 text-sm text-gray-300">
                        <span className="flex items-center"><MapPin className="mr-1 h-3 w-3" /> {data.location_name}</span>
                        <span className="flex items-center font-bold text-green-400"><DollarSign className="mr-0.5 h-3 w-3" /> {data.pay}</span>
                    </div>

                    <div className="pt-4 flex justify-center gap-6">
                        <Button size="lg" variant="outline" className="h-14 w-14 rounded-full border-2 border-red-500 text-red-500 hover:bg-red-500/20 hover:text-red-400 bg-transparent transition-transform hover:scale-110" onClick={() => removeCard(data.id)}>
                            <X className="h-8 w-8" />
                        </Button>
                        <Button size="lg" className="h-14 w-14 rounded-full bg-green-500 text-white hover:bg-green-600 shadow-xl shadow-green-500/30 transition-transform hover:scale-110" onClick={() => removeCard(data.id)}>
                            <Heart className="h-8 w-8 fill-current" />
                        </Button>
                    </div>
                </div>
            </Card>
        </motion.div>
    )
}
