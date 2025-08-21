"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { useIsMobile } from "@/hooks/use-mobile"
import Link from "next/link"

interface WindowProps {
  title: string
  icon?: string
  children: React.ReactNode
  isActive: boolean
  initialPosition?: { x: number; y: number }
  width?: any
  height?: any
}

export default function Window({
  title,
  icon,
  children,
  isActive,
  initialPosition = { x: 100, y: 100 },
  width = 600,
  height = 400,
}: WindowProps) {
  const [position, setPosition] = useState(initialPosition)
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const windowRef = useRef<HTMLDivElement>(null)
  const isMobile = useIsMobile()

  const handleMouseDown = (e: React.MouseEvent) => {
    if (isMobile) return

    if (e.target === e.currentTarget || (e.target as HTMLElement).classList.contains("title-bar")) {
      setIsDragging(true)
      const rect = windowRef.current?.getBoundingClientRect()
      if (rect) {
        setDragOffset({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        })
      }
    }
  }

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging && !isMobile) {
        setPosition({
          x: Math.max(0, Math.min(window.innerWidth - width, e.clientX - dragOffset.x)),
          y: Math.max(0, Math.min(window.innerHeight - height - 40, e.clientY - dragOffset.y)),
        })
      }
    }

    const handleMouseUp = () => {
      setIsDragging(false)
    }

    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove)
      document.addEventListener("mouseup", handleMouseUp)
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseup", handleMouseUp)
    }
  }, [isDragging, dragOffset, width, height, isMobile])

  return (
    <div
      ref={windowRef}
      className={`win98-window window-open margin-[auto] ${isDragging ? "cursor-move" : ""}`}
      style={{
        left: position.x,
        top: position.y,
        width,
        height,
        zIndex: isActive ? 1000 : 999,
      }}
    >
      {/* Title Bar */}
      <div
        className={`title-bar flex items-center justify-between px-1 py-1 cursor-default ${isActive ? "win98-title-bar" : "win98-title-bar inactive"}`}
        onMouseDown={handleMouseDown}
      >
        <div className="flex items-center">
          <div className="w-3 h-3 sm:w-5 sm:h-5 mr-2">
            <div className="w-full h-full  flex justify-center items-center text-lg">
              {icon}
            </div>
          </div>
          <span className="text-white text-xs sm:text-[14px] font-bold select-none truncate">{title}</span>
        </div>

        <div className="flex">
          {!isMobile && (
            <>
              <button className="win98-button not-active w-3 h-3 sm:w-4 sm:h-4 mr-1 flex items-center justify-center text-xs">
                _
              </button>
              <button className="win98-button not-active  w-3 h-3 sm:w-4 sm:h-4 mr-1 flex items-center justify-center text-xs">
                □
              </button>
            </>
          )}
          <Link href="/descktop">
          <button
            className="win98-button w-4 h-4 sm:w-4 sm:h-4 flex items-center justify-center text-xs hover:bg-red-500"
          >
            ×
          </button>
          </Link>
        </div>
      </div>

      {/* Menu Bar */}
      <div className="bg-[#c0c0c0] border-b border-[#808080] px-1 py-1">
        <div className="flex text-xs overflow-x-auto cursor-default select-none">
          <span className="px-1 sm:px-2 py-1 whitespace-nowrap ">
            File
          </span>
          <span className="px-1 sm:px-2 py-1 whitespace-nowrap">
            Edit
          </span>
          <span className="px-1 sm:px-2 py-1 whitespace-nowrap">
            View
          </span>
          <span className="px-1 sm:px-2 py-1 whitespace-nowrap">
            Help
          </span>
        </div>
      </div>

      {/* Window Content */}
      <div className="flex-1 overflow-auto bg-[url('/blueSky.jpg')] bg-cover bg-center bg-no-repeat p-5 max-h-[80vh]" style={{ height: height - 60 }}>
         {children}
      </div>
    </div>
  )
}
