"use client"
import Desktop from "@/components/Desktop";

export default function DesktopPage() {
    return (
        <div className="h-screen w-screen overflow-hidden bg-[#008080] relative">
            {/* Desktop wallpaper */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('/windows-98-forest-wallpaper.png')` }}
            />
            <Desktop />
        </div>
    )
}
