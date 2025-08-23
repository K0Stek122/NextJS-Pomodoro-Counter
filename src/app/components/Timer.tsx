'use client';

import React, { useState, useEffect, useRef } from 'react';
import TimeDisplay from './TimeDisplay';
import TimerControl from './TimerControl';
import PomodoroCounter from './PomodoroCounter';
import { SessionType } from '../types';

//type SessionType = 'work' | 'shortBreak' | 'longBreak';

type TimerProps = {
    onTimeChange?: (time: number) => void;
    workDuration?: number;
    shortBreakDuration?: number;
    longBreakDuration?: number;
    onSessionChange?: (session: SessionType) => void;
};

const Timer: React.FC<TimerProps> = ({
    onTimeChange,
    workDuration = 25 * 60,
    shortBreakDuration = 5 * 60,
    longBreakDuration = 15 * 60,
    onSessionChange,
}) => {
    const [currentSession, setCurrentSession] = useState<SessionType>('work')
    const [completedPomodoros, setCompletedPomodoros] = useState(0);

    const [time, setTime] = useState(workDuration);
    const [isRunning, setIsRunning] = useState(false);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const getCurrentDuration = () => {
        if (currentSession === 'work') {
            return workDuration;
        } else if (currentSession === 'shortBreak') {
            return shortBreakDuration;
        } else {
            return longBreakDuration;
        }
    };

    const handleSessionComplete = () => {
        setIsRunning(false);

        if (currentSession === 'work') {
            const newCompletedPomodoros = completedPomodoros + 1;
            setCompletedPomodoros(newCompletedPomodoros);

            if (newCompletedPomodoros % 4 === 0) {
                setCurrentSession('longBreak');
                setTime(longBreakDuration);
                onSessionChange?.('longBreak');
                
            } else {
                setCurrentSession('shortBreak');
                setTime(shortBreakDuration);
                onSessionChange?.('shortBreak');
            }
        } else {
            setCurrentSession('work');
            setTime(workDuration);
            onSessionChange?.('work');
        }
    }

    useEffect(() => { // Update current session when time runs out.
        if (time === 0 && isRunning) {
            handleSessionComplete();
        }
    });

    useEffect(() => { // Timer update
        if (isRunning) {
            intervalRef.current = setInterval(() => { //This runs every 1000ms.
                setTime(prevTime => {
                    const newTime = Math.max(0, prevTime - 1);
                    onTimeChange?.(newTime); //Updates the prop for usage in parent components.
                    if (newTime === 0) {
                        setIsRunning(false);
                    }
                    return newTime;
                });
            }, 1000);
        } else {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
                intervalRef.current = null;
            }
        }
        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isRunning, time, onTimeChange]);

    const handleStart = () => setIsRunning(true);
    const handleStop = () => setIsRunning(false);
    const handleReset = () => {
        setIsRunning(false);
        setTime(getCurrentDuration());
        onTimeChange?.(0);
    };
    const handleSkip = () => {
        setIsRunning(false);
        setTime(0);
        handleSessionComplete();
    }

    return (
        <div className="flex flex-col space-y-4 rounded-xs m-4 justify-center min-h-screen items-center">
            <TimeDisplay time={time} />
            <TimerControl
                isRunning={isRunning}
                onStart={handleStart}
                onStop={handleStop}
                onReset={handleReset}
                onSkip={handleSkip}
            />
            <PomodoroCounter currentPhase={currentSession} pomodoroCount={completedPomodoros}/>
        </div>
    );
};

export default Timer;