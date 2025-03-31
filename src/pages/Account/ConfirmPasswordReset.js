import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { Form, Button, Container, Row, Col } from 'react-bootstrap';
import { resetConfirmPassword, checkResetPasswordToken } from '../../actions/userActions';
import 'bootstrap-icons/font/bootstrap-icons.css'; // Import Bootstrap Icons

const ConfirmResetPasswordPage = () => {
    const [successMessage, setSuccessMessage] = useState('');
    const navigate = useNavigate();
    const { userId, token } = useParams();
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const dispatch = useDispatch();

    const tokenCheck = useSelector((state) => state.checkResetPasswordTokenReducer);
    const { loading, error: tokenError, success: tokenValid, expired: tokenExpiredUsed } = tokenCheck;

    useEffect(() => {
        if (token) {
            dispatch(checkResetPasswordToken(userId, token));
        }
    }, [dispatch, token]);

    const handleResetPassword = async () => {
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        try {
            await dispatch(resetConfirmPassword(userId, token, password));
            setSuccessMessage('Password reset successfully');
            navigate('/login');
        } catch (error) {
            setError('Failed to reset password');
        }
    };

    if (tokenExpiredUsed) {
        return (
            <div className="container-fluid">
                <Row className="justify-content-center">
                    <Col xs={12} md={6}>
                        <h1 className="signup-heading">This link is no longer active.</h1>
                        <p>To reset your password, return to the login page and select "Reset Password" to send a new email.</p>
                    </Col>
                </Row>
            </div>
        );
    }

    return (
        <Container>
            <h2>Reset Password</h2>
            {error && <p>{error}</p>}
            <Form>
                <Form.Group controlId="password">
                    <Form.Label>New Password</Form.Label>
                    <div className="password-input-container" style={{ position: 'relative' }}>
                        <Form.Control
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Enter new password"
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
                <Form.Group controlId="confirmPassword">
                    <Form.Label>Confirm Password</Form.Label>
                    <div className="password-input-container" style={{ position: 'relative' }}>
                        <Form.Control
                            type={showConfirmPassword ? 'text' : 'password'}
                            placeholder="Confirm new password"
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
                <Button variant="primary" onClick={handleResetPassword}>Reset Password</Button>
            </Form>
        </Container>
    );
};

export default ConfirmResetPasswordPage;
