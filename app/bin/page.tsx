"use client"

export default function Contact() {
    return (
        <div className="absolute inset-0 flex items-center justify-center">
            <div className="win98-window bg-[#c0c0c0] p-4 max-w-md mx-4">
                <div className="win98-title-bar bg-gradient-to-r from-[#0A246A] to-[#A6CAF0] text-white px-2 py-1 flex justify-between items-center mb-2">
                    <span className="text-sm font-bold">Contact Information</span>
                </div>
                <div className="p-4">
                    <h2 className="text-lg font-bold mb-4">Get In Touch</h2>
                    <div className="space-y-3">
                        <div className="flex items-center"><span className="mr-2">📧</span> your.email@example.com</div>
                        <div className="flex items-center"><span className="mr-2">🔗</span> linkedin.com/in/yourprofile</div>
                        <div className="flex items-center"><span className="mr-2">🐙</span> github.com/yourusername</div>
                        <div className="flex items-center"><span className="mr-2">🌐</span> yourwebsite.com</div>
                    </div>
                </div>
            </div>
        </div>
    )
}
