
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

export default function CreateGigPage() {
    const { user } = useAuth();
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        pay: "",
        location_name: "",
        type: "Other",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) {
            toast.error("You must be logged in to post a gig");
            return;
        }

        setLoading(true);
        try {
            const { error } = await supabase.from("gigs").insert([
                {
                    creator_id: user.uid,
                    title: formData.title,
                    description: formData.description,
                    pay: Number(formData.pay),
                    location_name: formData.location_name,
                    type: formData.type,
                    status: "open",
                },
            ]);

            if (error) throw error;

            toast.success("Gig posted successfully!");
            router.push("/dashboard");
        } catch (error: any) {
            console.error(error);
            toast.error(error.message || "Failed to post gig");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <h1 className="text-2xl font-bold">Post a New Gig</h1>
            <form onSubmit={handleSubmit}>
                <Card className="p-6 space-y-4">
                    <div className="space-y-2">
                        <Label>Gig Title</Label>
                        <Input
                            required
                            placeholder="e.g. Wedding Photographer needed"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label>Description</Label>
                        <Textarea
                            required
                            placeholder="Describe the gig in detail..."
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Pay ($)</Label>
                            <Input
                                required
                                type="number"
                                placeholder="500"
                                className="bg-white/5 border-white/10"
                                value={formData.pay}
                                onChange={(e) => setFormData({ ...formData, pay: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>Location</Label>
                            <Input
                                required
                                placeholder="Bengaluru, India"
                                className="bg-white/5 border-white/10"
                                value={formData.location_name}
                                onChange={(e) => setFormData({ ...formData, location_name: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label>Gig Category</Label>
                        <div className="grid grid-cols-3 gap-2">
                            {["Video", "Photo", "Tech", "Design", "Marketing", "Event"].map((cat) => (
                                <Button
                                    key={cat}
                                    type="button"
                                    variant={formData.type === cat ? "default" : "outline"}
                                    className={cn(
                                        "h-10 text-xs",
                                        formData.type === cat ? "bg-primary text-white" : "bg-white/5 border-white/10"
                                    )}
                                    onClick={() => setFormData({ ...formData, type: cat })}
                                >
                                    {cat}
                                </Button>
                            ))}
                        </div>
                    </div>
                    <Button type="submit" className="w-full" disabled={loading}>
                        {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                        Post Gig
                    </Button>
                </Card>
            </form>
            <p className="text-muted-foreground text-sm text-center">
                This feature will soon use AI to enhance your description.
            </p>
        </div>
    );
}
