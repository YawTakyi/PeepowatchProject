import React, { useState, useEffect, useRef } from 'react';
import { Modal, Form, Button, Alert } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { sendInvitationRegisterOTP, verifyInvitationRegisterOTP } from '../../actions/userActions';
import { useNavigate } from 'react-router-dom'; 

const InvitationRegisterVerificationModal = ({ show, email,  first_name, last_name, patronCampaignCreatorEmail, campaignCreatorEmail, campaign, patronCampaign }) => {
    const dispatch = useDispatch();
    const [otp, setOTP] = useState(new Array(6).fill(''));
    const [error, setError] = useState('');
    const inputs = useRef([]);
    const navigate = useNavigate();

    // Redux state
    const otpVerifyReducer = useSelector((state) => state.otpVerifyInvitationRegisterReducer);
    const { loading: otpVerifying, error: otpVerifyError, verified } = otpVerifyReducer;

    const otpSendReducer = useSelector((state) => state.otpSendInvitationRegisterReducer);
    const { loading: otpSending, error: otpSendError } = otpSendReducer;

    
    

    const handleSendOTP = () => {
        dispatch(sendInvitationRegisterOTP(email));
    };

    const handleVerifyOTP = () => {
        dispatch(verifyInvitationRegisterOTP(email, first_name, last_name, patronCampaignCreatorEmail, campaignCreatorEmail, campaign, patronCampaign, otp.join('')));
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

    return (
        <Modal show={show}>
            {verified ? (
                <div className="text-center">
                    <h2>Email verified successfully!</h2>
                    <Button variant="primary" onClick={() => navigate('/login')}>
                        Go to Login
                    </Button>
                </div>
            ) : (
            <React.Fragment>
                <Modal.Header>
                    <Modal.Title>Account Verification</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Label>Enter OTP sent to your email</Form.Label>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            {otp.map((data, index) => (
                                <input
                                    key={index}
                                    type="text"
                                    maxLength="1"
                                    value={data}
                                    onChange={(e) => handleChange(e.target, index)}
                                    onKeyDown={(e) => handleKeyDown(e, index)}
                                    ref={(ref) => inputs.current[index] = ref}
                                    style={{ width: '40px', height: '40px', textAlign: 'center', fontSize: '20px' }}
                                />
                            ))}
                        </div>
                        {error && <Alert variant="danger">{error}</Alert>}
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    {otpSendError && <Alert variant="danger">{otpSendError}</Alert>}
                    {otpVerifyError && <Alert variant="danger">{otpVerifyError}</Alert>}
                    <Button variant="primary" onClick={handleSendOTP} disabled={otpSending || otpVerifying || verified}>
                        Re-Send OTP
                    </Button>
                    <Button variant="success" onClick={handleVerifyOTP} disabled={otpSending || otpVerifying || verified}>
                        Verify
                    </Button>
                </Modal.Footer>
            </React.Fragment>
            )}
        </Modal>
    );
};

export default InvitationRegisterVerificationModal;
