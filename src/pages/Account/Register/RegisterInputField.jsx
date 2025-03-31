import React, { useState} from "react";

const InputField = ({ label, type, value, setValue, isFocused, setIsFocused, placeholder, error, showPasswordToggle }) => {
    const handleFocus = () => setIsFocused(true);
    const handleBlur = () => { if (!value) setIsFocused(false); };
    const [showPasswordicon, setShowPassword] = useState(false);
    const togglePasswordVisibility = () => setShowPassword(!showPasswordicon);


    return (
        <div className="w-full ">
            <label htmlFor={label.toLowerCase().replace(" ", "")} className="block text-base md:text-sm font-bold mb-[10px]">
                {label}
            </label>
            <div className="relative">
            <input
                type={showPasswordToggle && showPasswordicon ? 'text' : type}
                id={label.toLowerCase().replace(" ", "")}
                placeholder={placeholder}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onFocus={handleFocus}
                onBlur={handleBlur}
                className={`block w-full h-[40px] px-[20px] border-none rounded-[5px] font-normal  text-base  ${
                    isFocused || value ? 'bg-peepgray' : 'bg-peepgray text-peepinput'
                } focus:outline-none ${error ? 'ring-2 ring-red-500' : 'focus:ring-2 focus:ring-peepgreen'}`}
            />
            {showPasswordToggle && (
                    <button
                        type="button"
                        onClick={togglePasswordVisibility}
                        className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm leading-5"
                    >
                        {showPasswordicon ? (
                            <svg xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 -960 960 960" width="22px" className="fill-[#AAAAAA]">
                                <path d="m644-428-58-58q9-47-27-88t-93-32l-58-58q17-8 34.5-12t37.5-4q75 0 127.5 52.5T660-500q0 20-4 37.5T644-428Zm128 126-58-56q38-29 67.5-63.5T832-500q-50-101-143.5-160.5T480-720q-29 0-57 4t-55 12l-62-62q41-17 84-25.5t90-8.5q151 0 269 83.5T920-500q-23 59-60.5 109.5T772-302Zm20 246L624-222q-35 11-70.5 16.5T480-200q-151 0-269-83.5T40-500q21-53 53-98.5t73-81.5L56-792l56-56 736 736-56 56ZM222-624q-29 26-53 57t-41 67q50 101 143.5 160.5T480-280q20 0 39-2.5t39-5.5l-36-38q-11 3-21 4.5t-21 1.5q-75 0-127.5-52.5T300-500q0-11 1.5-21t4.5-21l-84-82Zm319 93Zm-151 75Z"/>
                            </svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 -960 960 960" width="22px"
                                 className="fill-[#AAAAAA]">
                                <path
                                    d="M480-320q75 0 127.5-52.5T660-500q0-75-52.5-127.5T480-680q-75 0-127.5 52.5T300-500q0 75 52.5 127.5T480-320Zm0-72q-45 0-76.5-31.5T372-500q0-45 31.5-76.5T480-608q45 0 76.5 31.5T588-500q0 45-31.5 76.5T480-392Zm0 192q-146 0-266-81.5T40-500q54-137 174-218.5T480-800q146 0 266 81.5T920-500q-54 137-174 218.5T480-200Zm0-300Zm0 220q113 0 207.5-59.5T832-500q-50-101-144.5-160.5T480-720q-113 0-207.5 59.5T128-500q50 101 144.5 160.5T480-280Z"/>
                            </svg>
                        )}
                    </button>

                )}
                </div>
            
            {error && <p className="text-peepred text-xs font-normal mt-1">{error}</p>}
        </div>
    );
};

export default InputField;
