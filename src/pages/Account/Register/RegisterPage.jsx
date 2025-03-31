import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { register } from '../../../actions/userActions';
import Message from '../../../components/Message';
import AccountVerificationPage from '../AccountVerificationPage';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css'; // Import Bootstrap Icons
import PhoneInput from 'react-phone-input-2'; // Import Phone Input component
import Illustration from './assets/signupImage.jpg';
import Logo from './assets/peepowatchLogo.png';
import InputField from './RegisterInputField';
import PasswordInput from './RegisterPasswordField';



function RegisterPage() {
    const [first_name, setFirstName] = useState('');
    const [last_name, setLastName] = useState('');
    const [firstNameFocused, setFirstNameFocused] = useState(false);
    const [lastNameFocused, setLastNameFocused] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [emailFocused, setEmailFocused] = useState(false);
    const [passwordFocused, setPasswordFocused] = useState(false);
    const [confirmPasswordFocused, setConfirmPasswordFocused] = useState(false);
    const [phone, setPhone] = useState(''); // State for phone number
    const [message, setMessage] = useState('');
    const [showVerificationPage, setShowVerificationPage] = useState(false);
    const [errors, setErrors] = useState({});

    // const navigate = useNavigate();
    const dispatch = useDispatch();
    const [isChecked, setIsChecked] = useState(false);
    const handleCheckboxChange = () => {
        setIsChecked(!isChecked);
    };

    const userRegisterReducer = useSelector((state) => state.userRegisterReducer);
    const { error } = userRegisterReducer;

    
    const submitHandler = (e) => {
        e.preventDefault(); // Prevent the default form submission behavior

        const newErrors = {};

        if (!first_name) newErrors.firstName = 'First Name is required';
        if (!last_name) newErrors.lastName = 'Last Name is required';
        if (!email) newErrors.email = 'Email is required';
        if (!password) newErrors.password = 'Password is required';
        if (!confirmPassword) newErrors.confirmPassword = 'Confirm Password is required';
        if (!isChecked) newErrors.checkbox = 'You must agree to the terms';
        if ((password && confirmPassword) && (password !== confirmPassword)) {
            newErrors.confirmPassword = 'Passwords do not match';
        }
        if (!passwordRequirements.every((req) => req.met)) {
            newErrors.password = 'Please ensure your password meets all requirements.';
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            try {
                // Dispatch an action to register the user
                dispatch(register(first_name, last_name, email, password, phone));
    
                // Clear form fields after dispatching
                setFirstName('');
                setLastName('');
                setPhone(''); 
                setPassword('');
                setConfirmPassword('');
                setIsChecked(false);
    
                // Show the verification page
                setShowVerificationPage(true);
            } catch (err) {
                setMessage(err.message || 'Registration failed');
            }
        }

    }
    const handlePasswordChange = (e) => {
        setPassword(e.target.value);
        setIsTyping(true); // Set to true when user types
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSubmit(e);
        }
    };

    const passwordRequirements = [
        { text: 'At least 12 characters', met: password.length >= 12 },
        { text: '1 uppercase letter', met: /[A-Z]/.test(password) },
        { text: '1 lowercase letter', met: /[a-z]/.test(password) },
        { text: '1 number', met: /\d/.test(password) },
        { text: '1 symbol', met: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password) },
    ];

    const PasswordRequirements = ({ requirements, isTyping }) => (
        <div className="mt-[11px]   ">
            <p className='mb-[7px] font-normal text-base'>Your password must have:</p>
            <ul className="space-y-[7px] ">
                {requirements.map(({ text, met }) => (
                    <li
                        key={text}
                        className={`flex items-center gap-[14px] font-normal text-base`}
                        style={{
                            color: isTyping ? (met ? 'black ' : '#EB0728') : 'black ',
                        }}
                    >
                        <span className="  border-none bg-peepgreen rounded-full h-[7px] w-[7px]"></span>
                        {text}
                    </li>
                ))}
            </ul>
        </div>
    );

   


    return (
        <div className="min-h-screen  pb-[158px] xl:pb-[266px] px-[30px]  pt-[126px] sm:pl-[44px] sm:pr-[63px]  md:pt-[120px] xl:pt-[164px] lg:pl-[66px] lg:pr-[86px] xl:px-[102px]   ">
            <div className={`flex flex-col md:flex-row items-center md:items-start  gap-[34px]  md:gap-[43px] lg:gap-[45px] xl:gap-[63px] ${showVerificationPage ? ' md:justify-start' : 'justify-center '}`}>
                <div className= {`flex relative w-full h-[282px] md:w-[262px] md:min-h-[368px] lg:w-[433px] lg:h-[608px] xl:w-[608px] xl:h-[824px]${showVerificationPage ? ' md:flex-0 md:justify-start' : ' md:flex-1 '}`}>
                    <img src={Illustration} alt="SignUp Image" className="absolute inset-0  w-full h-full md:w-min-fit md:min-h-fit object-cover rounded-[10px] z-10 " />
                    <div className="relative z-[-1] md:z-10 md:flex flex-col text-left w-full h-full md:pl-[25px] lg:pl-[33px] xl:pl-[64px]">
                        <img src={Logo} className="w-[30px] h-[30px] lg:w-[56px] lg:h-[56px] object-cover mt-[21px] lg:mt-[26px] xl:mt-[52px]" alt="peepowatch logo" />
                        <p className="text-base lg:text-lg font-normal mt-[16px] lg:mt-[26px] mb-[4px]">Welcome to peepowatch</p>
                        <h2 className="text-lg lg:text-xl font-bold">{showVerificationPage ? 'Verify' : 'Sign up to peepowatch'}</h2>
                    </div>
                </div>
                <div className={`flex flex-col w-full md:w-[332px]  md:w-[394px]  h-full md:pt-[12px] lg:pt-[12px] xl:pt-[12px] md:mb-4 ${showVerificationPage ? ' md:flex-0' : ' md:flex-1 '}`}>
                    <div className={`${showVerificationPage ? 'hidden md:hidden' : ''}`}> 
                    <h1 className="text-sm font-bold mb-[5px] md:text-xl md:font-bold md:mb-[10px]">Sign Up</h1>
                    <p className="text-sm font-normal mb-[34px] md:mb-[38px] xl:mb-[48px]">Join us to bring dreams to life! Sign up today and be part of the journey.</p>

                    <form className="flex flex-col gap-[10px] md;gap-[20px] " onSubmit={submitHandler}>
                    {/* <p className="text-peepred text-xs font-normal ">{message}</p> */}

                        <div className="flex flex-col md:flex-row gap-[10px]  md:gap-[12px] lg:gap-[15px] xl:gap-[20px]">
                            <InputField
                                label="First Name"
                                type="text"
                                value={first_name}
                                setValue={setFirstName}
                                isFocused={firstNameFocused}
                                setIsFocused={setFirstNameFocused}
                                placeholder="Enter your first name"
                                error={errors.firstName}
                            />
                            <InputField
                                label="Last Name"
                                type="text"
                                value={last_name}
                                setValue={setLastName}
                                isFocused={lastNameFocused}
                                setIsFocused={setLastNameFocused}
                                placeholder="Enter your last name"
                                error={errors.lastName}
                            />
                        </div>
                        <InputField
                            label="Email"
                            type="email"
                            value={email}
                            setValue={setEmail}
                            isFocused={emailFocused}
                            setIsFocused={setEmailFocused}
                            placeholder="Enter your email"
                            error={errors.email}
                        />
                        <div className='mt-[10px]'>
                            <label htmlFor="phonenumber" className="block text-sm font-bold mb-[10px]">Phone</label>

                            <PhoneInput
                                country={'gh'}  // Set a default country if applicable
                                label="Phone Number"
                                placeholder="Enter phone number"
                                value={phone}
                                onChange={(phone) => setPhone(phone)}  // Ensure the state updates correctly
                                containerClass="w-full"  // Custom container styling
                                inputStyle={{  height: '40px', width: '100%', borderRadius: '5px', border: 'none', backgroundColor: '#E5E5E580' }}  // Inline styling for the input element
                                error={errors.phone}
                            />
                        </div>


                        <PasswordInput
                            password={password}
                            setPassword={setPassword}
                            onChange={handlePasswordChange}
                            passwordFocused={passwordFocused}
                            setPasswordFocused={setPasswordFocused}
                            error={errors.password}
                        />
                        <InputField
                            label="Confirm Password"
                            type="password"
                            value={confirmPassword}
                            setValue={setConfirmPassword}
                            isFocused={confirmPasswordFocused}
                            setIsFocused={setConfirmPasswordFocused}
                            placeholder="Confirm your password"
                            showPasswordToggle
                            error={errors.confirmPassword}
                            onKeyDown={handleKeyDown}
                        />

                        <PasswordRequirements requirements={passwordRequirements} />
                        <div className="mt-[17px] mb-[38px] md:mb-[17px] text-xm font-bold">
                            <label className="flex items-center cursor-pointer gap-[6px]">
                                <input
                                    type="checkbox"
                                    className={`w-[13px] h-[13px] appearance-none border-none bg-[#D9D9D9] rounded-[3px] checked:bg-[#33BBC5] checked:border-transparent relative flex items-center justify-center
                                    ${errors?.checkbox ? 'ring-2 ring-red-500' : 'focus:ring-2 focus:ring-transparent'}
                                    checked:before:content-['✓'] checked:before:text-white checked:before:absolute checked:before:left-0 checked:before:top-[-1px] checked:before:text-[10px]`}
                                    checked={isChecked}
                                    onChange={(e) => handleCheckboxChange(e.target.checked)}
                                />

                                <p className="text-[#AAAAAA] text-xs font-bold">
                                    By signing up you agree to our
                                    <Link to="/terms-of-use" className="font-bold text-black"> Terms of Service</Link>
                                </p>
                            </label>

                            {errors?.checkbox && (
                                <p className="text-peepred text-xs font-normal mt-1">{errors.checkbox}</p>
                            )}
                        </div>
                        <button type="submit" className="w-full text-center h-[40px] text-sm text-white font-bold rounded-[5px] bg-peepgreen" >
                            Sign up
                        </button>
                    </form>
                    <p className="text-base text-center font-normal mt-[27px] md:mt-[12px]">Already have an account? <Link className=" font-bold text-peepgreen hover:underline" to="/login">Login</Link></p>
                </div>
                <AccountVerificationPage
                show={showVerificationPage}
                email={email}
            />
                </div>
            </div>
            
        </div>
    );
}

export default RegisterPage;









