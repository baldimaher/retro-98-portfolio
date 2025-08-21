"use client"
import Link from "next/link"

interface Project {
  id: number
  title: string
  description: string
  image: string
  url: string
}

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const handleSeeProject = () => {
      window.location.href = project.url;
  }

  return (
    <div className="win98-window bg-[#c0c0c0] p-2 mb-2 sm:mb-4">
      {/* Project Image */}
      <div className="win98-inset mb-2 p-1 bg-white">
        <img
          src={project.image || "/placeholder.svg"}
          alt={project.title}
          className="w-full h-24 sm:h-32 object-cover"
        />
      </div>

      {/* Project Info */}
      <div className="mb-2">
        <h3 className="font-bold text-xs sm:text-sm mb-1 leading-tight">{project.title}</h3>
        <p className="text-xs text-gray-700 leading-tight line-clamp-2 sm:line-clamp-3">{project.description}</p>
      </div>

      {/* See Project Button */}
        <Link href={project.url}>
              <button
                className="win98-button px-2 sm:px-3 py-1 text-xs font-bold w-full hover:bg-[#d4d0c8] touch-manipulation"
              >
                See Project
              </button>
        </Link>
    </div>
  )
}
