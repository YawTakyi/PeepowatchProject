import React, { useState, useEffect, useRef } from 'react';
import { Modal, Form, Button, Alert } from 'react-bootstrap';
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
        if (isNaN(element.value)) return false;
        setOTP([...otp.map((d, idx) => (idx === index ? element.value : d))]);

        if (element.value !== '') {
            if (index < 5) {
                inputs.current[index + 1].focus();
            }
        }
    };

    const handleKeyDown = (event, index) => {
        if (event.key === 'Backspace') {
            if (index > 0 && !otp[index]) {
                inputs.current[index - 1].focus();
            }
        }
    };

    useEffect(() => {
        // Dispatch RESET_EMAIL after successful verification
        if (verified) {
            dispatch(resetEmail());
        }
    }, [verified, dispatch]);

    return (
        <div className={`  py-[40px] text-center ${show? "block":"hidden"}`}>
        {verified ? (
            
            <> {navigate('/login')}</>
        ) : (
            <React.Fragment>
                <h1 className='text-ml font-bold mb-[7px]'>Enter Verification Code</h1>
                <Form>
                    <Form.Label className='text-sm font-normal mb-[33px] '>We’ve just sent a verification code to <span className='font-bold text-peepgreen'>{email}</span></Form.Label>
                    <div className='flex justify-between mb-[43px] '>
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
                    {/* <Button variant="success" onClick={handleVerifyOTP} disabled={otpSending || otpVerifying || verified}>
                        Verify
                    </Button>
                    <Button variant="primary" onClick={handleSendOTP} disabled={otpSending || otpVerifying || verified} >
                        Re-Send Code
                    </Button> */}
                     <button className=' h-[40px] rounded-[5px] bg-peepgreen text-white' onClick={handleVerifyOTP} disabled={otpSending || otpVerifying || verified}>
                        Verify
                    </button>
                    <button className="h-[40px] rounded-[5px] border border-[#C1C1C180]" onClick={handleSendOTP} disabled={otpSending || otpVerifying || verified} >
                        Resend Code
                    </button>
                </div>
            </React.Fragment>
        )}
    </div>
    );
};

export default AccountVerificationPage;
