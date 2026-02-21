
"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { ScrollArea } from "@/components/ui/scroll-area"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { LayoutDashboard, Compass, MessageSquare, User, Settings, Menu, LogOut, Map } from "lucide-react"
import { MobileNav } from "@/components/mobile-nav"

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> { }

export function DashboardSidebar({ className }: SidebarProps) {
    const pathname = usePathname()

    const routes = [
        {
            href: "/dashboard",
            label: "Overview",
            icon: LayoutDashboard,
            active: pathname === "/dashboard",
        },
        {
            href: "/dashboard/map",
            label: "Gig Map",
            icon: Map,
            active: pathname === "/dashboard/map",
        },
        {
            href: "/dashboard/explore",
            label: "Explore Gigs",
            icon: Compass,
            active: pathname === "/dashboard/explore",
        },
        {
            href: "/dashboard/messages",
            label: "Messages",
            icon: MessageSquare,
            active: pathname === "/dashboard/messages",
        },
        {
            href: "/dashboard/profile",
            label: "Profile",
            icon: User,
            active: pathname === "/dashboard/profile",
        },
        {
            href: "/dashboard/settings",
            label: "Settings",
            icon: Settings,
            active: pathname === "/dashboard/settings",
        },
    ]

    return (
        <div className={cn("pb-12 bg-card border-r h-full", className)}>
            <div className="space-y-4 py-4">
                <div className="px-3 py-2">
                    <h2 className="mb-2 px-4 text-lg font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-400">
                        Gigpai
                    </h2>
                    <div className="space-y-1">
                        {routes.map((route) => (
                            <Link
                                key={route.href}
                                href={route.href}
                                className={cn(
                                    "flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-all hover:text-primary hover:bg-primary/10",
                                    route.active ? "bg-primary/10 text-primary border-r-2 border-primary rounded-none" : "text-muted-foreground",
                                )}
                            >
                                <route.icon className="mr-3 h-4 w-4" />
                                {route.label}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
            <div className="absolute bottom-4 left-4 right-4">
                <Button variant="ghost" className="w-full justify-start text-red-400 hover:text-red-500 hover:bg-red-500/10">
                    <LogOut className="mr-2 h-4 w-4" /> Log Out
                </Button>
            </div>
        </div>
    )
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const [open, setOpen] = useState(false)

    return (

        <div className="flex h-screen overflow-hidden bg-background">
            {/* Desktop Sidebar - Hidden on Mobile */}
            <aside className="hidden md:flex w-64 flex-col fixed inset-y-0 z-50">
                <DashboardSidebar />
            </aside>

            {/* Main Content */}
            <main className="flex-1 md:ml-64 relative overflow-y-auto h-full scrollbar-hide">
                {/* Mobile Header (Logo only) */}
                <div className="md:hidden flex items-center justify-center h-14 border-b border-white/10 bg-black/50 backdrop-blur-lg sticky top-0 z-40">
                    <span className="font-bold text-lg bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-400">Gigpai</span>
                </div>

                <div className="container mx-auto p-4 md:p-8 pb-24 md:pb-8 min-h-screen">
                    {children}
                </div>
            </main>

            {/* Mobile Bottom Navigation */}
            <MobileNav />
        </div>
    )
}
