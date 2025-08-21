"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"

interface MusicPlayerProps {
    onClose: () => void
}

const MusicPlayer: React.FC<MusicPlayerProps> = ({ onClose }) => {
    const [isPlaying, setIsPlaying] = useState(false)
    const [volume, setVolume] = useState(50)
    const [currentTrackIndex, setCurrentTrackIndex] = useState(0)
    const [currentTime, setCurrentTime] = useState(0)
    const [duration, setDuration] = useState(0)

    const audioRef = useRef<HTMLAudioElement | null>(null)

    const tracks = [
        { title: "Retro Vibes - Track 01", src: "/sounds/track1.mp3" },
        { title: "Retro Vibes - Track 02", src: "/sounds/track2.mp3" },
        { title: "Retro Vibes - Track 03", src: "/sounds/track3.mp3" },
    ]

    const currentTrack = tracks[currentTrackIndex]

    // Handle play/pause
    const togglePlay = () => {
        if (!audioRef.current) return
        if (isPlaying) {
            audioRef.current.pause()
        } else {
            audioRef.current.play()
        }
        setIsPlaying(!isPlaying)
    }

    // Handle volume
    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = volume / 100
        }
    }, [volume])

    // Handle time updates
    const handleTimeUpdate = () => {
        if (audioRef.current) {
            setCurrentTime(audioRef.current.currentTime)
            setDuration(audioRef.current.duration)
        }
    }

    // Format time (MM:SS)
    const formatTime = (time: number) => {
        if (isNaN(time)) return "00:00"
        const minutes = Math.floor(time / 60)
        const seconds = Math.floor(time % 60)
        return `${minutes}:${seconds < 10 ? `0${seconds}` : seconds}`
    }

    // Handle next/prev track
    const nextTrack = () => {
        setCurrentTrackIndex((currentTrackIndex + 1) % tracks.length)
    }

    const prevTrack = () => {
        setCurrentTrackIndex((currentTrackIndex - 1 + tracks.length) % tracks.length)
    }
    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.currentTime = 0
            audioRef.current.play().then(() => setIsPlaying(true))
                .catch(err => console.error("Auto-play blocked:", err))
        }
    }, [currentTrackIndex])
    return (
        <div className="fixed inset-0 bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="win98-window bg-win98-gray w-full max-w-md animate-window-open">
                <div className="win98-title-bar">
                    <span className="font-bold text-sm">Windows Media Player</span>
                    <button
                        className="w-6 h-6 bg-win98-gray text-black border border-win98-dark-gray hover:bg-red-500 hover:text-white text-xs font-bold"
                        onClick={onClose}
                    >
                        ×
                    </button>
                </div>
                <div className="win98-menu-bar">
                    <span className="text-sm">File Edit View Player Help</span>
                </div>
                <div className="p-4 text-black font-mono text-sm min-h-[200px]">
                    {/* Audio element */}
                    <audio
                        ref={audioRef}
                        src={currentTrack.src}
                        onTimeUpdate={handleTimeUpdate}
                        onEnded={nextTrack}
                    />

                    {/* Display */}
                    <div className="win98-border-inset p-3 mb-4">
                        <div className="text-center mb-2">♪ ♫ ♪ ♫ ♪ ♫ ♪ ♫</div>
                        <div className="text-center text-xs">{currentTrack.title}</div>
                        <div className="text-center text-xs mt-1">
                            {isPlaying ? "► PLAYING" : "⏸ PAUSED"} | {formatTime(currentTime)} / {formatTime(duration)}
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="flex justify-center space-x-2 mb-4">
                        <button className="win98-button text-xs px-2" onClick={prevTrack}>⏮</button>
                        <button className="win98-button text-xs px-3" onClick={togglePlay}>
                            {isPlaying ? "⏸" : "▶"}
                        </button>
                        <button
                            className="win98-button text-xs px-2"
                            onClick={() => {
                                if (audioRef.current) {
                                    audioRef.current.pause()
                                    audioRef.current.currentTime = 0
                                    setIsPlaying(false)
                                }
                            }}
                        >
                            ⏹
                        </button>
                        <button className="win98-button text-xs px-2" onClick={nextTrack}>⏭</button>
                    </div>

                    {/* Volume */}
                    <div className="flex items-center space-x-2">
                        <span className="text-xs">🔊</span>
                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={volume}
                            onChange={(e) => setVolume(Number(e.target.value))}
                            className="flex-1 h-2 bg-win98-dark-gray rounded-none win98-border-inset"
                        />
                        <span className="text-xs w-8">{volume}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MusicPlayer
