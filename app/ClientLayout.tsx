"use client";

import { usePathname } from "next/navigation";
import Desktop from "@/components/Desktop";
import Taskbar from "@/components/Taskbar";

export default function ClientLayout({
                                         children,
                                     }: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    // Pages where we hide Desktop and Taskbar
    const hideUI = pathname === "/login" || pathname === "/404";

    return (
        <div className="h-screen w-screen overflow-hidden relative">
            {!hideUI && (
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url('/windows-98-forest-wallpaper.png')`,
                    }}
                />
            )}

            {/* Show Desktop & Taskbar only if not hidden */}
            {!hideUI && <Desktop />}
            <main className="absolute inset-0">{children}</main>
            {!hideUI && <Taskbar />}
        </div>
    );
}
