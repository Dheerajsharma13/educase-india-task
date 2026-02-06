
import React from 'react';

const MobileWrapper = ({ children }) => {
    return (
        <div className="h-screen w-full overflow-hidden md:flex md:justify-center md:items-center md:bg-gray-300 bg-white">
            <div className="w-full h-full md:w-[375px] md:h-[768px] bg-background md:shadow-2xl relative overflow-hidden flex flex-col font-rubik">
                {children}
            </div>
        </div>
    );
};

export default MobileWrapper;

