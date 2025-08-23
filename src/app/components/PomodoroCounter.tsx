import React from 'react';

interface PomodoroCounterProps {
    currentPhase: string;
    pomodoroCount: number;
}

const PomodoroCounter: React.FC<PomodoroCounterProps> = ({ currentPhase, pomodoroCount }) => {
    return (
        <div>
            <h1>
                Current Phase: {currentPhase.charAt(0).toUpperCase() + currentPhase.match(/[A-Z]+(?![a-z])|[A-Z]?[a-z]+|\d+/g)?.join(' ').slice(1)}
            </h1>
            <h1>Pomodoros Completed: {pomodoroCount}</h1>
        </div>
    );
};

export default PomodoroCounter;