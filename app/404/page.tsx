"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function NotFound() {
    const router = useRouter();
    useEffect(() => {
        // Play 404 sound on first load / refresh
        const audio = new Audio("/sounds/404.mp3"); // <-- Place file in /public/sounds
        audio.play().catch(() => {});

    }, [router]);

    return (
        <div className="flex items-center justify-center h-screen bg-[#0000AA] text-white text-center font-mono">
        <div>
                <div className="text-[80px] font-bold">:(</div>
                <p className="text-lg mt-4">:Error 404</p>
                <p className="mt-2">
                    An error has occurred. To continue:
                </p>
                <p className="mt-2">
                    Press the <span className="underline">'Restart Website'</span> button.
                </p>
                <p className="mt-4 text-sm">
                    Press <span className="font-bold">CTRL+ALT+DEL</span> to restart your
                    computer. If you do this, you will lose any unsaved information in all
                    open applications.
                </p>
                <p className="mt-4">Error: 0E : N404 : PT.C0111</p>
                <button
                    onClick={() => router.push("/login")}
                    className="mt-8 border border-white px-4 py-2 hover:bg-white hover:text-[#0000AA] transition-all duration-200"
                >
                    Restart Website →
                </button>
            </div>
        </div>
    );
}
