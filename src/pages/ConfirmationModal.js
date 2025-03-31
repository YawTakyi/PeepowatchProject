import React from 'react';
import { Modal } from 'react-bootstrap';
import { FaCheckCircle } from 'react-icons/fa';

const ConfirmationModal = ({ show, handleClose, message }) => {
  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Body style={{ textAlign: 'center', padding: '2rem' }}>
        <FaCheckCircle size={50} color="green" />
        <h4>{message}</h4>
      </Modal.Body>
    </Modal>
  );
};

export default ConfirmationModal;
