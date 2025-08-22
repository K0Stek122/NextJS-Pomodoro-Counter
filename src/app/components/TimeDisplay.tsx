import React from 'react';

type TimeDisplayProps = {
    time: number;
};

const TimeDisplay: React.FC<TimeDisplayProps> = ({ time }) => {
    const formatTime = (seconds: number): string => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;

        return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };
    return (
        <h1 className="text-4xl font-mono font-bold">
            {formatTime(time)}
        </h1>
    );
};

export default TimeDisplay;