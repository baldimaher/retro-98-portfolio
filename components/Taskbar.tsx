"use client"

import { useState, useEffect } from "react"
import { useIsMobile } from "@/hooks/use-mobile"
import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Taskbar() {
  const [showStartMenu, setShowStartMenu] = useState(false)
  const isMobile = useIsMobile()
  const pathname = usePathname()
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
          now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      );
    };

    updateTime(); // set initial time
    const interval = setInterval(updateTime, 1000 * 60);

    return () => clearInterval(interval);
  }, []);

  const getButtonClass = (path: string) =>
      `win98-button px-1 sm:px-2 py-1 text-xs mr-1 touch-manipulation ${
          pathname.startsWith(path) ? "win98-button-active" : ""}`

  return (
    <div className="absolute bottom-0 left-0 right-0 h-8 sm:h-10 bg-[#c0c0c0] border-t-2 border-t-white border-r-2 border-r-[#808080] border-b-2 border-b-[#808080] border-l-2 border-l-white flex items-center px-1">
      {/* Start Button */}
      <div className="relative">
        <button
          className={`win98-button px-1 sm:px-2 py-1 text-xs font-bold flex items-center touch-manipulation ${
            showStartMenu ? "border-inset" : ""
          }`}
          onClick={() => setShowStartMenu(!showStartMenu)}
        >
          <div className="w-3 h-3 sm:w-4 sm:h-4 mr-1 bg-red-500 flex items-center justify-center text-white text-xs">
            ⊞
          </div>
          <span className="hidden sm:inline">Start</span>
        </button>
      </div>

      {/* Navigation Buttons */}
      <div className="flex ml-1 sm:ml-2 mr-1 sm:mr-2">
        <Link href="/landing">
          <button className={getButtonClass("/landing")}>
            🏠 {!isMobile && "landing"}
          </button>
        </Link>
        <Link href="/Portfolio">
          <button className={getButtonClass("/Portfolio")}>
            📁 {!isMobile && "Portfolio"}
          </button>
        </Link>
        <Link href="/Contact">
          <button className={getButtonClass("/Contact")}>
            📧 {!isMobile && "Contact"}
          </button>
        </Link>
      </div>

      <div className="flex-1 flex ml-1 sm:ml-2 overflow-x-auto">
      </div>

      <div className="win98-inset px-1 sm:px-2 py-1 bg-[#c0c0c0] text-xs flex-shrink-0">
        {time || "…"}
      </div>
    </div>
  )
}
