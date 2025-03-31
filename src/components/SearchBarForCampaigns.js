import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import './SearchBarForCampaigns.css';
import search from '../images/search.svg'


function SearchBarForCampaigns() {
    let navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');

    const onSubmit = (e) => {
        e.preventDefault();
        if (searchTerm) {
            navigate(`/?searchTerm=${searchTerm}`);
        } else {
            navigate('/');
        }
    };

    const handleChange = (e) => {
        setSearchTerm(e.target.value);
        navigate(`/?searchTerm=${e.target.value}`);
    };

    return (
        <div className="">
            <form onSubmit={onSubmit} className="flex justify-center  ">
                <div className="input-group items-center">
                    <input
                        type="text"
                        value={searchTerm}
                        placeholder="Search"
                        className="relative w-full px-[20px] flex items-center !rounded-[5px] lg:rounded-[10px] bg-peepgray h-[40px] placeholder:text-peepinput outline-peepgreen text-base items-center"
                        aria-label="Search campaigns"
                        onChange={handleChange}
                        
                    />
                    <img src={search} alt={search} className=' absolute  right-[11px] '/>
                     {/* <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={clearSearch}
                    >
                        <i className="fas fa-times"></i>
                    </button>
                    <button
                        type="submit"
                        className="btn btn-primary"
                    >
                        <i className="fas fa-search"></i>
                    </button> */}
                </div>
            </form>
        </div>
    );
}

export default SearchBarForCampaigns;
