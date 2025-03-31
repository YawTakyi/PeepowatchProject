import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { Form, Button, Row, Col } from 'react-bootstrap';
import { registerWithInvitation, checkInvitationToken } from '../../actions/userActions';
import Message from '../../components/Message';
import InvitationRegisterVerificationModal from './InvitationRegisterVerificationModal';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css'; // Import Bootstrap Icons
import 'react-phone-input-2/lib/style.css'; // Import Phone Input CSS
import PhoneInput from 'react-phone-input-2'; // Import Phone Input component

function InvitationRegisterPage() {
    const [first_name, setFirstName] = useState('');
    const [last_name, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [message, setMessage] = useState('');
    const [showVerificationModal, setShowVerificationModal] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [phone_number, setPhone] = useState(''); // State for phone number
    const [loading, setLoading] = useState(true); // Add loading state

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const location = useLocation();

    const checkTokenReducer = useSelector((state) => state.checkInvitationTokenReducer);
    const { error: tokenError, success: tokenSuccess, expiredused: tokenExpiredUsed } = checkTokenReducer;

    const params = new URLSearchParams(location.search);
    const token = params.get('token');
    const encodedData = params.get('data');
    const decodedString = atob(encodedData);
    let correctedJsonString = decodedString.replace(/'/g, '"');
    correctedJsonString = correctedJsonString.replace(/True/g, 'true');
    const decodedData = JSON.parse(correctedJsonString);

    useEffect(() => {
        if (token) {
            dispatch(checkInvitationToken(token)).finally(() => setLoading(false)); // Set loading to false after checking the token
        } else {
            setLoading(false); // Set loading to false if no token is present
        }
    }, [dispatch, token]);

    const submitHandler = (e) => {
        e.preventDefault();

        const passwordPattern = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{12,}$/;

        const data = {
            first_name: first_name,
            last_name: last_name,
            email: decodedData.email,
            password: password,
            campaign: decodedData.campaign_id,
            campaign_creator_id: decodedData.campaign_creator,
            phone_number: phone_number,
            is_withdrawal: decodedData.is_withdrawal,
            role: decodedData.role,
            is_team_member: decodedData.is_team_member,
            patronCampaignCreatorEmail: decodedData.patronCampaignCreatorEmail,
            campaignCreatorEmail: decodedData.campaignCreatorEmail,
            token
        };

        if (!passwordPattern.test(password)) {
            setMessage('Password must have at least 12 characters, including at least one uppercase letter, one lowercase letter, one number, and one special character.');
            return;
        }
        if (password !== confirmPassword) {
            setMessage('Passwords do not match!');
        } else {
            if (token) {
                dispatch(registerWithInvitation(data));
                setShowVerificationModal(true);
            }
        }

        setPassword('');
        setConfirmPassword('');
    };

    const handleCloseVerificationModal = () => {
        setShowVerificationModal(false);
    };

    if (loading) {
        return null; // Render nothing while loading
    }

    if (tokenExpiredUsed) {
        return (

            
                <div className="min-h-screen campaigns-list-container ">
                    <div className='  pt-[106px] px-[29px] md:px-[44px] lg:px-[67px]  xl:px-[102px] lg:pt-[114px]  xl:pt-[124px]'>
                        <Row className="justify-content-center">
                            <Col xs={12} md={6}>
                                <h1 className="signup-heading">This invite link is no longer active.</h1>
                                <p>Please check with the person who shared it with you to see if there's a new link available.</p>
                            </Col>
                        </Row>
                    </div>
                </div>
        
        );

    }

    return (
        <div className="min-h-screen campaigns-list-container  ">
                <div className='  pt-[106px] px-[29px] md:px-[44px] lg:px-[67px]  xl:px-[102px] lg:pt-[114px]  xl:pt-[124px]'>
            <Row className="justify-content-center">
                <Col xs={12} md={6}>
                    <h1 className="signup-heading">Sign Up</h1>
                    {message && <Message variant="danger">{message}</Message>}
                    <Form className="form-container" onSubmit={submitHandler}>
                        <Form.Group controlId='fname'>
                            <Form.Label className="form-label">First Name</Form.Label>
                            <Form.Control
                                className="form-input"
                                required
                                type="text"
                                placeholder="Enter your first name"
                                value={first_name}
                                onChange={(e) => setFirstName(e.target.value)}
                            />
                        </Form.Group>
                        <Form.Group controlId='lname'>
                            <Form.Label className="form-label">Last Name</Form.Label>
                            <Form.Control
                                className="form-input"
                                required
                                type="text"
                                placeholder="Enter your Last Name"
                                value={last_name}
                                onChange={(e) => setLastName(e.target.value)}
                            />
                        </Form.Group>

                        <Form.Group controlId='phone'>
                            <Form.Label className="form-label">Phone Number</Form.Label>
                            <PhoneInput
                                country={'gh'} // Default country
                                value={phone_number}
                                onChange={phone_number => setPhone(phone_number)}
                                containerClass="phone-input-container"
                                inputClass="phone-input"
                            />
                        </Form.Group>

                        <Form.Group controlId='password'>
                            <Form.Label className="form-label">Password</Form.Label>
                            <div className="password-input-container" style={{ position: 'relative' }}>
                                <Form.Control
                                    className="form-input"
                                    required
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                                <i
                                    className={`bi bi-eye${showPassword ? '-slash' : ''}`}
                                    style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer' }}
                                    onClick={() => setShowPassword(!showPassword)}
                                ></i>
                            </div>
                        </Form.Group>
                        <Form.Group controlId='passwordConfirm'>
                            <Form.Label className="form-label">Confirm Password</Form.Label>
                            <div className="password-input-container" style={{ position: 'relative' }}>
                                <Form.Control
                                    className="form-input"
                                    required
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    placeholder="Confirm your password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                />
                                <i
                                    className={`bi bi-eye${showConfirmPassword ? '-slash' : ''}`}
                                    style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer' }}
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                ></i>
                            </div>
                        </Form.Group>
                        <Button className="btn-signup" type="submit">Sign Up</Button>
                    </Form>
                    <InvitationRegisterVerificationModal
                        show={showVerificationModal}
                        handleClose={handleCloseVerificationModal}
                        email={decodedData.email}
                        first_name={first_name}
                        last_name={last_name}
                        patronCampaignCreatorEmail={decodedData.patronCampaignCreatorEmail}
                        campaignCreatorEmail={decodedData.campaignCreatorEmail}
                        campaign={decodedData.campaign_id}
                        patronCampaign={decodedData.patron_campaign_id}
                    />
                </Col>
            </Row>
        </div>
        </div>
    );
}

export default InvitationRegisterPage;
