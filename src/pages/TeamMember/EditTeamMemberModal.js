import React, { useState, useEffect } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { updateTeamMember } from '../../actions/staffActions';

const EditTeamMemberModal = ({ show, handleClose, teamMember, campaignId, campaignType }) => {
    const [isWithdrawal, setIsWithdrawal] = useState(teamMember.is_withdrawal);
    const [role, setRole] = useState(teamMember.role);
    const [isChanged, setIsChanged] = useState(false);
    const dispatch = useDispatch();

    useEffect(() => {
        setIsWithdrawal(teamMember.is_withdrawal);
        setRole(teamMember.role);
        setIsChanged(false); // Reset change tracking when the modal is opened or teamMember changes
    }, [teamMember]);

    const handleWithdrawalChange = (e) => {
        const value = e.target.checked;
        setIsWithdrawal(value);
        setIsChanged(value !== teamMember.is_withdrawal || role !== teamMember.role); // Check if the value has changed from the original
    };

    const handleRoleChange = (e) => {
        const value = e.target.value;
        setRole(value);
        setIsChanged(isWithdrawal !== teamMember.is_withdrawal || value !== teamMember.role); // Check if the value has changed from the original
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isChanged) {
            const updatedTeamMember = { ...teamMember, is_withdrawal: isWithdrawal, role: role };
            dispatch(updateTeamMember(updatedTeamMember, campaignId, campaignType));
            handleClose();
        }
    };

    return (
        <Modal show={show} onHide={handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>Edit Team Member</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form onSubmit={handleSubmit}>
                    <Form.Group controlId="firstName">
                        <Form.Label>First Name</Form.Label>
                        <Form.Control type="text" value={teamMember.user.first_name} readOnly />
                    </Form.Group>
                    <Form.Group controlId="lastName">
                        <Form.Label>Last Name</Form.Label>
                        <Form.Control type="text" value={teamMember.user.last_name} readOnly />
                    </Form.Group>
                    <Form.Group controlId="role">
                        <Form.Label>Role</Form.Label>
                        <Form.Control
                            type="text"
                            value={role}
                            onChange={handleRoleChange}
                        />
                    </Form.Group>
                    <Form.Group controlId="isWithdrawal">
                        <Form.Check
                            type="checkbox"
                            label="Can Withdraw"
                            checked={isWithdrawal}
                            onChange={handleWithdrawalChange}
                        />
                    </Form.Group>
                    <Button variant="primary" type="submit" disabled={!isChanged}>
                        Save Changes
                    </Button>
                </Form>
            </Modal.Body>
        </Modal>
    );
};

export default EditTeamMemberModal;
