'use client';

import { useState } from "react";

import Timer from "./components/Timer";
import { SessionType } from "./types";

export default function Home() {   
    const workDuration = 25 * 60;
    const shortBreakDuration = 5 * 60;
    const longBreakDuration = 15 * 60;

    const [backgroundColour, setBackgroundColour] = useState("bg-black");

    const handleSessionChange = (session: SessionType) => {
        if (session === 'work') {
            setBackgroundColour('bg-black');
        } else if (session === 'longBreak') {
            setBackgroundColour('bg-cyan-900');
        } else {
            setBackgroundColour('bg-red-900');
        }
    };

    return (
        <div className={`font-sans min-h-screen p-8 pb-20 gap-16 sm:p-20 transition-colors duration-700 ease-in-out ${backgroundColour} flex flex-col items-center justify-start`}>
            <Timer
            workDuration={workDuration}
            shortBreakDuration={shortBreakDuration}
            longBreakDuration={longBreakDuration}
            onSessionChange={handleSessionChange}
            />
        </div>
  );
}
