import React, { useState, useEffect, useRef } from 'react';
import { Form, Alert } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { sendOTP, verifyOTP } from '../../actions/userActions';
import { useNavigate } from 'react-router-dom';
import { resetEmail } from '../../actions/userActions';

const AccountVerificationPage = ({ show, email }) => {
    const dispatch = useDispatch();
    const [otp, setOTP] = useState(new Array(6).fill(''));
    const [error, setError] = useState('');
    const inputs = useRef([]);
    const navigate = useNavigate();

    // Redux state
    const otpVerifyReducer = useSelector((state) => state.otpVerifyReducer);
    const { loading: otpVerifying, error: otpVerifyError, verified } = otpVerifyReducer;

    const otpSendReducer = useSelector((state) => state.otpSendReducer);
    const { loading: otpSending, error: otpSendError } = otpSendReducer;

    const handleSendOTP = () => {
        dispatch(sendOTP(email));
    };

    const handleVerifyOTP = () => {
        dispatch(verifyOTP(email, otp.join('')));
    };

    const handleChange = (element, index) => {
        if (!/^\d$/.test(element.value)) return; // Ensure only digits are entered

        setOTP((prevOtp) => {
            const newOtp = [...prevOtp];
            newOtp[index] = element.value;

            if (element.value !== '' && index < 5) {
                inputs.current[index + 1]?.focus();
            }

            return newOtp;
        });
    };

    const handleKeyDown = (event, index) => {
        if (event.key === 'Backspace') {
            setOTP((prevOtp) => {
                const newOtp = [...prevOtp];

                if (newOtp[index] === '' && index > 0) {
                    // Clear previous input and move focus
                    newOtp[index - 1] = '';
                    inputs.current[index - 1]?.focus();
                } else {
                    // Clear current input
                    newOtp[index] = '';
                }

                return newOtp;
            });
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pasteData = e.clipboardData.getData("text").trim();

        if (!/^\d{6}$/.test(pasteData)) return; // Ensure exactly 6 digits are pasted

        setOTP([...pasteData.split("")]);

        // Auto-focus the last filled input
        inputs.current[5]?.focus();
    };

    useEffect(() => {
        if (verified) {
            dispatch(resetEmail());
            navigate('/login');
        }
    }, [verified, dispatch, navigate]);

    return (
        <div className={`flex py-[40px] md:py-0 items-center justify-center md:min-h-[368px] lg:h-[608px]  xl:h-[824px] ${show ? "block" : "hidden"}`}>
            <div className="text-center flex flex-col justify-center items-center">
                <h1 className='text-ml font-bold mb-[7px]'>Enter Verification Code</h1>
            <Form>
                <Form.Label className='text-sm font-normal mb-[33px]'>
                    We’ve just sent a verification code to <span className='font-bold text-peepgreen'>{email}</span>
                </Form.Label>
                <div className='flex justify-between mb-[43px]' onPaste={handlePaste}>
                    {otp.map((data, index) => (
                        <input
                            key={index}
                            type="text"
                            maxLength="1"
                            value={data}
                            onChange={(e) => handleChange(e.target, index)}
                            onKeyDown={(e) => handleKeyDown(e, index)}
                            ref={(ref) => inputs.current[index] = ref}
                            className='w-[40px] h-[40px] text-center text-ml border rounded-[5px] border-[#C1C1C180] bg-[#E5E5E580] hover:peepgreen'
                        />
                    ))}
                </div>
                {error && <Alert variant="danger">{error}</Alert>}
            </Form>
            {otpSendError && <Alert variant="danger">{otpSendError}</Alert>}
            {otpVerifyError && <Alert variant="danger">{otpVerifyError}</Alert>}
            <div className='flex flex-col gap-[11px] w-full'>
                <button
                    className='h-[40px] rounded-[5px] bg-peepgreen text-white'
                    onClick={handleVerifyOTP}
                    disabled={otpSending || otpVerifying || verified}
                >
                    Verify
                </button>
                <button
                    className="h-[40px] rounded-[5px] border border-[#C1C1C180]"
                    onClick={handleSendOTP}
                    disabled={otpSending || otpVerifying || verified}
                >
                    Resend Code
                </button>
            </div>
            </div>
        </div>
    );
};

export default AccountVerificationPage;
