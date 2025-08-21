"use client"

import Window from "@/components/Window";
import { useIsMobile } from "@/hooks/use-mobile"

export default function Contact() {
    const isMobile = useIsMobile()
    return (
    <Window
        title="Contact me"
        icon={"📧"}
        isActive={true}
        initialPosition={{ x: isMobile ? 10 : 200, y: isMobile ? 10 :15 }}
        width={isMobile ? window.innerWidth - 20 : "40%"}
        height={isMobile ? window.innerHeight - 60 : '60vh'}
    >
        <div className=" inset-0 flex items-center justify-center h-full">
           <div>
               <h2 className="text-lg font-bold mb-4">Get In Touch</h2>
               <div className="space-y-3">
                   <div className="flex items-center"><span className="mr-2">📧</span> your.email@example.com</div>
                   <div className="flex items-center"><span className="mr-2">🔗</span> linkedin.com/in/yourprofile</div>
                   <div className="flex items-center"><span className="mr-2">🐙</span> github.com/yourusername</div>
                   <div className="flex items-center"><span className="mr-2">🌐</span> yourwebsite.com</div>
               </div>
           </div>
        </div>
    </Window>
    )
}
