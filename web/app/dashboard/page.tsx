
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Star, MapPin, Clock, DollarSign, Sparkles, Briefcase } from "lucide-react";

export default function DashboardPage() {
    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
                <div className="flex items-center gap-2">
                    <Button>Create Gig</Button>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatsCard title="Total Earnings" value="$1,240" icon={<DollarSign className="h-4 w-4 text-green-400" />} trend="+12% from last month" />
                <StatsCard title="Active Gigs" value="3" icon={<Clock className="h-4 w-4 text-blue-400" />} trend="2 pending review" />
                <StatsCard title="AI Human Score" value="8.2" icon={<Sparkles className="h-4 w-4 text-primary" />} trend="Verified by Gemini 1.5" />
                <StatsCard title="Profile Views" value="342" icon={<MapPin className="h-4 w-4 text-purple-400" />} trend="+24% this week" />
            </div>

            {/* Recent Gigs Section */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4 bg-white/5 border-white/10 backdrop-blur-md overflow-hidden relative">
                    <div className="absolute top-0 right-0 p-4">
                        <Badge className="bg-primary/20 text-primary border-primary/20 animate-pulse">
                            AI Sync Active
                        </Badge>
                    </div>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Sparkles className="h-5 w-5 text-primary" /> Recommended Gigs
                        </CardTitle>
                        <CardDescription>
                            AI-matched gigs based on your soft skills rating of 8.2.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ScrollArea className="h-[400px] pr-4">
                            <div className="space-y-4">
                                {[
                                    { title: "Senior Motion Designer", price: "$450", match: "99%", type: "Video" },
                                    { title: "React Native Lead", price: "$1,200", match: "97%", type: "Tech" },
                                    { title: "Social Media Strategist", price: "$300", match: "94%", type: "Marketing" },
                                    { title: "Voice Over Artist", price: "$150", match: "92%", type: "Audio" },
                                    { title: "UI/UX Auditor", price: "$600", match: "89%", type: "Design" }
                                ].map((gig, i) => (
                                    <div key={i} className="group relative flex items-center justify-between p-4 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] transition-all border border-white/5 cursor-pointer">
                                        <div className="flex items-center gap-4">
                                            <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform">
                                                <Briefcase className="h-5 w-5 text-primary" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold tracking-tight">{gig.title}</p>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <Badge variant="outline" className="text-[10px] py-0 h-4 border-white/10 text-muted-foreground">{gig.type}</Badge>
                                                    <p className="text-[11px] text-muted-foreground flex items-center gap-1">
                                                        <MapPin className="h-3 w-3" /> 1.2km away
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex flex-col items-end gap-1.5">
                                            <span className="font-bold text-green-400 text-sm tracking-tighter">{gig.price}</span>
                                            <div className="flex items-center gap-1">
                                                <div className="h-1.5 w-12 bg-white/10 rounded-full overflow-hidden">
                                                    <div className="h-full bg-primary" style={{ width: gig.match }} />
                                                </div>
                                                <span className="text-[10px] font-medium text-primary">{gig.match}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </ScrollArea>
                    </CardContent>
                </Card>

                <Card className="col-span-3 bg-white/5 border-white/10">
                    <CardHeader>
                        <CardTitle>Live Activity</CardTitle>
                        <CardDescription>
                            Recent interactions on your profile.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-6">
                            <div className="relative pl-6 border-l border-white/10 space-y-6">
                                <ActivityItem text="New message from Creative Studio" time="5m ago" />
                                <ActivityItem text="Your application was viewed" time="1h ago" />
                                <ActivityItem text="New gig match found: Short Film Editor" time="3h ago" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

function StatsCard({ title, value, icon, trend }: { title: string, value: string, icon: React.ReactNode, trend: string }) {
    return (
        <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                    {title}
                </CardTitle>
                {icon}
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{value}</div>
                <p className="text-xs text-muted-foreground">
                    {trend}
                </p>
            </CardContent>
        </Card>
    )
}

function ActivityItem({ text, time }: { text: string, time: string }) {
    return (
        <div className="relative">
            <div className="absolute -left-[29px] top-1 h-3 w-3 rounded-full border border-primary bg-background" />
            <p className="text-sm font-medium leading-none">{text}</p>
            <p className="text-xs text-muted-foreground mt-1">{time}</p>
        </div>
    )
}
