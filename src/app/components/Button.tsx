import React from 'react';

interface ButtonProps {
    buttonName: string;
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
    disabled?: boolean
}

const Button: React.FC<ButtonProps> = ({ buttonName, onClick, disabled }) => {
    return (
        <button
            className="
            bg-gray-100
            text-black
            hover:bg-gray-400
            active:bg-gray-500
            rounded
            px-4
            py-2
            transition-colors
            hover:cursor-pointer
            "
            onClick={onClick} disabled={disabled}
        >
            {buttonName}
        </button>
    );
};

export default Button;