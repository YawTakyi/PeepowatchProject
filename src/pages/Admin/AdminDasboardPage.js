import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { listAdminCampaigns, updateCampaignStatus } from '../../actions/adminActions';
import Loader from '../../components/Loader';
import Message from '../../components/Message';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Tab, Tabs, Table, Button, Card, Modal, Form } from 'react-bootstrap';
import { formatDate } from '../../utils/formatDate';

const AdminDashboardPage = () => {
    const dispatch = useDispatch();

    const adminCampaignListReducer = useSelector(state => state.adminCampaignListReducer);
    const { loading, error, campaigns = [], patron_campaigns = [] } = adminCampaignListReducer;

    const adminUpdateCampaignStatusReducer = useSelector(state => state.adminUpdateCampaignStatusReducer);
    const { loading: loadingUpdate, success: successUpdate, error: errorUpdate } = adminUpdateCampaignStatusReducer;

    const [showDetailsModal, setShowDetailsModal] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [confirmAction, setConfirmAction] = useState(null);
    const [selectedCampaign, setSelectedCampaign] = useState(null);

    // Pagination states
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
        dispatch(listAdminCampaigns());
    }, [dispatch, successUpdate]);

    const handleStatusChange = (campaignId, status, campaign_type, fname, lname, email) => {
        dispatch(updateCampaignStatus(campaignId, status, campaign_type, fname, lname, email));
    };

    const handleShowDetails = (campaign) => {
        setSelectedCampaign(campaign);
        setShowDetailsModal(true);
    };

    const handleCloseDetails = () => {
        setShowDetailsModal(false);
        setSelectedCampaign(null);
    };

    const handleConfirmAction = (action, campaign) => {
        setConfirmAction(action);
        setSelectedCampaign(campaign);
        setShowConfirmModal(true);
    };

    const handleCloseConfirm = () => {
        setShowConfirmModal(false);
        setSelectedCampaign(null);
        setConfirmAction(null);
    };

    const handleConfirmStatusChange = () => {
        if (selectedCampaign && confirmAction) {
            handleStatusChange(selectedCampaign.id, confirmAction, selectedCampaign.type, selectedCampaign.user__first_name, selectedCampaign.user__last_name, selectedCampaign.user__email);
            handleCloseConfirm();
        }
    };

    const handleItemsPerPageChange = (event) => {
        setItemsPerPage(Number(event.target.value));
        setCurrentPage(1); // Reset to first page when items per page change
    };

    const handlePageChange = (newPage) => {
        setCurrentPage(newPage);
    };

    const paginate = (items) => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        return items.slice(startIndex, endIndex);
    };

    const renderCampaignRow = (campaign, type) => (
        <tr key={campaign.id}>
            <td>{campaign.campaign_name || campaign.name_of_cause}</td>
            <td>{campaign.status}</td>
            <td>{type}</td>
            <td>{formatDate(campaign.created_at)}</td>
            <td>{campaign.user__first_name} {campaign.user__last_name} {campaign.entity_name && `|| ${campaign.entity_name}`}</td>
            <td>
                {campaign.status === 'in_review' && (
                    <>
                        <Button variant="success" onClick={() => handleConfirmAction('approved', campaign)}>Approve</Button>
                        <Button variant="danger" onClick={() => handleConfirmAction('rejected', campaign)}>Reject</Button>
                    </>
                )}
                <Button onClick={() => handleShowDetails(campaign)}>Details</Button>
            </td>
            <td>
                <Card.Img 
                style={{ width: "20%" }}
                    variant="top" 
                    src={`http://127.0.0.1:8000/media/${campaign.image}`}              
                    height="150" 
                    alt={`${campaign.campaign_name || campaign.name_of_cause} image`}
                />
            </td>
        </tr>
    );

    const approvedCampaigns = campaigns.filter(campaign => campaign.status === 'approved');
    const pendingCampaigns = campaigns.filter(campaign => campaign.status === 'in_review');
    const rejectedCampaigns = campaigns.filter(campaign => campaign.status === 'rejected');
    const approvedPatronCampaigns = patron_campaigns.filter(campaign => campaign.status === 'approved');
    const pendingPatronCampaigns = patron_campaigns.filter(campaign => campaign.status === 'in_review');
    const rejectedPatronCampaigns = patron_campaigns.filter(campaign => campaign.status === 'rejected');

    return (<div className="h-min-screen campaigns-list-container  ">
                <div className='  pt-[106px] px-[29px] md:px-[44px] lg:px-[67px]  xl:px-[102px] lg:pt-[114px]  xl:pt-[124px]'>
        <div className="admin-dashboard">
            <h1>Admin Dashboard</h1>
            {loading ? <Loader /> : error ? <Message variant="danger">{error}</Message> : (
                <Tabs defaultActiveKey="campaigns" id="campaign-tabs">
                    <Tab eventKey="campaigns" title="Campaigns">
                        <h2>All Campaigns</h2>
                        <Tabs defaultActiveKey="pending" id="campaign-sub-tabs">
                            <Tab eventKey="pending" title="Pending">
                                <h2>Pending Campaigns</h2>
                                <Form.Group controlId="itemsPerPageSelect">
                                    <Form.Label>Items per page:</Form.Label>
                                    <Form.Control
                                        as="select"
                                        value={itemsPerPage}
                                        onChange={handleItemsPerPageChange}
                                        style={{ width: 'auto', display: 'inline-block', marginLeft: '10px' }}
                                    >
                                        <option value={10}>10</option>
                                        <option value={20}>20</option>
                                        <option value={50}>50</option>
                                        <option value={100}>100</option>
                                    </Form.Control>
                                </Form.Group>
                                <Table striped bordered hover>
                                    <thead>
                                        <tr>
                                            <th>Name</th>
                                            <th>Status</th>
                                            <th>Type</th>
                                            <th>Date Created</th>
                                            <th>Created by</th>
                                            <th>Actions</th>
                                            <th>Image</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {paginate(pendingCampaigns).map(campaign => renderCampaignRow(campaign, 'campaign'))}
                                        {paginate(pendingPatronCampaigns).map(campaign => renderCampaignRow(campaign, 'patron_campaign'))}
                                    </tbody>
                                </Table>
                                <div className="pagination">
                                    <Button disabled={currentPage === 1} onClick={() => handlePageChange(currentPage - 1)}>Previous</Button>
                                    <span> Page {currentPage} </span>
                                    <Button disabled={paginate(pendingCampaigns).length < itemsPerPage} onClick={() => handlePageChange(currentPage + 1)}>Next</Button>
                                </div>
                            </Tab>
                            <Tab eventKey="approved" title="Approved">
                                <h2>Approved Campaigns</h2>
                                <Form.Group controlId="itemsPerPageSelect">
                                    <Form.Label>Items per page:</Form.Label>
                                    <Form.Control
                                        as="select"
                                        value={itemsPerPage}
                                        onChange={handleItemsPerPageChange}
                                        style={{ width: 'auto', display: 'inline-block', marginLeft: '10px' }}
                                    >
                                        <option value={10}>10</option>
                                        <option value={20}>20</option>
                                        <option value={50}>50</option>
                                        <option value={100}>100</option>
                                    </Form.Control>
                                </Form.Group>
                                <Table striped bordered hover>
                                    <thead>
                                        <tr>
                                            <th>Name</th>
                                            <th>Status</th>
                                            <th>Type</th>
                                            <th>Date Created</th>
                                            <th>Created by</th>
                                            <th>Actions</th>
                                            <th>Image</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {paginate(approvedCampaigns).map(campaign => renderCampaignRow(campaign, 'campaign'))}
                                        {paginate(approvedPatronCampaigns).map(campaign => renderCampaignRow(campaign, 'patron_campaign'))}
                                    </tbody>
                                </Table>
                                <div className="pagination">
                                    <Button disabled={currentPage === 1} onClick={() => handlePageChange(currentPage - 1)}>Previous</Button>
                                    <span> Page {currentPage} </span>
                                    <Button disabled={paginate(approvedCampaigns).length < itemsPerPage} onClick={() => handlePageChange(currentPage + 1)}>Next</Button>
                                </div>
                            </Tab>
                            <Tab eventKey="rejected" title="Rejected">
                                <h2>Rejected Campaigns</h2>
                                <Form.Group controlId="itemsPerPageSelect">
                                    <Form.Label>Items per page:</Form.Label>
                                    <Form.Control
                                        as="select"
                                        value={itemsPerPage}
                                        onChange={handleItemsPerPageChange}
                                        style={{ width: 'auto', display: 'inline-block', marginLeft: '10px' }}
                                    >
                                        <option value={10}>10</option>
                                        <option value={20}>20</option>
                                        <option value={50}>50</option>
                                        <option value={100}>100</option>
                                    </Form.Control>
                                </Form.Group>
                                <Table striped bordered hover>
                                    <thead>
                                        <tr>
                                            <th>Name</th>
                                            <th>Status</th>
                                            <th>Type</th>
                                            <th>Date Created</th>
                                            <th>Created by</th>
                                            <th>Actions</th>
                                            <th>Image</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {paginate(rejectedCampaigns).map(campaign => renderCampaignRow(campaign, 'campaign'))}
                                        {paginate(rejectedPatronCampaigns).map(campaign => renderCampaignRow(campaign, 'patron_campaign'))}
                                    </tbody>
                                </Table>
                                <div className="pagination">
                                    <Button disabled={currentPage === 1} onClick={() => handlePageChange(currentPage - 1)}>Previous</Button>
                                    <span> Page {currentPage} </span>
                                    <Button disabled={paginate(rejectedCampaigns).length < itemsPerPage} onClick={() => handlePageChange(currentPage + 1)}>Next</Button>
                                </div>
                            </Tab>
                        </Tabs>
                    </Tab>
                    <Tab eventKey="withdrawals" title="Donation Withdrawals">
                        <h2>Donation Withdrawals</h2>
                        {/* Future implementation for donation withdrawals will go here */}
                    </Tab>
                </Tabs>
            )}
            {loadingUpdate && <Loader />}
            {errorUpdate && <Message variant="danger">{errorUpdate}</Message>}

            {selectedCampaign && (
                <Modal show={showDetailsModal} onHide={handleCloseDetails}>
                    <Modal.Header closeButton>
                        <Modal.Title>Campaign Details</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <h5><strong>Name:</strong> {selectedCampaign.campaign_name || selectedCampaign.name_of_cause}</h5>
                        <p><strong>Status:</strong> {selectedCampaign.status}</p>
                        <p><strong>Type:</strong> {selectedCampaign.campaign_name ? 'Campaign' : 'Patron Campaign'}</p>
                        <p><strong>Date Created:</strong> {formatDate(selectedCampaign.created_at)}</p>
                        <p><strong>Created by:</strong> {selectedCampaign.user__first_name} {selectedCampaign.user__last_name}</p>
                        <p><strong>Description:</strong> {selectedCampaign.campaign_description || selectedCampaign.description_of_cause}</p>
                        <p><strong>Funding:</strong> GHS{selectedCampaign.funding_goal || selectedCampaign.funding_amount}</p>
                        {selectedCampaign.image && (
                            <div className="image-preview-container">
                                <img
                                    alt="Campaign Preview"
                                    className="image-preview"
                                    src={`http://127.0.0.1:8000/media/${selectedCampaign.image}`}
                                />
                            </div>
                        )}
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={handleCloseDetails}>
                            Close
                        </Button>
                        {selectedCampaign.status === 'in_review' && (
                            <>
                                <Button variant="success" onClick={() => handleConfirmAction('approved', selectedCampaign)}>
                                    Approve
                                </Button>
                                <Button variant="danger" onClick={() => handleConfirmAction('rejected', selectedCampaign)}>
                                    Reject
                                </Button>
                            </>
                        )}
                    </Modal.Footer>
                </Modal>
            )}

            {showConfirmModal && (
                <Modal show={showConfirmModal} onHide={handleCloseConfirm}>
                    <Modal.Header closeButton>
                        <Modal.Title>Confirm Action</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        Are you sure you want to {confirmAction} this campaign?
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={handleCloseConfirm}>
                            Cancel
                        </Button>
                        <Button variant="primary" onClick={handleConfirmStatusChange}>
                            Confirm
                        </Button>
                    </Modal.Footer>
                </Modal>
            )}
        </div>
        </div>
        </div>
    );
};

export default AdminDashboardPage;
