import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
    const baseStyles = "w-full py-3 rounded-lg font-medium text-base transition-colors duration-200 outline-none";
    const variants = {
        primary: "bg-primary text-white hover:bg-primary-hover",
        secondary: "bg-secondary text-dark hover:bg-opacity-80", // Light purple
        ghost: "bg-transparent text-dark border border-gray-300",
    };

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}

        </button>
    );
};

export default Button;
