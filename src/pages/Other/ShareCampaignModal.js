// src/components/ShareModal.js
import React from 'react';
import { Modal, Button } from 'react-bootstrap';
import { FacebookShareButton, WhatsappShareButton, TwitterShareButton } from 'react-share';
import { FaFacebook, FaWhatsapp, FaTwitter, FaLink } from 'react-icons/fa';

const ShareCampaignModal = ({ show, handleClose, campaignLink, campaignName }) => {

    const handleCopyLink = () => {
        navigator.clipboard.writeText(campaignLink);
        alert('Campaign link copied to clipboard!');
    };

    return (
        <Modal show={show} onHide={handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>Help by sharing</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <div className="d-flex justify-content-around">
                    <FacebookShareButton url={campaignLink} quote={campaignName}>
                        <FaFacebook size={32} />
                    </FacebookShareButton>
                    <WhatsappShareButton url={campaignLink} title={campaignName}>
                        <FaWhatsapp size={32} />
                    </WhatsappShareButton>
                    <TwitterShareButton url={campaignLink} title={campaignName}>
                        <FaTwitter size={32} />
                    </TwitterShareButton>
                    <Button variant="link" onClick={handleCopyLink}>
                        <FaLink size={32} />
                    </Button>
                </div>
            </Modal.Body>
            
        </Modal>
    );
};

export default ShareCampaignModal;
