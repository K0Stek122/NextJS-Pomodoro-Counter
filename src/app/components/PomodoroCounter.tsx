import React from 'react';

interface PomodoroCounterProps {
    currentPhase: string;
    pomodoroCount: number;
}

const PomodoroCounter: React.FC<PomodoroCounterProps> = ({ currentPhase, pomodoroCount }) => {
    return (
        <div>
            <h1>Current Phase: {currentPhase}</h1>
            <h1>Pomodoros Completed: {pomodoroCount}</h1>
        </div>
    );
};

export default PomodoroCounter;