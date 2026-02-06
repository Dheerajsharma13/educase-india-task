import React from 'react';

const Input = ({ label, type = "text", className = '', required, ...props }) => {
    return (
        <div className={`relative border border-input-border rounded-xl bg-agency-selector px-3 py-2 mb-4 ${className}`}>
            {label && (
                <label className="block text-primary text-[13px] font-medium mb-0.5 leading-none">
                    {label} {required && <span className="text-red-500">*</span>}
                </label>
            )}
            <input
                type={type}
                className="w-full text-dark font-medium outline-none text-sm bg-transparent placeholder-gray-400"
                {...props}
            />
        </div>
    );
};

export default Input;
