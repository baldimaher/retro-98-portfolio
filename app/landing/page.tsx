"use client"

import {AccordionContent, AccordionTrigger} from "@/components/ui/accordion";
import Window from "@/components/Window";
import { useIsMobile } from "@/hooks/use-mobile"
import { Accordion, AccordionItem } from "@radix-ui/react-accordion";
export default function  () {
    const isMobile = useIsMobile()
    return (
        <Window
            title="My Portfolio"
            isActive={true}

            initialPosition={{ x: isMobile ? 10 : 200, y: isMobile ? 10 : 15 }}
            width={isMobile ? window.innerWidth - 20 : "80%"}
            height={isMobile ? window.innerHeight - 60 : '90vh'}
        >
            <div className="w-full max-h-[80vh]" >
                {/* Navigation */}
                <nav className="flex gap-4 justify-center p-4 bg-gray-100">
                    <a href="./Portfolio" className="px-4 py-2 border rounded bg-gradient-to-b from-gray-100 to-gray-400 hover:opacity-80">
                        Portfolio
                    </a>
                    <a href="#services" className="px-4 py-2 border rounded bg-gradient-to-b from-gray-100 to-gray-400 hover:opacity-80">
                        Services
                    </a>
                    <a href="#tools" className="px-4 py-2 border rounded bg-gradient-to-b from-gray-100 to-gray-400 hover:opacity-80">
                        Tools
                    </a>
                    <a href="#FAQ" className="px-4 py-2 border rounded bg-gradient-to-b from-gray-100 to-gray-400 hover:opacity-80">
                        FAQ
                    </a>
                    <a href="https://www.docdroid.net/WyjIuyO/fake-resume-pdf" target="_blank" rel="noopener noreferrer" className="px-4 py-2 border rounded bg-gradient-to-b from-gray-100 to-gray-400 hover:opacity-80">
                        Resume
                    </a>
                </nav>

                {/* Banner */}
                <section className="relative w-full h-72 flex flex-col items-center justify-center text-center text-white">
                    <img
                        src="https://framerusercontent.com/images/o3GwZDT6le2sn51WJTUP4c60Jg.png"
                        alt="banner"
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="relative z-10">
                        <h2 className="text-3xl font-bold">Web Design Services</h2>
                        <p className="text-lg">robertstanley@yahoo.com</p>
                    </div>
                </section>

                {/* Info Section */}
                <section className="flex flex-col md:flex-row gap-8 p-8">
                    {/* Profile Image */}
                    <div className="w-64 h-64 overflow-hidden rounded-lg">
                        <img
                            src="https://framerusercontent.com/images/v6koUYxQNpRHR4Qlbyog588BAQI.png"
                            alt="profile"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Info */}
                    <div className="flex-1 space-y-4">
                        <p className="text-green-600 font-semibold">Available for hire</p>
                        <a href="mailto:robertstanley@yahoo.com" className="text-blue-500 underline">
                            robertstanley@yahoo.com
                        </a>

                        <div>
                            <h3 className="font-bold">Socials</h3>
                            <p>
                                <span>/inst: </span>
                                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">
                                    @rob_98
                                </a>
                            </p>
                            <p>
                                <span>/x (twitter): </span>
                                <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">
                                    @rob98
                                </a>
                            </p>
                        </div>
                    </div>
                </section>

                {/* Name + Role */}
                <section className="text-center p-8 space-y-4">
                    <p className="text-lg font-semibold">Web Designer</p>
                    <h1 className="text-4xl font-bold">Robert Stanley</h1>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Designing websites that don’t just look good, but actually work. I
                        turn ideas into functional, user-friendly experiences, and I’m all
                        about keeping it clean, simple, and fun. Let’s make something awesome
                        together.
                    </p>
                </section>

                {/* Work Section */}
                <section className="p-8">
                    <h2 className="text-2xl font-bold mb-6">My Work</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            {
                                title: "Papernote",
                                img: "https://framerusercontent.com/images/R4Sz0fOFeJUrNxANQl2LyKMEjZk.jpg",
                                link: "./Portfolio/papernote",
                            },
                            {
                                title: "FoodSpot",
                                img: "https://framerusercontent.com/images/j96NyhleF9A2sH3hJOH72lpF8.png",
                                link: "./Portfolio/foodSpot",
                            },
                            {
                                title: "Zeto",
                                img: "https://framerusercontent.com/images/6wbhOUQ65RhMuUvkTT4zDU4w6k.jpg",
                                link: "./Portfolio/zeto",
                            },
                        ].map((work, i) => (
                            <div key={i} className="rounded-lg overflow-hidden shadow hover:shadow-lg transition">
                                <a href={work.link}>
                                    <img src={work.img} alt={work.title} className="w-full h-48 object-cover" />
                                </a>
                                <div className="p-4">
                                    <p className="font-semibold">{work.title}</p>
                                    <a
                                        href={work.link}
                                        className="inline-block mt-2 px-3 py-1 border rounded bg-gradient-to-b from-gray-100 to-gray-400"
                                    >
                                        See Project
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-6">
                        <p>Wanna see more? Check my portfolio page!</p>
                        <a href="./Portfolio" className="mt-2 inline-block px-4 py-2 border rounded bg-gradient-to-b from-gray-100 to-gray-400">
                            View My Portfolio
                        </a>
                    </div>
                </section>

                {/* Services Section */}
                <section id="services" className="p-8 ">
                    <h2 className="text-2xl font-bold mb-6">Services</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        {[
                            { title: "Web Design", desc: "From wireframes to final designs, I’ll craft a site that’s visually stunning and easy to use." },
                            { title: "UI/UX Design", desc: "Creating seamless, user-focused experiences that make every click count." },
                            { title: "Responsive Design", desc: "Your site will look amazing on every device—desktop, tablet, or smartphone." },
                            { title: "Website Updates & Maintenance", desc: "Already have a site? I can keep it fresh, functional, and glitch-free." },
                        ].map((s, i) => (
                            <div key={i} className="p-4 border rounded bg-white shadow-sm">
                                <h3 className="font-semibold">{s.title}</h3>
                                <p className="text-gray-600">{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>
                {/* Tools Section */}
                <section id="Tools" className="p-8 ">
                    <h2 className="text-2xl font-bold mb-6">Services</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        {[
                            { title: "Web Design", desc: "From wireframes to final designs, I’ll craft a site that’s visually stunning and easy to use." },
                            { title: "UI/UX Design", desc: "Creating seamless, user-focused experiences that make every click count." },
                            { title: "Responsive Design", desc: "Your site will look amazing on every device—desktop, tablet, or smartphone." },
                            { title: "Website Updates & Maintenance", desc: "Already have a site? I can keep it fresh, functional, and glitch-free." },
                        ].map((s, i) => (
                            <div key={i} className="p-4 border rounded bg-white shadow-sm">
                                <h3 className="font-semibold">{s.title}</h3>
                                <p className="text-gray-600">{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>
                {/* FAQ Section */}
                <section id="FAQ" className="p-8 ">
                    <h2 className="text-2xl font-bold mb-6">FAQ</h2>
                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="item-1">
                            <AccordionTrigger>What is this project about?</AccordionTrigger>
                            <AccordionContent>
                                This is a portfolio project built with Next.js, Tailwind, and Radix UI.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="item-2">
                            <AccordionTrigger>Which technologies are used?</AccordionTrigger>
                            <AccordionContent>
                                The stack includes React, Next.js, Tailwind CSS, and Radix UI.
                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="item-3">
                            <AccordionTrigger>Can I use this accordion anywhere?</AccordionTrigger>
                            <AccordionContent>
                                Yes! Just import it and pass your own items. It supports single or multiple open states.
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </section>

            </div>
        </Window>

    )
}

