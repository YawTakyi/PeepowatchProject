// components/SessionTimeoutModal.js
import React from 'react';
import { Modal, Button } from 'react-bootstrap';

const SessionTimeoutModal = ({ show, handleClose, handleLogout }) => {
  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Session Timeout</Modal.Title>
      </Modal.Header>
      <Modal.Body>Your session has timed out. Please log in again.</Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
        <Button variant="primary" onClick={handleLogout}>
          Log Out
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default SessionTimeoutModal;
