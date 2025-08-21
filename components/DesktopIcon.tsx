"use client"

import { useState } from "react"
import { useIsMobile } from "@/hooks/use-mobile"

interface DesktopIconProps {
  id: string
  label: string
  icon: string
  position: { x: number; y: number }
  onClick?: () => void
}

export default function DesktopIcon({ id, label, icon, position, onClick }: DesktopIconProps) {
  const [isSelected, setIsSelected] = useState(false)
  const isMobile = useIsMobile()

  const handleClick = () => {
    setIsSelected(true)
    setTimeout(() => setIsSelected(false), 200)

    if (onClick) {
      onClick()
      console.log(onClick)
    }
  }

  return (
      <div
          className="absolute pointer-events-auto cursor-pointer select-none touch-manipulation z-[99]"
          style={{ left: position.x, top: position.y }}
          onClick={handleClick}
      >
        <div
            className={`flex flex-col items-center p-1 w-12 sm:w-16 ${
                isSelected ? "bg-[#316AC5] text-white" : "text-white"
            } hover:bg-[#316AC5] hover:text-white transition-colors rounded-sm`}
        >
          <div className="text-xl sm:text-2xl mb-1 filter drop-shadow-sm">{icon}</div>
          <span className="text-xs text-center leading-tight font-bold drop-shadow-sm break-words">
          {label}
        </span>
        </div>
      </div>
  )
}
