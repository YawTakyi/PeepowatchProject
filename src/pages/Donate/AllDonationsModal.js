import React, { useState } from 'react';
import { Modal, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { formatDate } from '../../utils/formatDate';  // Import the formatDate utility

const AllDonationsModal = ({ show, handleClose, donations, campaignId }) => {
    const [showTopDonations, setShowTopDonations] = useState(false);

    function formatTimeSince(date) {
        const currentDate = new Date();
        const diffInMs = currentDate - new Date(date);
        const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
        const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
        const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

        if (diffInMinutes < 60) {
            return `${diffInMinutes} minute${diffInMinutes !== 1 ? 's' : ''} ago`;
        } else if (diffInHours < 24) {
            return `${diffInHours} hour${diffInHours !== 1 ? 's' : ''} ago`;
        } else {
            return `${diffInDays} day${diffInDays !== 1 ? 's' : ''} ago`;
        }
    }

    const sortedDonations = showTopDonations
        ? [...donations].sort((a, b) => b.amount - a.amount)
        : donations;

    return (
        <Modal show={show} onHide={handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>All Donations</Modal.Title>
                <Button 
                    variant="secondary" 
                    onClick={() => setShowTopDonations(!showTopDonations)}
                    style={{ marginLeft: 'auto' }}
                >
                    {showTopDonations ? 'See All Donations' : 'See Top Donations'}
                </Button>
            </Modal.Header>
            <Modal.Body>
                <div style={{ height: '400px', overflowY: 'scroll' }}>
                    {sortedDonations.map(donation => (
                        <div key={donation.id}>
                            <p>Donor: {donation.name}, Amount: {donation.amount}, When: {formatTimeSince(donation.date_created)}</p>
                        </div>
                    ))}
                </div>
            </Modal.Body>
            <Modal.Footer>
                <Link to={`/donate/${campaignId}`}>
                    <Button variant="primary">Donate Now</Button>
                </Link>
                <Button variant="secondary" onClick={handleClose}>Close</Button>
            </Modal.Footer>
        </Modal>
    );
};

export default AllDonationsModal;
