
"use client";

import { useEffect, useState } from "react";
import { APIProvider, Map, AdvancedMarker } from "@vis.gl/react-google-maps";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Navigation, Clock, Search, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { supabase } from "@/lib/supabase";

export default function GigMap() {
    const [selectedGig, setSelectedGig] = useState<any | null>(null);
    const [gigs, setGigs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchGigs = async () => {
            const { data, error } = await supabase
                .from("gigs")
                .select("*")
                .eq("status", "open");

            if (!error && data) {
                setGigs(data);
            }
            setLoading(false);
        };

        fetchGigs();
    }, []);

    return (
        <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!}>
            <div className="relative w-full h-[calc(100vh-10rem)] rounded-xl overflow-hidden border border-white/10 shadow-2xl">

                {/* Floating Search Bar */}
                <div className="absolute top-4 left-4 right-4 z-10 max-w-md mx-auto">
                    <div className="relative">
                        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input className="pl-10 h-10 bg-black/60 backdrop-blur-md border-white/10 text-white placeholder:text-gray-400 rounded-full" placeholder="Search gigs near me..." />
                    </div>
                </div>

                {loading ? (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-sm z-20">
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    </div>
                ) : null}

                <Map
                    defaultCenter={{ lat: 12.9716, lng: 77.5946 }} // Bengaluru default
                    defaultZoom={12}
                    mapId="DEMO_MAP_ID"
                    gestureHandling={"greedy"}
                    disableDefaultUI={true}
                    style={{ width: "100%", height: "100%" }}
                    className="map-container"
                >
                    {gigs.map((gig) => {
                        // Placeholder: If geometry is missing, we use mock random offset from center for demo
                        const lat = gig.location_geom?.coordinates?.[1] || 12.9716 + (Math.random() - 0.5) * 0.1;
                        const lng = gig.location_geom?.coordinates?.[0] || 77.5946 + (Math.random() - 0.5) * 0.1;

                        return (
                            <AdvancedMarker
                                key={gig.id}
                                position={{ lat, lng }}
                                onClick={() => setSelectedGig(gig)}
                            >
                                <div className="relative group cursor-pointer transition-transform duration-300 hover:scale-110">
                                    <div className="absolute -inset-2 bg-primary/30 rounded-full blur-md animate-pulse pointer-events-none" />
                                    <div className="relative flex items-center justify-center h-10 w-10 bg-background border-2 border-primary rounded-full shadow-lg">
                                        <MapPin className="h-5 w-5 text-primary" />
                                    </div>
                                    <Badge className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black text-white whitespace-nowrap z-20 pointer-events-none">
                                        ${gig.pay}
                                    </Badge>
                                </div>
                            </AdvancedMarker>
                        );
                    })}
                </Map>

                {/* Selected Gig Card */}
                {selectedGig && (
                    <div className="absolute bottom-4 left-4 right-4 z-20 md:w-96 md:left-auto md:right-4 animate-in slide-in-from-bottom-10 fade-in duration-300">
                        <Card className="bg-black/80 backdrop-blur-md border border-white/10 shadow-2xl">
                            <CardHeader className="pb-2">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <Badge variant="outline" className="mb-2 border-primary/50 text-primary">{selectedGig.type}</Badge>
                                        <CardTitle className="text-lg text-white">{selectedGig.title}</CardTitle>
                                    </div>
                                    <Button variant="ghost" size="sm" onClick={() => setSelectedGig(null)} className="h-6 w-6 p-0 rounded-full hover:bg-white/10">✕</Button>
                                </div>
                            </CardHeader>
                            <CardContent className="pb-2 text-sm text-gray-300 space-y-2">
                                <div className="flex items-center gap-2">
                                    <MapPin className="h-4 w-4 text-blue-400" />
                                    <span>{selectedGig.location_name}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock className="h-4 w-4 text-green-400" />
                                    <span>Posted {new Date(selectedGig.created_at).toLocaleDateString()}</span>
                                </div>
                            </CardContent>
                            <CardFooter className="pt-2 gap-2">
                                <Button className="flex-1 bg-primary hover:bg-primary/90 text-white font-semibold shadow-lg shadow-primary/20">
                                    Apply Now <Navigation className="ml-2 h-4 w-4" />
                                </Button>
                                <Button variant="outline" className="bg-white/5 border-white/10 hover:bg-white/10" title="Watch Reel">
                                    <Clock className="h-4 w-4 text-primary" />
                                </Button>
                            </CardFooter>
                        </Card>
                    </div>
                )}
            </div>
        </APIProvider>
    );
}
