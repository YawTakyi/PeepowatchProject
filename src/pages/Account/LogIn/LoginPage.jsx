import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Button } from "react-bootstrap";
import { login } from "../../../actions/userActions";
import Message from "../../../components/Message";
import { useNavigate } from "react-router-dom";
import MobileLogo from './assets/logo1.png';
import Logo1 from './assets/peepowatchLogo.png';
import Illustration from './assets/loginImage.jpg';
// import Illustration from '.././Register/assets/signupImage.jpg';
import InputField from "./LoginInputField";
import Google from './assets/google.png';





function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loginAttempted, setLoginAttempted] = useState(false);
    const [emailFocused, setEmailFocused] = useState(false);
    const [passwordFocused, setPasswordFocused] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');





    const dispatch = useDispatch();
    const navigate = useNavigate();

    // reducer
    const userLoginReducer = useSelector((state) => state.userLoginReducer);
    const { error, userInfo } = userLoginReducer;

    useEffect(() => {
        if (loginAttempted) {
            if (userInfo && userInfo.is_exists) {
                navigate('/staff-password-reset');
            } else if (userInfo) {
                navigate('/');
            }
        }
    }, [navigate, userInfo, loginAttempted]);

    useEffect(() => {
        if (userInfo) {
            navigate('/');
        } else if (error) {
            setErrorMessage(error);  // Set error message from login attempt
        }
    }, [userInfo, error, navigate]);

    const validateEmail = (email) => {
        const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return re.test(email);
    };


    const submitHandler = (e) => {
        e.preventDefault();
        setLoginAttempted(true); // Mark that a login attempt has been made
        let valid = true;
        if (!validateEmail(email)) {
            setErrorMessage('Please enter a valid email address.');
            valid = false;
        } else if (password.length < 6) {
            setErrorMessage('Password must be at least 6 characters.');
            valid = false;
        } else {
            setErrorMessage('');
        }

        if (valid) {
            setLoading(true);
            dispatch(login(email, password)).finally(() => setLoading(false));
        }
        dispatch(login(email, password));
    };


    return (
        <>
        <div className="min-h-screen  pb-[158px] xl:pb-[266px] px-[30px]  pt-[126px] sm:pl-[44px] sm:pr-[63px]  md:pt-[120px] xl:pt-[164px] lg:pl-[66px] lg:pr-[86px] xl:px-[102px]   ">
            <div className="flex flex-col md:flex-row items-center md:items-start justify-center gap-[30px]  md:gap-[43px] lg:gap-[45px] xl:gap-[63px] ">
                <div className="flex relative w-full h-[282px] md:w-[262px] md:min-h-[368px] lg:w-[433px] lg:h-[608px] xl:w-[608px] xl:h-[824px] md:flex-1 max-h-[608px] ">
                    <img src={Illustration} alt="Login Image" className="absolute inset-0  w-full h-full md:w-min-fit md:min-h-full object-cover rounded-[10px] z-10  " />
                    <div className="relative z-[-1] md:z-10 md:flex flex-col text-left w-full h-full md:pl-[25px] lg:pl-[33px] xl:pl-[64px]">
                        <img src={Logo1} className="w-[30px] h-[30px] lg:w-[56px] lg:h-[56px] object-cover mt-[21px] lg:mt-[26px] xl:mt-[52px]" alt="peepowatch logo" />
                        <p className="text-base lg:text-lg font-normal mt-[16px] lg:mt-[26px] mb-[4px]">Welcome to peepowatch</p>
                        <h2 className="text-lg lg:text-xl font-bold">Login to peepowatch</h2>
                    </div>
                </div>
               

                <div className='flex flex-col w-full md:w-[332px]   md:w-[394px]  h-full  md:mb-4 md:flex-1'>
                    <h1 className="text-sm font-bold mb-[5px] md:text-xl md:mb-[10px]">Login</h1>
                    <p className="text-sm md:text-sm font-normal mb-[34px] md:mb-[38px] xl:mb-[48px]">Ready to dive back in? Log in to keep your
                    projects moving forward</p>

                    {errorMessage && (
                        <div className=" py-1 text-center bg-[#FFDFE4] border border-[#EB0728] text-[#EB0728] px-2 text-sm font-bold  rounded-[5px] relative mb-2.5">
                            <span className="block sm:inline">{errorMessage}</span>
                        </div>
                    )}

                    <form className="flex flex-col gap-[10px] md:gap-[22px] mb-[10px] md:mb-[26px]" onSubmit={submitHandler}>
                        <InputField
                            label="Email"
                            type="email"
                            value={email}
                            setValue={setEmail}
                            focused={emailFocused}
                            setFocused={setEmailFocused}
                            error={errorMessage.includes('email') ? errorMessage : ''}
                            placeholder="Enter your email"
                        />
                        <div>
                            <InputField
                                label="Password"
                                type="password"
                                value={password}
                                setValue={setPassword}
                                focused={passwordFocused}
                                setFocused={setPasswordFocused}
                                error={errorMessage.includes('Password') ? errorMessage : ''}
                                placeholder="Enter your password"
                                showPasswordToggle
                                onKeyDown={(e) => e.key === 'Enter' && submitHandler(e)}
                            />
                            <p className="mt-[10px] text-sm">
                                <Link to="/password-reset" className="text-base text-peepgreen" >
                                    Forgot Password?
                                </Link>
                            </p>
                        </div>
                    </form>

                    <div className="flex flex-col gap-[24px] md:gap-[22px]">
                        <Button
                            type="submit"
                            className="w-full h-[45px] border-none rounded-[10px] text-sm font-bold text-white bg-peepgreen hover:bg-[#33BBC580]"
                            onClick={submitHandler}
                            disabled={loading}
                        >
                            {loading ? "Logging in..." : "Login"}
                        </Button>

                        <div className="flex items-center justify-center mt-1">
                            <button
                                type="button"
                                className="flex items-center text-base  border-[1px]  border-[#C1C1C180] justify-center rounded-[10px] gap-[11px] w-full h-[45px] font-normal hover:bg-[#E9E9E9DD]"
                                onClick=''
                            >
                                <img src={Google} className="w-[24px] h-[24px]" alt="Google" />
                                Continue with Google
                            </button>
                        </div>

                        <p className=" text-sm text-center font-bold">
                            Don’t have an account?{' '}
                            <Link to="/register" className="text-peepgreen ">
                                Sign up
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        
        </div>
      
        </>

    );
}

export default LoginPage;


//old code

{/* <div className="container py-16">
            <img src={MobileLogo} alt="Peepowatch Logo" className="w-16 h-16 my-4 d-block d-md-none"/>
            <Row className="g-10" style={{ width: '100%'}}>
                <Col xs={12} md={6} style={{height: '800px'}}
                     className="position-relative p-0 rounded-lg overflow-hidden">
                    <img
                        src={Illustration}
                        alt="Illustration image"
                        className="border-none absolute top-0 left-0 rounded-xl object-cover w-full h-full z-[-1] md:w-full md:h-full sm:w-32 sm:h-32"
                    />
                    <div className="z-10 position-relative p-4 d-none d-md-block">
                        <img src={Logo1} alt="Peepowatch Logo" className="w-16 h-16 my-4"/>
                        <p className="text-xl font-medium">Welcome to Peepowatch</p>
                        <h2 className="text-4xl font-bold">Login to Peepowatch</h2>
                    </div>
                </Col>

                <Col xs={12} md={6} className="login-form-container py-4 mt-8 px-12">
                    <h1 className="title text-3xl font-bold mb-2">Login</h1>
                    <p className="text-xl font-normal mb-8">Ready to dive back in? Log in to keep your projects moving forward.</p>
                    <Form onSubmit={submitHandler} className="py-2 space-y-2 w-full flex flex-col">
                        <Form.Group controlId="email">
                            <Form.Label className="text-lg font-bold" column={1}>Email</Form.Label>
                            <Form.Control
                                type="email"
                                placeholder="Enter email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="input-field mb-2 rounded-lg bg-gray-300 border border-gray-300 w-full p-2.5 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
                            />
                        </Form.Group>

                        <Form.Group controlId="password">
                            <Form.Label column={2} className="text-lg font-bold">Password</Form.Label>
                            <Form.Control
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="input-field rounded-lg bg-gray-300 border border-gray-300 w-full p-2.5 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
                            />
                            <p className="link">
                                <Link to="/password-reset" className="register-link">Forgot Password?</Link>
                            </p>
                        </Form.Group>

                        <Row className="flex flex-col items-center space-y-4 mt-4">
                            <Col xs={12}>
                                <Button type="submit" variant="primary"
                                        className="submit-button rounded-3 w-100 my-2 bg-green-400 cursor-pointer active:bg-green-900 py-2.5 border-2 border-green-400 hover:bg-green-700 hover:border-green-700">
                                    Login
                                </Button>
                            </Col>
                            <Col xs={12}>
                                <Button type="button" variant="secondary"
                                        className="submit-button rounded-3 w-100 bg-green-200 text-black py-2.5 border-2 border-green-400 hover:bg-green-300 hover:border-green-700">
                                    Continue with Google
                                </Button>
                            </Col>
                        </Row>
                        <Row className="py-3 justify-content-center">
                            <Col xs="auto" className="text-center">
                                <p className="link">
                                    Do not have an account? <Link to="/register"
                                                                  className="register-link text-green-600 hover:text-cyan-600">Register</Link>
                                </p>
                            </Col>
                        </Row>
                    </Form>
                </Col>
            </Row>
        </div> */}
