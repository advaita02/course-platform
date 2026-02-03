"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import SidebarUser from "./SidebarUser";
import { usePathname } from "next/navigation";

import { LayoutDashboard, BookOpen, Users } from "lucide-react";

const menu = [
    {
        label: "Dashboard",
        href: "/admin",
        icon: LayoutDashboard,
    },
    {
        label: "Courses",
        href: "/admin/courses",
        icon: BookOpen,
    },
    {
        label: "Users",
        href: "/admin/users",
        icon: Users,
    },
];

export default function SideBar() {
    const pathname = usePathname();
    const isMenuActive = (href: string) => {
        if (href === "/admin") {
            return pathname === "/admin";
        }

        return pathname === href || pathname.startsWith(href + "/");
    };

    return (
        <aside className="flex h-screen w-64 flex-col border-r bg-background px-4 py-6">
            <div>
                <div className="mb-6 text-lg font-semibold">Lesson.</div>

                <Separator className="mb-4" />

                <nav className="space-y-2">
                    {menu.map((item) => {
                        const Icon = item.icon;
                        const isActive = isMenuActive(item.href);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "block rounded-md px-3 py-2 text-sm font-medium transition-colors",
                                    isActive
                                        ? "bg-muted text-foreground"
                                        : "text-muted-foreground hover:bg-muted hover:text-foreground",
                                )}
                            >
                                <div className="flex items-center">
                                    <Icon className="h-4 w-4 mr-2" />
                                    <span>{item.label}</span>
                                </div>
                            </Link>
                        );
                    })}
                </nav>
            </div>
            <SidebarUser />
        </aside>
    );
}
