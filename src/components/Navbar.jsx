import { React, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import { FiMenu, FiX } from 'react-icons/fi';
import { logout } from '../actions/userActions';
import { useNavigate, useLocation } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Logo from '../../src/assets/logo1.png';
import arrowDown from '../images/arrowdown.svg'
import menu from '../images/menu.svg'
import close from '../images/close.svg'



function NavBar() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
    const location = useLocation();



    // login reducer
    const userLoginReducer = useSelector(state => state.userLoginReducer);
    let { userInfo } = userLoginReducer;

    const logoutHandler = () => {
        dispatch(logout()); // action
        navigate("/login");
        window.location.reload();
    };

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const toggleProfileDropdown = () => {
        setIsProfileDropdownOpen(!isProfileDropdownOpen);
    };

    return (
        // h-[85px] md:h-[72px]

        <header className="fixed w-full bg-white h-[106px] lg:h-[114px]  xl:h-[124px]  px-[33px]  md:px-[44px] lg:px-[67px] xl:px-[102px] flex items-center z-50">
            <nav className="flex flex-grow items-center">
                {/* Logo and Menu for larger screens */}
                <div className="w-full flex  gap-[44px] items-center ">
                    <a href="/" className="inline-block">
                        <img src={Logo} alt="Logo" className="w-[150px] h-[33.82px]" />
                    </a>

                    {userInfo ? (
                        // Render for logged-in users
                        <div className="hidden md:hidden lg:flex  text-sm font-bold gap-[16px] items-center justify-between">

                            <a href="/create-campaign" className="">Create Campaign</a>
                            <a href="/patron" className="">Become a Patron</a>


                            {/* Render Admin Dashboard link only if the user is a superuser */}
                            {userInfo.is_superuser && (
                                <a href="/admin" className=" font-bold">Admin Dashboard</a>
                            )}
                        </div>
                    ) : (
                        // Render for guests (not logged in)
                        <>

                            <div className='hidden  lg:flex  text-sm font-bold gap-[16px] items-center justify-between space-x-[16px]'>
                                {/* <a href="/" className="">Homepage</a> */}
                                <a href="/login" className="">Create Campaign</a>
                                <a href="/login" className="">Become a Patron</a>
                                <a href="/about" className="">About</a>
                                <a href="/howitworks" className="">How it works</a>
                            </div>

                          


                        </>
                    )}




                </div>
                {userInfo ? '':(
                <div className='hidden  lg:flex whitespace-nowrap text-sm font-bold gap-[16px] items-center justify-between space-x-[16px]'>
                                <a href="/login" className="">Login</a>
                                <a href="/register" className="">Sign Up</a>
                            </div>
                )}

                {/* Right Side: Login or Profile for Desktop and Tablet */}
                <div className="hidden lg:flex items-center ">
                    {userInfo ? (
                        <div className="relative" onClick={toggleProfileDropdown}>
                            <div className="relative flex items-center cursor-pointer gap-[10px] border border-peepmedgray w-[194px] rounded-[5px] px-[16px] py-[5px]">
                                <span className="font-bold ">{userInfo.first_name}</span>
                                {userInfo.profilePicture ? (
                                    <img src={userInfo.profilePicture} alt="Profile"
                                        className="w-12 h-12 rounded-full" />
                                ) : (
                                    <div className="w-10 h-10 bg-peepgreen text-white rounded-full flex items-center justify-center">
                                        {userInfo.first_name.charAt(0).toUpperCase() + userInfo.last_name.charAt(0).toUpperCase()}
                                    </div>
                                )}
                                <img className={`absolute right-[11px] transition-transform duration-300 ${isProfileDropdownOpen ? 'rotate-180' : ''}`} src={arrowDown} alt={arrowDown} />


                            </div>

                            {/* Dropdown Menu */}
                            {isProfileDropdownOpen && (
                                <div className="absolute top-[82px] w-[295px] right-0 bg-white shadow-input py-[20px]  z-20  whitespace-nowrap rounded-md">
                                    <a href="/profile" className="block py-2 px-4 w-full  font-bold hover:bg-peepgray">Campaign Dashboard</a>
                                    <a href="/user-donations" className="block py-2 px-4 w-full  font-bold hover:bg-peepgray">Your Contributions</a>
                                    <button onClick={logoutHandler} className="w-full text-left py-2  font-bold hover:bg-peepgray pl-[24px]">Logout</button>
                                </div>
                            )}
                        </div>
                    ) : (
                        '')}
                </div>

                {/* Hamburger Menu for Mobile */}
                <div className="lg:hidden">
                    <button onClick={toggleMenu} className="text-[30px]" aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}>
                        {isMenuOpen ? <img src={close} alt={close} /> : <img src={menu} alt={menu} />}
                    </button>
                </div>
            </nav>

            {/* Drawer Menu for Mobile  */}
            <div
    className={`${isMenuOpen ? 'block h-screen md:py-[33px] md:h-auto' : 'hidden'} 
                lg:hidden transition-all duration-500 ease-in-out overflow-hidden 
                bg-white w-full md:w-[294px] left-0 md:left-auto absolute top-[76px] 
                md:right-[48px] px-[33px] md:px-[21px] pt-[30px] pb-[20px] md:rounded-[5px] 
                md:shadow-input z-10`}
    aria-hidden={!isMenuOpen}
>
                <div className="">
                    {userInfo ? (
                        <div className="relative" onClick={toggleProfileDropdown}>
                            <div className="relative flex items-center gap-[12px] mb-[42px] text-sm border py-[10px] border-peepmedgray rounded-[5px] px-[16px]">
                                {userInfo.profilePicture ? (
                                    <img src={userInfo.profilePicture} alt="Profile" className="w-12 h-12 rounded-full cursor-pointer" />
                                ) : (
                                    <div className="w-[35px] h-[35px] bg-peepgreen text-white  text-base font-bold rounded-full  flex items-center justify-center cursor-pointer" >
                                        {userInfo.first_name.charAt(0).toUpperCase() + userInfo.last_name.charAt(0).toUpperCase()}
                                    </div>
                                )}
                                <span className=" font-bold cursor-pointer" >
                                    {userInfo.first_name} {userInfo.last_name}
                                </span>
                                <img className={`absolute right-[11px] transition-transform duration-300 ${isProfileDropdownOpen ? 'rotate-180' : ''}`} src={arrowDown} alt={arrowDown} />


                                {/* Dropdown Menu */}
                                {isProfileDropdownOpen && (
                                    <div className="absolute top-[70px] py-[21px] w-full bg-white shadow-input left-0 z-20  rounded-[5px] space-y-[10px]">
                                        <a href="/profile" className="block py-2 px-[21px] font-bold hover:bg-peepgray">Campaign Dashboard</a>
                                        <a href="/user-donations" className="block py-2 px-[21px]  font-bold hover:bg-peepgray">Your Contributions</a>
                                        <button onClick={logoutHandler} className=" w-full text-left py-2 px-[21px] font-bold hover:bg-peepgray ">Logout</button>
                                    </div>
                                )}
                            </div>


                        </div>

                    ) : (<div className='flex flex-col font-bold text-lg gap-[64px]'>
                        {/* {location.pathname === '/register' && (
                            <>
                                <a href="/" className="">Campaigns</a>
                                <a href="/login" className="">Login</a>
                            </>
                        )} */}

                        <>
                            <div className='flex flex-col space-y-[15px]'>
                                <a href="/" className="">Homepage</a>
                                <a href="/login" className="">Create Campaign</a>
                                <a href="/login" className="">Become a Patron</a>
                                <a href="/about" className="">About</a>
                                <a href="/howitworks" className="">How it works</a>

                            </div>

                            <div className='flex flex-col space-y-[15px]'>
                                <a href="/login" className="">Login</a>
                                <a href="/register" className="">Sign Up</a>
                            </div>
                        </>

                        {/* {location.pathname === '/login' && (
                            <>
                                <a href="/" className="">Campaigns</a>
                                <a href="/register" className="">Sign Up</a>
                            </>
                        )} */}
                    </div>

                    )}

                    {/* Links for Mobile */}
                    {userInfo && (
                        <>
                            <div className='flex flex-col text-lg font-bold space-y-[15px]'>
                                <a href="/create-campaign" className="">Create Campaign</a>
                                <a href="/patron" className="">Become a Patron</a>
                                <a href="/about" className="">About</a>
                                <a href="/howitworks" className="">How it works</a>
                                {userInfo?.is_superuser && (
                                    <a href="/admin" className="block font-bold ">Admin
                                        Dashboard</a>
                                )}

                            </div>


                            {/* <a href="/account" className="block py-2  text-black font-bold hover:bg-gray-100">Account
                                Settings</a> */}





                        </>
                    )}
                </div>
            </div>

            {/* Page content is pushed down when menu is open */}
            {/* <div className={`${isMenuOpen ? 'mt-64' : ''}`}></div> */}
        </header>

    );
}

export default NavBar;
