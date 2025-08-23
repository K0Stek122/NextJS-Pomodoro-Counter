import React from 'react';

interface PomodoroCounterProps {
    currentPhase: string;
    pomodoroCount: number;
}

const PomodoroCounter: React.FC<PomodoroCounterProps> = ({ currentPhase, pomodoroCount }) => {
    const calculatePomodoros = () => {
        let str = "⬤".repeat(pomodoroCount);
        str = str.replace(/(...)./g, "$1◯");
        return str;
    };
    return (
        <div>
            <h1 className="max-w-xs w-50">
                Current Phase: {currentPhase.charAt(0).toUpperCase() + currentPhase.match(/[A-Z]+(?![a-z])|[A-Z]?[a-z]+|\d+/g)?.join(' ').slice(1)}
            </h1>
            <h1>Pomodoros Completed: {pomodoroCount}</h1>
            <h1 className="max-w-xs w-50 break-words">{calculatePomodoros()}</h1>
        </div>
    );
};

export default PomodoroCounter;