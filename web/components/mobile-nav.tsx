
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { LayoutDashboard, Compass, MessageSquare, User, Map, PlusCircle } from "lucide-react"

export function MobileNav() {
    const pathname = usePathname()

    if (pathname === "/" || pathname.startsWith("/auth")) return null

    const routes = [
        {
            href: "/dashboard",
            label: "Home",
            icon: LayoutDashboard,
            active: pathname === "/dashboard",
        },
        {
            href: "/dashboard/map",
            label: "Map",
            icon: Map,
            active: pathname === "/dashboard/map",
        },
        {
            href: "/dashboard/create",
            label: "Post",
            icon: PlusCircle,
            active: pathname === "/dashboard/create",
            primary: true,
        },
        {
            href: "/dashboard/explore",
            label: "Reels",
            icon: Compass,
            active: pathname === "/dashboard/explore",
        },
        {
            href: "/dashboard/profile",
            label: "Profile",
            icon: User,
            active: pathname === "/dashboard/profile",
        },
    ]

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-t border-white/10 pb-safe md:hidden">
            <div className="flex items-center justify-around h-16 px-2">
                {routes.map((route) => (
                    <Link
                        key={route.href}
                        href={route.href}
                        className={cn(
                            "flex flex-col items-center justify-center w-full h-full space-y-1 transition-all active:scale-95",
                            route.active ? "text-primary" : "text-muted-foreground hover:text-white"
                        )}
                    >
                        {route.primary ? (
                            <div className="bg-primary text-primary-foreground p-3 rounded-full mb-4 shadow-lg shadow-primary/30 border-4 border-black">
                                <route.icon className="h-6 w-6" />
                            </div>
                        ) : (
                            <>
                                <route.icon className={cn("h-6 w-6", route.active && "fill-current")} />
                                <span className="text-[10px] font-medium">{route.label}</span>
                            </>
                        )}
                    </Link>
                ))}
            </div>
        </div>
    )
}
