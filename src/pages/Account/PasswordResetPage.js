// PasswordResetModal.js
import React, { useState } from 'react';
import { Form, Button, Alert } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { resetPassword } from '../../actions/userActions';

const PasswordResetModal = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        // Call the API to send a password reset email
        try {
            await dispatch(resetPassword(email));
            setMessage('Password reset email sent successfully');
        } catch (error) {
            setMessage('Failed to send password reset email');
        }
        setLoading(false);
    };

    return (
        <div className="h-min-screen campaigns-list-container  ">
                <div className='  pt-[106px] px-[29px] md:px-[44px] lg:px-[67px]  xl:px-[102px] lg:pt-[114px]  xl:pt-[124px]'>
            <h2>Forgot Password</h2>
            <Form onSubmit={handleSubmit}>
                <Form.Group controlId="formEmail">
                    <Form.Label>Email Address</Form.Label>
                    <Form.Control
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </Form.Group>
                {message && <Alert variant="info">{message}</Alert>}
                <Button variant="primary" type="submit" disabled={loading}>
                    {loading ? 'Sending...' : 'Send Reset Email'}
                </Button>
            </Form>
        </div>
        </div>
    );
};

export default PasswordResetModal;
