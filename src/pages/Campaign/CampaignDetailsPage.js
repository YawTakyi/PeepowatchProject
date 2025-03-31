import React, { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { getCampaignDetails, deleteCampaign } from '../../actions/campaignActions';
import { getDonationDetails } from '../../actions/donateActions';
import { getTeamMemberDetails } from '../../actions/staffActions';
import { getWithdrawals } from '../../actions/withdrawalActions'; // Import action to fetch withdrawals
import { Spinner, Row, Col, Container, Card, Button, Modal, Alert } from 'react-bootstrap';
import { CREATE_CAMPAIGN_RESET, DELETE_CAMPAIGN_RESET, UPDATE_CAMPAIGN_RESET } from '../../constants';
import Message from '../../components/Message';
// import ShareModal from '../Other/ShareCampaignModal';
import ShareCampaignModal from './ShareModal';
import CampaignsListPage from '../CampaignListPage';
import ContactOrganizerModal from './ContactOrganizerModal';
import TeamMemberModal from '../TeamMember/TeamMemberModal';
import AllDonationsModal from '../Donate/AllDonationsModal';
// import 'bootstrap/dist/css/bootstrap.min.css';
import { formatDate } from '../../utils/formatDate'; // Import the formatDate utility
import { ProgressBar } from 'react-bootstrap';
import SearchBarForCampaigns from '../../components/SearchBarForCampaigns';
import verified from '../../images/verified.svg'
import Logo from "../Account/LogIn/assets/logo1.png";
import CampaignUpdateModal from './CampaignUpdateModal';
import withdrawal from '../../images/withdrawal.svg'
import WithdrawalPageModal from '../Withdrawal/WithdrawalPageModal';




function CampaignDetailsPage() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const id = location.state?.id;
    const { slug } = useParams();

    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);

    const handleShow = () => setShow(true);


    const modalRef = useRef(null);


    const [showShareModal, setShowShareModal] = useState(false);
    const handleCloseShareModal = () => setShowShareModal(false);

    const [showCampaignUpdateModal, setCampaignUpdateModal] = useState(false);
    const handleCloseCampaignUpdateModal = () => setCampaignUpdateModal(false);

    const [showWithdrawalModal, setWithdrawalModal] = useState(false);
    const handleCloseWithdrawalModal = () => setWithdrawalModal(false);

    const handleCancelEdit = (campaign) => {
        setCampaignUpdateModal(false);
        navigate(`/campaign/${campaign.slug}`, { state: { id: campaign.id } });
    };



    const [showTeamMemberModal, setShowTeamMemberModal] = useState(false);
    const [showContactOrganizerModal, setShowContactOrganizerModal] = useState(false);
    const handleCloseTeamMemberModal = () => setShowTeamMemberModal(false);
    const handleCloseContactOrganizerModal = () => setShowContactOrganizerModal(false);
    const handleShowContactOrganizerModal = () => setShowContactOrganizerModal(true);

    const [showAllDonationsModal, setShowAllDonationsModal] = useState(false);
    const handleCloseAllDonationsModal = () => setShowAllDonationsModal(false);
    const handleShowAllDonationsModal = () => setShowAllDonationsModal(true);

    const campaignDetailsReducer = useSelector(state => state.campaignDetailsReducer);
    const { loading, error, campaign } = campaignDetailsReducer;

    const userLoginReducer = useSelector(state => state.userLoginReducer);
    const { userInfo } = userLoginReducer;

    const getStaffDetailsReducer = useSelector(state => state.getStaffDetailsReducer);
    const { loading: staffLoading, staff, error: staffError } = getStaffDetailsReducer;

    const donateCampaignReducer = useSelector(state => state.donateCampaignReducer);
    const { loading: donationLoading, donation, error: donationError } = donateCampaignReducer;

    const withdrawalsReducer = useSelector(state => state.withdrawalsReducer);
    const { loading: withdrawalsLoading, withdrawals, error: withdrawalsError } = withdrawalsReducer;

    const confirmDelete = () => {
        dispatch(deleteCampaign(id));
        handleClose();
    }

    const deleteCampaignReducer = useSelector(state => state.deleteCampaignReducer);
    const { success: campaignDeletionSuccess } = deleteCampaignReducer;

    useEffect(() => {
        dispatch(getCampaignDetails(id));
        dispatch(getTeamMemberDetails(id));
        dispatch(getDonationDetails(id));
        dispatch(getWithdrawals(id)); // Fetch withdrawals for this campaign
    }, [dispatch, id]);

    if (campaignDeletionSuccess) {
        alert("Campaign successfully deleted.");
        navigate("/");
        dispatch({ type: DELETE_CAMPAIGN_RESET });
    }

    useEffect(() => {
        const defaultTitle = 'Peepowatch | Support Causes & Ensure Accountability';
        document.title = campaign.campaign_name ? campaign.campaign_name : defaultTitle;

        return () => {
            document.title = defaultTitle; // Reset title on unmount
        };
    }, [campaign.campaign_name]);

    const campaignLink = `http://localhost:3000/campaign/${slug}`;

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

    const handleDonateClick = () => {
        navigate(`/donate/${campaign.slug}`, { state: { id: campaign.id } });
    };

    const handleWithdrawClick = () => {
        navigate(`/withdraw/${campaign.slug}`, { state: { id: campaign.id } });
    };

    const handleEditCampaign = () => {
        navigate(`/campaign-update/${campaign.slug}`, { state: { id: campaign.id } });
    };

    const calculateTotalWithdrawals = (withdrawals) => {
        const totalAmount = withdrawals.reduce((total, withdrawal) => total + withdrawal.amount, 0);
        return totalAmount;
    };

    const totalWithdrawals = calculateTotalWithdrawals(withdrawals);
    const amountLeft = campaign.total_donations - totalWithdrawals;

    // State for handling read more/read less functionality
    const [showFullDescription, setShowFullDescription] = useState(false);
    const toggleDescription = () => setShowFullDescription(!showFullDescription);

    // Function to truncate description if needed
    const renderDescription = (description) => {
        const maxLines = 5;
        const maxCharacters = 300;
        if (description && description.length > maxCharacters) {
            return (
                <div className='font-normal text-sm  text-peepinput '>
                    <p >
                        {showFullDescription ? description : `${description.substring(0, maxCharacters)}...`}
                    </p>
                    <Button className=' px-0 font-bold !text-peepgreen bg-none focus:outline-none hover:text-peepgreen active:text-peepgreen' variant="link" onClick={toggleDescription}>
                        {showFullDescription ? "Show less" : "Show more"}
                    </Button>
                </div>
            );
        }
        return <p className=' h-fit xl:h-max-[95px] h-max-[114px] font-normal text-sm text-peepinput '>{description}</p>;
    };
    const progressPercentage = Math.min((campaign.total_donations / campaign.funding_goal) * 100, 100);

    const capitalizeFirstLetter = (str) =>
        str
            .split(' ')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
            .join(' ');

    const capitalize = (str) =>
        str ? str.charAt(0).toUpperCase() + str.slice(1).toLowerCase() : '';


    const formatNumber = (number) => {
        return number ? number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") : '0';
    };


    return (
        <>
            <div className='pt-[126px] md:pt-[127px] lg:pt-[148px] xl:pt-[173px] px-[30px] md:px-[44px] lg:px-[67px] xl:pl-[122px] xl:pr-[257px] pb-[136px] flex-col justify-between'>
                {/* Share Modal */}
                {/* <ShareModal
                    show={showShareModal}
                    handleClose={handleCloseShareModal}
                    campaignLink={campaignLink}
                    campaignName={campaign.campaign_name}
                /> */}

                {/* Delete Confirmation Modal */}
                {/* <Modal show={show} onHide={handleClose}>
                    <Modal.Header closeButton>
                        <Modal.Title>
                            <i style={{ color: "#e6e600" }} className="fas fa-exclamation-triangle"></i>
                            {" "}
                            Delete Confirmation
                        </Modal.Title>
                    </Modal.Header>
                    <Modal.Body>Are you sure you want to delete this campaign <em>"{campaign.campaign_name}"</em>?</Modal.Body>
                    <Modal.Footer>
                        <Button variant="danger" onClick={confirmDelete}>
                            Confirm Delete
                        </Button>
                        <Button variant="primary" onClick={handleClose}>
                            Cancel
                        </Button>
                    </Modal.Footer>
                </Modal>

                {loading && (
                    <div style={{ display: "flex" }}>
                        <h5>Getting Campaign Details</h5>
                        <span className="ml-2">
                            <Spinner animation="border" />
                        </span>
                    </div>
                )}
                {error ? (
                    <Message variant='danger'>{error}</Message>
                ) : (
                    <div>
                        <Container>
                            <Row>
                                <b>{campaign.campaign_name}</b>
                                <Col md={6}>
                                    <Card.Img variant="top" src={`http://127.0.0.1:8000/${campaign.image}`} height="420" style={{ width: "40%" }} />
                                    <b>{campaign.campaign_intro}</b>

                                    {renderDescription(campaign.campaign_description)}
                                    <p>{formatDate(campaign.created_at)}</p> {/* Display formatted date */}

                {/* <div>
                                        <p>{`${campaign.campaign_creator_first_name} ${campaign.campaign_creator_last_name} is organizing this campaign.`}</p>
                                        <button
                                            onClick={handleShowContactOrganizerModal}
                                            className="ml-2 mt-2 btn btn-primary btn-sm button-focus-css"  >
                                            Send {campaign.campaign_creator_first_name} {campaign.campaign_creator_last_name} a message
                                        </button>
                                        <ContactOrganizerModal
                                            show={showContactOrganizerModal}
                                            handleClose={handleCloseContactOrganizerModal}
                                            organizerEmail={campaign.campaign_creator_email}
                                            organizerFirstName={campaign.campaign_creator_first_name}
                                            organizerLastName={campaign.campaign_creator_last_name}
                                            campaign={campaign.id}
                                        />
                                    </div>

                                    {userInfo ? (
                                        <span style={{ display: "flex" }}>
                                            {userInfo.id === campaign.user ? (
                                                <>
                                                    <button
                                                        className="ml-2 mt-2 btn btn-primary btn-sm button-focus-css"
                                                        onClick={handleEditCampaign}
                                                        style={{ width: "100%" }}
                                                    >
                                                        Edit Campaign
                                                    </button>
                                                    <button
                                                        className="btn mt-2 btn-danger btn-sm button-focus-css"
                                                        style={{ width: "100%" }}
                                                        onClick={handleShow}
                                                    >
                                                        Delete Campaign
                                                    </button>
                                                    <button
                                                        className="ml-2 mt-2 btn btn-primary btn-sm button-focus-css"
                                                        onClick={handleShowTeamMemberModal}
                                                        style={{ width: "100%" }}
                                                    >
                                                        Add Team Member
                                                    </button>
                                                    <TeamMemberModal
                                                        show={showTeamMemberModal}
                                                        handleClose={handleCloseTeamMemberModal}
                                                        campaign={campaign.id}
                                                    />
                                                </>
                                            ) : (
                                                <Alert className="alert alert-success mt-2">
                                                    <p>Click donate button to support campaign.</p>
                                                </Alert>
                                            )}
                                        </span>
                                    ) : (
                                        <Alert className="alert alert-danger mt-2">
                                            <p>Login to support this campaign.</p>
                                        </Alert>
                                    )}
                                </Col>

                                <Col md={6}>
                                    <Card.Title>{campaign.campaign_details}</Card.Title>
                                    <hr />
                                    <button className="btn btn-primary" onClick={handleDonateClick}>
                                        <span>Donate with Paystack</span>
                                    </button>
                                </Col>
                            </Row> */}

                {/* Display Withdrawals */}
                {/* {campaign.total_donations > 0 && (
                                <div className="mt-3">
                                    <ProgressBar
                                        now={progressPercentage}
                                        label={`${Math.round(progressPercentage)}%`}
                                        variant="success"
                                    />
                                </div>
                            )}

                            <p>{`GHS${campaign.total_donations} raised of GHS${campaign.funding_goal} goal`}</p>
                            <Row>

                                <Row>
                                    <button
                                        className="ml-2 mt-2 btn btn-primary btn-sm button-focus-css"
                                        onClick={handleShowShareModal}
                                        style={{ width: "10%" }}
                                    >
                                        Share Campaign
                                    </button>
                                </Row>
                                <Col>
                                    <h4>Withdrawals ({withdrawals.length})</h4>
                                    {withdrawalsLoading ? (
                                        <Spinner animation="border" />
                                    ) : withdrawalsError ? (
                                        <Message variant='danger'>{withdrawalsError}</Message>
                                    ) : (
                                        <>
                                            <p>Total Amount Withdrawn: GHS{totalWithdrawals}</p>
                                            <p>Total Amount Left: GHS{amountLeft}</p>
                                            {withdrawals.map(withdrawal => (
                                                <div key={withdrawal.id}>
                                                    <p>User: {withdrawal.user}, Amount: GHS{withdrawal.amount}, Method: {withdrawal.withdrawal_method}, Purpose: {withdrawal.purpose}, Date: {formatDate(withdrawal.date_created)}</p>
                                                </div>
                                            ))}
                                        </>
                                    )}
                                </Col>
                            </Row>

                            <Row>
                                {donation.length > 0 ? (
                                    <Col>
                                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                            <h4>Donations ({donation.length})</h4>
                                            {donation.length > 4 && (
                                                <button
                                                    className="ml-2 mt-2 btn btn-primary btn-sm button-focus-css"
                                                    onClick={handleShowAllDonationsModal}
                                                >
                                                    See All
                                                </button>
                                            )}
                                        </div>
                                        {donationLoading ? (
                                            <Spinner animation="border" />
                                        ) : donationError ? (
                                            <Message variant='danger'>{donationError}</Message>
                                        ) : (
                                            <div style={{ height: '200px', overflowY: 'scroll' }}>
                                                {donation.slice(0, 10).map(donation => (
                                                    <div key={donation.id}>
                                                        <p>Donor: {donation.name}, Amount: GHS{donation.amount}, When: {formatTimeSince(donation.date_created)}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </Col>
                                ) : (
                                    <Col>
                                        <h4>Donations (0)</h4>
                                        <p>Be the first to donate to this campaign.</p>
                                    </Col>
                                )}
                            </Row> */}


                {/* <Row>
                                {staff.length > 0 && (
                                    <Col>
                                        <h4>Campaign team ({staff.length})</h4>
                                        {staffLoading ? (
                                            <Spinner animation="border" />
                                        ) : staffError ? (
                                            <Message variant='danger'>{staffError}</Message>
                                        ) : (
                                            staff.map(member => (
                                                <div key={member.id}>
                                                    <p>Name: {member.user.first_name} {member.user.last_name}</p>
                                                    <p>Role: {member.role}</p>
                                                </div>
                                            ))
                                        )}
                                    </Col>
                                )}
                            </Row>
                        </Container> */}

                {/* new */}
                <div className=" cursor-pointer flex flex-col md:flex-row md:flex-grow md:gap-[22px] xl:gap-[41px] justify-between mb-[86px] ">
                    <div className=' flex flex-col w-full justify-between items-start'>
                        <div className='w-full flex flex-col '>


                            <div className=' w-full  '>
                                <img
                                    src={`http://127.0.0.1:8000/${campaign.image}`}
                                    alt={campaign.campaign_name}
                                    className="w-full   h-[230px] md:h-[232px] lg:h-[317px] xl:h-[439px] object-cover rounded-[10px] shadow-input md:shadow-none"
                                />
                            </div>

                            <div className=" hidden md:flex lg:hidden flex align-content-end  gap-[24px] items-center mt-[24px]  md:mt-[40px]">

                                {userInfo?.is_superuser && (
                                    <div className="flex flex-col items-center justify-center gap-[7px]">
                                        <Button
                                            variant="primary"
                                            className="rounded-full bg-transparent text-[#33BBC5] p-2.5 border-1 border-[#C1C1C150]"
                                            onClick={() => setShowTeamMemberModal(true)}
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" height="24px"
                                                viewBox="0 -960 960 960" fill="#33BBC5"
                                                width="24px">
                                                <path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z" />
                                            </svg>
                                        </Button>
                                        <p className="text-peepinput text-base" >Add</p>
                                        <TeamMemberModal
                                            show={showTeamMemberModal}
                                            handleClose={handleCloseTeamMemberModal}
                                            campaign={campaign.id}
                                        />
                                    </div>
                                )}
                                {userInfo?.is_superuser && (
                                    <div className="flex flex-col items-center justify-center gap-[7px]">
                                        <Button
                                            className="rounded-full bg-transparent text-[#33BBC5] p-2 border-1 border-[#C1C1C150]"
                                            // onClick={() => navigate(`/campaign-update/${campaign.slug}`, { state: { id: campaign.id } })}
                                            onClick={() => setCampaignUpdateModal(true)}
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" height="24px"
                                                viewBox="0 -960 960 960" fill="#33BBC5"
                                                width="24px">
                                                <path
                                                    d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z" />
                                            </svg>
                                        </Button>
                                        <p className="text-peepinput text-base" >Edit</p>
                                        <CampaignUpdateModal show={showCampaignUpdateModal} handleClose={handleCloseCampaignUpdateModal} handleCancelEdit={handleCancelEdit} />
                                    </div>

                                )}

                                <div className=" flex flex-col items-center justify-center gap-[7px]">
                                    <Button
                                        className=" rounded-full bg-transparent text-[#33BBC5] p-2 border-1 border-[#C1C1C150]"
                                        onClick={() => setShowShareModal(true)}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960"
                                            width="24px" fill="#33BBC5">
                                            <path
                                                d="M680-80q-50 0-85-35t-35-85q0-6 3-28L282-392q-16 15-37 23.5t-45 8.5q-50 0-85-35t-35-85q0-50 35-85t85-35q24 0 45 8.5t37 23.5l281-164q-2-7-2.5-13.5T560-760q0-50 35-85t85-35q50 0 85 35t35 85q0 50-35 85t-85 35q-24 0-45-8.5T598-672L317-508q2 7 2.5 13.5t.5 14.5q0 8-.5 14.5T317-452l281 164q16-15 37-23.5t45-8.5q50 0 85 35t35 85q0 50-35 85t-85 35Zm0-80q17 0 28.5-11.5T720-200q0-17-11.5-28.5T680-240q-17 0-28.5 11.5T640-200q0 17 11.5 28.5T680-160ZM200-440q17 0 28.5-11.5T240-480q0-17-11.5-28.5T200-520q-17 0-28.5 11.5T160-480q0 17 11.5 28.5T200-440Zm480-280q17 0 28.5-11.5T720-760q0-17-11.5-28.5T680-800q-17 0-28.5 11.5T640-760q0 17 11.5 28.5T680-720Zm0 520ZM200-480Zm480-280Z" />
                                        </svg>
                                    </Button>
                                    <p className=" text-peepinput text-base" >Share</p>
                                    <ShareCampaignModal
                                        show={showShareModal}
                                        handleClose={handleCloseShareModal}
                                        campaignLink={campaignLink}
                                        campaignName={campaign.campaign_name}
                                    />
                                </div>

                                {userInfo?.is_superuser && (
                                    <div className="flex flex-col items-center justify-center  gap-[7px]">
                                        <Button
                                            className="rounded-full bg-transparent text-[#33BBC5] p-2 border-1 border-[#C1C1C150]"
                                            onClick={handleShow}
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" height="24px"
                                                viewBox="0 -960 960 960" fill="#33BBC5"
                                                width="24px">
                                                <path
                                                    d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z" />
                                            </svg>
                                        </Button>
                                        <p className="text-peepinput text-base" >Delete</p>
                                    </div>
                                )}
                                {/* Delete Confirmation Modal */}

                                <div className={`fixed  inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50  ${show ? 'block' : 'hidden'}`}>
                                    <div ref={modalRef} className=" bg-white rounded-lg w-full max-w-[90%] sm:max-w-[386px] lg:max-w-[502px]  h-fit pt-[19px] lg:pt-[34px] pb-[51px] lg:pb-[77px] px-[31px]  relative">
                                        <div className="flex justify-end ">
                                            <button
                                                onClick={handleClose}
                                                className="mb-[16px] text-peepinput hover:text-gray-700 bg-peepgray p-2 w-[30px] h-[30px] rounded-full hover:bg-gray-300 focus:outline-none flex items-center justify-center"
                                            >
                                                <svg className="h-[29px] w-[29px] lg:h-[20px] lg:w-[20px]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth="2"
                                                        d="M6 18L18 6M6 6l12 12"
                                                    />
                                                </svg>
                                            </button>
                                        </div>
                                        <div className="flex justify-center mb-[11px] lg:mb-[34px]">
                                            <img src={Logo} alt="logo" className="align-items-center h-[21px] w-[93px]  lg:h-[29px] lg:w-[129px]" />
                                        </div>

                                        <h3 className="text-sm lg:text-lg font-bold text-center ">Delete confirmation</h3>
                                        <div className="mt-[11px] flex flex-col text-center text-base text-peepinput">
                                            <p className=" ">
                                                Are you sure you want to delete this campaign
                                            </p>
                                            <p> "{campaign.campaign_name}"</p>
                                        </div>
                                        <div className=" flex flex-col mt-[28px] lg:mt-[41px]  sm:flex-row  gap-[11px] lg:gap-[13px]">
                                            <button
                                                type="button"
                                                onClick={confirmDelete}
                                                className=" whitespace-nowrap w-full justify-center h-[30px] lg:h-[40px] px-[34px]  lg:px-[45px] border-none text-sm font-bold rounded-md text-white bg-peepgreen focus:outline-none focus:ring-2"
                                            >
                                                Confirm delete

                                            </button>
                                            <button
                                                type="button"
                                                onClick={handleClose}
                                                className=" whitespace-nowrap w-full justify-center h-[30px] lg:h-[40px]  px-[34px] lg:px-[45px] font-bold border border-peepmedgray rounded-md text-sm   focus:outline-none focus:ring-2 "
                                            >
                                                Cancel
                                            </button>

                                        </div>
                                    </div>
                                </div>

                                {userInfo?.is_superuser && (
                                <div className="flex flex-col items-center justify-center gap-[7px]">
                                    <Button
                                        variant="primary"
                                        className="rounded-full bg-transparent text-[#33BBC5] p-2 border-1 border-[#C1C1C150]"
                                        onClick={() => setWithdrawalModal(true)}
                                    >
                                       <img src={withdrawal} alt=''/>
                                    </Button>
                                    <p className="text-peepinput text-base" >Withdraw</p>
                                    <WithdrawalPageModal show={showWithdrawalModal} handleClose={handleCloseWithdrawalModal}  />

                                   
                                </div>
                            )}


                            </div>

                        </div>

                    </div>


                    <div className=" w-full flex flex-col gap-[8px] lg:gap-[14px] pt-[23px] md:pt-0   ">
                        <div>
                            <div className="text-base bg-peepgray px-[11px] py-[5px] xl:px-[12px] xl:py-[6px] rounded-[8px] inline-flex gap-[5px] items-center  lg:text-base ">
                                Created by {campaign.campaign_creator_first_name}
                                <img src={verified} alt='verified' />
                            </div>

                        </div>
                        <h5 className="font-bold text-sm lg:text-sm  xl:text-lg flex justify-between">
                            {capitalize(campaign.campaign_name || campaign.name_of_cause)}<span className='font-normal text-peepinput '>{`${progressPercentage}%`}</span>
                        </h5>
                        <div className="w-full bg-gray-200 rounded-[80px] h-[4px] lg:h-[5px] xl:mt-[10px]">
                            <div className="bg-[#33BBC5] h-[4px] rounded-[80px]"
                                style={{ width: `${progressPercentage}%` }}
                            ></div>
                        </div>
                        <div className="flex mb-[35px] text-base font-bold gap-[13px]  lg:text-base justify-between items-start lg:mt-[3px]">
                            <p className=" "> Target {`GH₵${formatNumber(campaign.funding_goal)}`} </p>
                            <p className='text-peepgreen'>Raised {`GH₵${formatNumber(campaign.total_donations)}`}</p>
                        </div>
                        {renderDescription(campaign.campaign_description)}

                        <div className=" md:hidden flex lg:flex  flex align-content-end  gap-[24px] items-center mt-[18px]  ">

                            {userInfo?.is_superuser && (
                                <div className="flex flex-col items-center justify-center gap-[7px]">
                                    <Button
                                        variant="primary"
                                        className="rounded-full bg-transparent text-[#33BBC5] p-1.5 border-1 border-[#C1C1C150]"
                                        onClick={() => setShowTeamMemberModal(true)}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" height="24px"
                                            viewBox="0 -960 960 960" fill="#33BBC5"
                                            width="24px">
                                            <path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z" />
                                        </svg>
                                    </Button>
                                    <p className="text-peepinput text-base" >Add</p>
                                    <TeamMemberModal
                                        show={showTeamMemberModal}
                                        handleClose={handleCloseTeamMemberModal}
                                        campaign={campaign.id}
                                    />
                                </div>
                            )}
                            {userInfo?.is_superuser && (
                                <div className="flex flex-col items-center justify-center gap-[7px]">
                                    <Button
                                        className="rounded-full bg-transparent text-[#33BBC5] p-1.5 border-1 border-[#C1C1C150]"
                                        // onClick={() => navigate(`/campaign-update/${campaign.slug}`, { state: { id: campaign.id } })}
                                        onClick={() => setCampaignUpdateModal(true)}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" height="24px"
                                            viewBox="0 -960 960 960" fill="#33BBC5"
                                            width="24px">
                                            <path
                                                d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z" />
                                        </svg>
                                    </Button>
                                    <p className="text-peepinput text-base" >Edit</p>
                                    <CampaignUpdateModal show={showCampaignUpdateModal} handleClose={handleCloseCampaignUpdateModal} handleCancelEdit={handleCancelEdit} />
                                </div>

                            )}

                            <div className=" flex flex-col items-center justify-center gap-[7px]">
                                <Button
                                    className=" rounded-full bg-transparent text-[#33BBC5] p-1.5 border-1 border-[#C1C1C150]"
                                    onClick={() => setShowShareModal(true)}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960"
                                        width="24px" fill="#33BBC5">
                                        <path
                                            d="M680-80q-50 0-85-35t-35-85q0-6 3-28L282-392q-16 15-37 23.5t-45 8.5q-50 0-85-35t-35-85q0-50 35-85t85-35q24 0 45 8.5t37 23.5l281-164q-2-7-2.5-13.5T560-760q0-50 35-85t85-35q50 0 85 35t35 85q0 50-35 85t-85 35q-24 0-45-8.5T598-672L317-508q2 7 2.5 13.5t.5 14.5q0 8-.5 14.5T317-452l281 164q16-15 37-23.5t45-8.5q50 0 85 35t35 85q0 50-35 85t-85 35Zm0-80q17 0 28.5-11.5T720-200q0-17-11.5-28.5T680-240q-17 0-28.5 11.5T640-200q0 17 11.5 28.5T680-160ZM200-440q17 0 28.5-11.5T240-480q0-17-11.5-28.5T200-520q-17 0-28.5 11.5T160-480q0 17 11.5 28.5T200-440Zm480-280q17 0 28.5-11.5T720-760q0-17-11.5-28.5T680-800q-17 0-28.5 11.5T640-760q0 17 11.5 28.5T680-720Zm0 520ZM200-480Zm480-280Z" />
                                    </svg>
                                </Button>
                                <p className=" text-peepinput text-base" >Share</p>
                                <ShareCampaignModal
                                    show={showShareModal}
                                    handleClose={handleCloseShareModal}
                                    campaignLink={campaignLink}
                                    campaignName={campaign.campaign_name}
                                />
                            </div>

                            {userInfo?.is_superuser && (
                                <div className="flex flex-col items-center justify-center  gap-[7px]">
                                    <Button
                                        className="rounded-full bg-transparent text-[#33BBC5] p-1.5 border-1 border-peepmedgray"
                                        onClick={handleShow}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" height="24px"
                                            viewBox="0 -960 960 960" fill="#33BBC5"
                                            width="24px">
                                            <path
                                                d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z" />
                                        </svg>
                                    </Button>
                                    <p className="text-peepinput text-base" >Delete</p>
                                </div>
                            )}
                            {/* Delete Confirmation Modal */}

                            <div className={`fixed  inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50  ${show ? 'block' : 'hidden'}`}>
                                <div ref={modalRef} className=" bg-white rounded-lg w-full max-w-[90%] sm:max-w-[386px] lg:max-w-[502px]  h-fit pt-[19px] lg:pt-[34px] pb-[51px] lg:pb-[77px] px-[31px]  relative">
                                    <div className="flex justify-end ">
                                        <button
                                            onClick={handleClose}
                                            className="mb-[16px] text-peepinput hover:text-gray-700 bg-peepgray p-1.5 w-[30px] h-[30px] rounded-full hover:bg-gray-300 focus:outline-none flex items-center justify-center"
                                        >
                                            <svg className="h-[29px] w-[29px] lg:h-[20px] lg:w-[20px]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                    d="M6 18L18 6M6 6l12 12"
                                                />
                                            </svg>
                                        </button>
                                    </div>
                                    <div className="flex justify-center mb-[11px] lg:mb-[34px]">
                                        <img src={Logo} alt="logo" className="align-items-center h-[21px] w-[93px]  lg:h-[29px] lg:w-[129px]" />
                                    </div>

                                    <h3 className="text-sm lg:text-lg font-bold text-center ">Delete confirmation</h3>
                                    <div className="mt-[11px] flex flex-col text-center text-base text-peepinput">
                                        <p className=" ">
                                            Are you sure you want to delete this campaign
                                        </p>
                                        <p> "{campaign.campaign_name}"</p>
                                    </div>
                                    <div className=" flex flex-col mt-[28px] lg:mt-[41px]  sm:flex-row  gap-[11px] lg:gap-[13px]">
                                        <button
                                            type="button"
                                            onClick={confirmDelete}
                                            className=" whitespace-nowrap w-full justify-center h-[30px] lg:h-[40px] px-[34px]  lg:px-[45px] border-none text-sm font-bold rounded-md text-white bg-peepgreen focus:outline-none focus:ring-2"
                                        >
                                            Confirm delete

                                        </button>
                                        <button
                                            type="button"
                                            onClick={handleClose}
                                            className=" whitespace-nowrap w-full justify-center h-[30px] lg:h-[40px]  px-[34px] lg:px-[45px] font-bold border border-peepmedgray rounded-md text-sm   focus:outline-none focus:ring-2 "
                                        >
                                            Cancel
                                        </button>

                                    </div>
                                </div>
                            </div>

                            {userInfo?.is_superuser && (
                                <div className="flex flex-col items-center justify-center gap-[7px]">
                                    <Button
                                        variant="primary"
                                        className="rounded-full bg-transparent text-[#33BBC5] p-1.5 border-1 border-[#C1C1C150]"
                                        onClick={() => setWithdrawalModal(true)}
                                    >
                                       <img src={withdrawal} alt=''/>
                                    </Button>
                                    <p className="text-peepinput text-base" >Withdraw</p>
                                    <WithdrawalPageModal show={showWithdrawalModal} handleClose={handleCloseWithdrawalModal}  />

                                   
                                </div>
                            )}


                        </div>



                        <div className='mt-[25px] flex flex-col xl:flex-row gap-[16px]'>
                            <button className="w-full   rounded-[5px] text-white bg-peepgreen h-[40px] text-sm font-bold" onClick={handleDonateClick}>
                                <span>Donate with Paystack</span>
                            </button>
                            <button
                                onClick={handleShowContactOrganizerModal}
                                className="w-full border border-peepmedgray rounded-[5px] h-[40px] text-sm font-normal"  >
                                Send <span className='font-bold'>{campaign.campaign_creator_first_name} {campaign.campaign_creator_last_name}</span> a message
                            </button>
                        </div>
                        <ContactOrganizerModal
                            show={showContactOrganizerModal}
                            handleClose={handleCloseContactOrganizerModal}
                            organizerEmail={campaign.campaign_creator_email}
                            organizerFirstName={campaign.campaign_creator_first_name}
                            organizerLastName={campaign.campaign_creator_last_name}
                            campaign={campaign.id}
                        />

                    </div>
                </div>

                {/* more  */}

                {/* Display Withdrawals */}

                <div className='mt-[46px] mb-[50px] grid grid-cols-1 md:grid-cols-3  gap-[54px] justify-center'>
                    {/* Withdrawals Section */}
                    <div className='flex flex-col h-full  justify-between'>
                        <div className='space-y-[7px] text-base mb-[33px]'>
                            <h4 className='flex text-lg font-bold items-center gap-[9px]'>Withdrawals <span className="relative flex items-center justify-center text-xs text-white font-bold bg-peepgreen w-[24px] h-[24px] rounded-full">0{withdrawals.length}</span></h4>
                            {withdrawalsLoading ? (
                                ''
                            ) : withdrawalsError ? (
                                <Message variant='danger'>{withdrawalsError}</Message>
                            ) : (
                                <>
                                    <p className='text-sm text-peepinput'>Total amount withdrawn <span className='text-peepgreen font-bold'> GHS {totalWithdrawals}</span> </p>
                                    <p className='text-sm text-peepinput'>Total amount left <span className='text-peepgreen font-bold'> GHS{amountLeft} </span></p>
                                    {withdrawals.map(withdrawal => (
                                        <div key={withdrawal.id}>
                                            <p className='text-sm font-bold mb-[4px] mt-[36px]'>{withdrawal.user}</p>
                                            <p className='text-sm text-peepgreen font-bold mb-[12px]'> GHS {withdrawal.amount} <span className=' ml-[12px] font-normal text-peepinput'>{formatDate(withdrawal.date_created)}</span> </p>
                                            <p className='text-sm  text-peepinput'> {withdrawal.purpose} </p>
                                            {/* Method: {withdrawal.withdrawal_method}, */}
                                        </div>
                                    ))}
                                </>
                            )}
                        </div>
                        <button className="  text-sm font-bold w-[54.2%] md:w-[170px] h-[40px] border border-peepmedgray rounded ">
                            See All
                        </button>
                    </div>

                    {/* Donations Section */}
                    <div className='flex flex-col h-full justify-between'>
                        <div className='mb-[33px]'>
                            {donation.length > 0 ? (
                                <>
                                    <h4 className='flex text-lg font-bold items-center gap-[9px]'> Donations <span className="relative flex items-center justify-center text-xs text-white font-bold bg-peepgreen w-[24px] h-[24px] rounded-full">0{donation.length}</span></h4>

                                    {donationLoading ? (
                                        <Spinner animation="border" />
                                    ) : donationError ? (
                                        <Message variant='danger'>{donationError}</Message>
                                    ) : (
                                        <div style={{ overflowY: 'scroll' }}>
                                            {donation.slice(0, 10).map(donation => (
                                                <div className='mt-[19px]' key={donation.id}>
                                                    <p className='text-sm font-normal text-peepinput'> {donation.name}</p>
                                                    <p className='font-bold mt-[5px] text-sm '> GHS{donation.amount} <span className='text-base font-normal text-peepinput ml-[5px]'> {formatTimeSince(donation.date_created)}</span></p>

                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div className='flex flex-col'>
                                    <h4 className='flex text-lg font-bold items-center gap-[9px] mb-[7px]'>Donations <span className="relative flex items-center justify-center text-xs text-white font-bold bg-peepgreen w-[24px] h-[24px] rounded-full">0{donation.length}</span></h4>

                                    <p className='text-sm  text-peepinput'>Be the first to donate to this campaign.</p>
                                </div>
                            )}
                        </div>
                        <button className="  w-[54.2%] md:w-[170px] text-sm font-bold h-[40px] border border-peepmedgray rounded ">
                            See All
                        </button>
                    </div>

                    {/* Campaign Team Section */}
                    {staff.length > 0 && (
                        <div className='flex flex-col h-full justify-between'>
                            <div>
                                <h4 className='flex text-lg font-bold gap-[10px] mb-[19px]'>Campaign team <span className="relative flex items-center justify-center text-xs text-white font-bold bg-peepgreen w-[24px] h-[24px] rounded-full">0{staff.length}</span></h4>
                                {staffLoading ? (
                                    <Spinner animation="border" />
                                ) : staffError ? (
                                    <Message variant='danger'>{staffError}</Message>
                                ) : (
                                    staff.map(member => (
                                        <div className='text-sm space-y-[5px] mb-[23px]' key={member.id}>
                                            <p className='text-peepinput'> {member.user.first_name} {member.user.last_name}</p>
                                            <p className='font-bold '> {member.role}</p>
                                        </div>
                                    ))
                                )}
                            </div>
                            <button className=" w-[54.2%] text-sm font-bold md:w-[170px] h-[40px] border border-peepmedgray rounded mt-[10px]">
                                See All
                            </button>
                        </div>
                    )}
                </div>


                <div>





                </div>




                {/* All Donations Modal */}
                <AllDonationsModal
                    show={showAllDonationsModal}
                    handleClose={handleCloseAllDonationsModal}
                    donations={donation}
                    campaignId={campaign.id}
                />

            </div >

        </>
    );
}

export default CampaignDetailsPage;
