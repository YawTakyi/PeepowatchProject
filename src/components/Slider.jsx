import React, { useState } from 'react';

const Slider = () => {
    const [value, setValue] = useState(50); // Default value

    const handleChange = (e) => {
        setValue(e.target.value);
    };

    return (
        <div className="w-full max-w-md mx-auto">                        

            <label className='font-bold text-base  mb-[17px]'>Duration</label>
            <div className="flex items-center space-x-4">
                {/* Slider */}
                <input
                    type="range"
                    min="0"
                    max="100"
                    value={value}
                    onChange={handleChange}
                    className="w-full appearance-none bg-[#D9D9D9] rounded-lg h-2 focus:outline-none focus:ring-2 focus:ring-[#D9D9D9]"
                />
                {/* Display Value */}
                <span className="text-peepgreen font-bold">{value}</span>
            </div>
        </div>
    );
};

export default Slider;
