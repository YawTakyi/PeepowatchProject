import React, { useState } from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';
import 'bootstrap-icons/font/bootstrap-icons.css'; // Import Bootstrap Icons

const StaffPasswordResetPage = () => {
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (newPassword === confirmPassword) {
            console.log('Password updated successfully');
        } else {
            console.error('Passwords do not match');
        }
    };

    return (
        <div className="container mt-5">
            <Row className="justify-content-md-center">
                <Col xs={12} md={6}>
                    <h1>Update Password</h1>
                    <Form onSubmit={handleSubmit}>
                        <Form.Group controlId="newPassword">
                            <Form.Label>New Password</Form.Label>
                            <div className="password-input-container" style={{ position: 'relative' }}>
                                <Form.Control
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Enter new password"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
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
                        <Button type="submit" variant="primary">
                            Update Password
                        </Button>
                    </Form>
                </Col>
            </Row>
        </div>
    );
};

export default StaffPasswordResetPage;
