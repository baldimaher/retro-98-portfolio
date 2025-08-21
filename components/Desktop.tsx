"use client"

import DesktopIcon from "./DesktopIcon"
import { useIsMobile } from "@/hooks/use-mobile"
import { useRouter } from "next/navigation"


export default function Desktop() {
  const isMobile = useIsMobile()
  const router = useRouter()

  const icons = [
    {
      id: "computer",
      label: "My Computer",
      icon: "💻",
      position: isMobile ? { x: 10, y: 10 } : { x: 20, y: 20 },
      onClick: () => router.push("/404"),
    },
    {
      id: "portfolio",
      label: "My Portfolio",
      icon: "📁",
      position: isMobile ? { x: 10, y: 80 } : { x: 20, y: 100 },
      onClick: () => router.push("/Portfolio"),
    },
    {
      id: "recycle",
      label: "Recycle Bin",
      icon: "🗑️",
      position: isMobile ? { x: 10, y: 150 } : { x: 20, y: 180 },
      onClick: () => router.push("/bin"),
    },
    {
      id: "music",
      label: "Music",
      icon: "🎵",
      position: isMobile ? { x: 10, y: 220 } : { x: 20, y: 260 },
      onClick: () => router.push("/music"),
    },
  ]

  return (
    <div className="absolute inset-0 pointer-events-none">
      {icons.map((icon) => (
        <DesktopIcon
            key={icon.id}
            id={icon.id}
            label={icon.label}
            icon={icon.icon}
            position={icon.position}
            onClick={icon.onClick} />
      ))}
    </div>
  )
}
