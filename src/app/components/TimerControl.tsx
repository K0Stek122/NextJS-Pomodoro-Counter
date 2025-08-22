import React from 'react';
import Button from './Button';

type TimerControlProps = {
    isRunning: boolean,
    onStart: () => void;
    onStop: () => void;
    onReset: () => void;
    onSkip: () => void;
};

const TimerControl: React.FC<TimerControlProps> = ({
    isRunning,
    onStart,
    onStop,
    onReset,
    onSkip
}) => {
    return (
        <div className="flex space-x-2">
            <Button
                buttonName={isRunning ? 'Stop' : 'Start'}
                onClick={isRunning ? onStop : onStart}
            />

            <Button
                buttonName='Reset'
                onClick={onReset}
            />

            <Button 
                buttonName='Skip'
                onClick={onSkip}
            />
        </div>
    );
};

export default TimerControl;