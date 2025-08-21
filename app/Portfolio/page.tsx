"use client"

import ProjectCard from "@/components/ProjectCard"
import Window from "@/components/Window"
import { useIsMobile } from "@/hooks/use-mobile"

const projects = [
    { id: 1, title: "Papernote", description: "Digital notes app", image: "/note-taking-app-interface.png", url: "Portfolio/papernote" },
    { id: 2, title: "FoodSpot", description: "Food delivery app", image: "/food-delivery-app-interface.png", url: "Portfolio/foodSpot" },
    { id: 3, title: "Zeto", description: "Portfolio template", image: "/dark-portfolio-website.png", url: "Portfolio/zeto" },
    { id: 4, title: "Fluido", description: "3D portfolio site", image: "/3d-designer-portfolio.png", url: "Portfolio/fluido" },
]

export default function Portfolio() {
    const isMobile = useIsMobile()

    return (
        <Window
            title="My Portfolio"
            icon={"📁"}
            isActive={true}
            initialPosition={{ x: isMobile ? 10 : 200, y: isMobile ? 10 :15 }}
            width={isMobile ? window.innerWidth - 20 : "80%"}
            height={isMobile ? window.innerHeight - 60 : '90vh'}
        >
            <div className="p-2 sm:p-4  h-full overflow-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-2 sm:gap-4">
                    {projects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </Window>
    )
}
