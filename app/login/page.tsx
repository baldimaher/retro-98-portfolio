"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
    const router = useRouter();

    const bootLines = [
        "Welcome to my portfolio website",
        "For a better experience use the desktop version",
        "",
        "File              : Portfolio Website",
        "Built with        : Framer",
        "",
        "Specialist        : Web Designer",
        "Years of Exp.     : 4",
        "Stack             : Figma, Framer, MySQL, PHP",
        "Languages         : English, Spanish",
        "",
        "Press Enter to load the website...",
    ];

    const [currentLine, setCurrentLine] = useState<number>(0);
    const [showLogin, setShowLogin] = useState<boolean>(false);
    const [password, setPassword] = useState<string>("");
    const [typedPassword, setTypedPassword] = useState<string>("");

    // Show boot lines one by one
    useEffect(() => {
        if (currentLine < bootLines.length) {
            const timer = setTimeout(() => {
                setCurrentLine((prev) => prev + 1);
            }, 200);
            return () => clearTimeout(timer);
        } else {
            // after finishing boot → wait 1s then show login
            setTimeout(() => setShowLogin(true), 1000);
        }
    }, [currentLine]);

    // Password auto typing effect
    useEffect(() => {
        if (showLogin) {
            const fakePassword = "1234567890"; // demo password
            let i = 0;

            // reset typedPassword each time login screen shows
            setTypedPassword("");

            const interval = setInterval(() => {
                if (i < fakePassword.length) {
                    setTypedPassword((prev) => prev + fakePassword.charAt(i));
                    i++;
                } else {
                    clearInterval(interval); // stop exactly at the end
                }
            }, 300);

            return () => clearInterval(interval);
        }
    }, [showLogin]);
    useEffect(() => {
        if (showLogin) {
            const audio = new Audio("/sounds/StartupSound.mp3");
            audio.play().catch(() => {});
        }
    }, [showLogin]);

    const handleLogin = () => {
        router.push("/landing");
    };

    return (
        <div className="h-screen w-screen flex items-center justify-center bg-black text-white font-mono text-sm">
            {/* Boot screen */}
            {!showLogin && (
                <div className={"h-screen w-screen p-4"}>
                    {bootLines.slice(0, currentLine).map((line, idx) => (
                        <div className={"pb-1 line-h"} key={idx}>{line}</div>
                    ))}
                </div>
            )}

            {/* Login screen */}
            {showLogin && (
                <div className="h-screen w-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-500 to-cyan-500">
                    <img
                        src="https://crafthousesvg.com/cdn/shop/files/FloralHighlandCow6PNGClipArt.jpg?v=1724871936" // replace with your user picture
                        alt="profile"
                        className="w-24 h-24 rounded-full mb-6 shadow-lg"
                    />
                    <div className="flex items-center space-x-2 justify-around items-end">
                       <div className={"flex flex-col"}>
                           <label htmlFor="login" className={"text-white font-bold text-xl"}> Enter password</label>
                           <input
                               id={'login'}
                               type="password"
                               value={typedPassword}
                               onChange={(e) => setPassword(e.target.value)}
                               className="px-3 py-2 border border-gray-400 rounded shadow-md text-black bg-white"
                               placeholder="Enter Password"
                           />
                       </div>
                        <button
                            onClick={handleLogin}
                            className="px-4 py-2 bg-gray-200 border border-gray-500 shadow-md hover:bg-gray-300 cursor-pointer text-black"
                        >
                            Confirm
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
