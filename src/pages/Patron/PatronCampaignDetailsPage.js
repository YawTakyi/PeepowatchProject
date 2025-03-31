
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { getPatronCampaignDetails } from '../../actions/patronAction';
import { getPatronTeamMemberDetails } from '../../actions/staffActions';
import { getPatronTeamMemberWithdrawals } from '../../actions/withdrawalActions';
import { Spinner, Row, Col, Container, Card, Button, Modal, Alert } from 'react-bootstrap';
import Message from '../../components/Message';
import ShareModal from '../Other/ShareCampaignModal';
import ContactOrganizerModal from '../Campaign/ContactOrganizerModal';
import PatronTeamMemberModal from '../../pages/Patron/PatronTeamMember';
import 'bootstrap/dist/css/bootstrap.min.css';
import { formatDate } from '../../utils/formatDate';
import Logo from "../Account/LogIn/assets/logo1.png";
import verified from '../../images/verified.svg'
import ShareCampaignModal from '../Campaign/ShareModal';



function PatronCampaignDetailsPage() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const id = location.state?.id;
    const { slug } = useParams();

    const [showShareModal, setShowShareModal] = useState(false);
    const handleCloseShareModal = () => setShowShareModal(false);
    const handleShowShareModal = () => setShowShareModal(true);

    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);

    const handleShow = () => setShow(true);




    const [showTeamMemberModal, setShowTeamMemberModal] = useState(false);
    const [showContactOrganizerModal, setShowContactOrganizerModal] = useState(false);
    const handleCloseTeamMemberModal = () => setShowTeamMemberModal(false);
    const handleShowTeamMemberModal = () => setShowTeamMemberModal(true);
    const handleCloseContactOrganizerModal = () => setShowContactOrganizerModal(false);
    const handleShowContactOrganizerModal = () => setShowContactOrganizerModal(true);

    const patronCampaignDetailsReducer = useSelector(state => state.patronCampaignDetailsReducer);
    const { loading, error, patronCampaign } = patronCampaignDetailsReducer;

    const userLoginReducer = useSelector(state => state.userLoginReducer);
    const { userInfo } = userLoginReducer;

    const getPatronTeamMemberDetailsReducer = useSelector(state => state.getPatronTeamMemberDetailsReducer);
    const { loading: staffLoading, staff, error: staffError } = getPatronTeamMemberDetailsReducer;

    const withdrawalsPatronReducer = useSelector(state => state.withdrawalsPatronReducer);
    const { loading: withdrawalsLoading, withdrawals, error: withdrawalsError } = withdrawalsPatronReducer;

    useEffect(() => {
        dispatch(getPatronCampaignDetails(id));
        dispatch(getPatronTeamMemberDetails(id));
        dispatch(getPatronTeamMemberWithdrawals(id));
    }, [dispatch, id]);

    useEffect(() => {
        const defaultTitle = 'Peepowatch | Support Causes & Ensure Accountability';
        document.title = patronCampaign.name_of_cause ? patronCampaign.name_of_cause : defaultTitle;

        return () => {
            document.title = defaultTitle;
        };
    }, [patronCampaign.name_of_cause]);

    const campaignLink = `http://127.0.0.1:8000/patron-campaign/${slug}`;

    const calculateTotalWithdrawals = (withdrawals) => {
        const totalAmount = withdrawals.reduce((total, withdrawal) => total + withdrawal.amount, 0);
        return totalAmount;
    };
    const handleEditPatronCampaign = (patronCampaign) => {
        navigate(`/patron-campaign-update/${patronCampaign.slug}`, { state: { id: patronCampaign.id } });
    };
    const totalWithdrawals = calculateTotalWithdrawals(withdrawals);
    const amountLeft = patronCampaign.funding_amount - totalWithdrawals;

    // State for handling read more/read less functionality
    const [showFullDescription, setShowFullDescription] = useState(false);
    const toggleDescription = () => setShowFullDescription(!showFullDescription);

    // Function to truncate description if needed
    const renderDescription = (description) => {
        const maxLines = 5;
        const maxCharacters = 300;
        if (description && description.length > maxCharacters) {
            return (
                <div className='font-normal text-sm   text-peepinput '>
                    <p >
                        {showFullDescription ? description : `${description.substring(0, maxCharacters)}...`}
                    </p>
                    <Button className=' px-0 font-bold !text-peepgreen bg-none focus:outline-none hover:text-peepgreen active:text-peepgreen' variant="link" onClick={toggleDescription}>
                        {showFullDescription ? "Show less" : "Show more"}
                    </Button>
                </div>
            );
        }
        return <p className='h-fit h-max-xl:h-[95px]  h-max-[114px] font-normal text-sm text-peepinput '>{description}</p>;
    };


    return (
        <div className='pt-[126px] md:pt-[127px] lg:pt-[148px] xl:pt-[173px] px-[30px] md:px-[44px] lg:px-[67px] xl:pl-[122px] xl:pr-[257px] pb-[136px] flex-col justify-between'>

            {/* <ShareModal
                show={showShareModal}
                handleClose={handleCloseShareModal}
                campaignLink={campaignLink}
                campaignName={patronCampaign.name_of_cause}
            /> */}







            {/* new */}
            <div className=" cursor-pointer flex flex-col md:flex-row md:flex-grow md:gap-[22px] xl:gap-[41px] justify-between mb-[86px] ">
                <div className=' flex flex-col w-full justify-between items-start'>
                    <div className='w-full flex flex-col '>


                        <div className=' w-full  '>
                            <img
                                src={`http://127.0.0.1:8000/${patronCampaign.image}`}
                                alt={patronCampaign.campaign_name}
                                className="w-full   h-[230px]  md:h-[232px] lg:h-[317px] xl:h-[439px] object-cover rounded-[10px] shadow-input md:shadow-none"
                            />
                        </div>

                        {/* tablet screen */}
                        <div className=" hidden lg:hidden md:flex  flex align-content-end  gap-[24px] items-center mt-[24px]">

                            {userInfo?.is_superuser && (
                                <div className="flex flex-col items-center justify-center gap-[7px]">
                                    <Button
                                        variant="primary"
                                        className="rounded-full bg-transparent text-[#33BBC5] p-2 border-1 border-[#C1C1C150]"
                                        onClick={() => setShowTeamMemberModal(true)}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" height="24px"
                                            viewBox="0 -960 960 960" fill="#33BBC5"
                                            width="24px">
                                            <path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z" />
                                        </svg>
                                    </Button>
                                    <p className="text-peepinput text-base" >Add</p>

                                </div>
                            )}
                            {userInfo?.is_superuser && (
                                <div className="flex flex-col items-center justify-center gap-[7px]">
                                    <Button
                                        className="rounded-full bg-transparent text-[#33BBC5] p-2 border-1 border-[#C1C1C150]"
                                        // onClick={() => navigate(`/campaign-update/${campaign.slug}`, { state: { id: campaign.id } })}
                                        // onClick={() => setCampaignUpdateModal(true)}
                                        onClick={handleEditPatronCampaign}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" height="24px"
                                            viewBox="0 -960 960 960" fill="#33BBC5"
                                            width="24px">
                                            <path
                                                d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z" />
                                        </svg>
                                    </Button>
                                    <p className="text-peepinput text-base" >Edit</p>
                                    {/* <CampaignUpdateModal show={showCampaignUpdateModal} handleClose={handleCloseCampaignUpdateModal} handleCancelEdit={handleCancelEdit} /> */}
                                </div>

                            )}

                            <div className=" flex flex-col items-center justify-center gap-[7px]">
                                <Button onClick={() => handleShowShareModal(true)}
                                    className=" rounded-full bg-transparent text-[#33BBC5] p-2 border-1 border-[#C1C1C150]"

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
                                    campaignName={patronCampaign.campaign_name}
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

                            {/* <div className={`fixed  inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50  `}>
                                <div className=" bg-white rounded-lg w-full max-w-[90%] sm:max-w-[386px] lg:max-w-[502px]  h-fit pt-[19px] lg:pt-[34px] pb-[51px] lg:pb-[77px] px-[31px]  relative">
                                    <div className="flex justify-end ">
                                        <button
                                            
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
                                        <p> "{patronCampaign.campaign_name}"</p>
                                    </div>
                                    <div className=" flex flex-col mt-[28px] lg:mt-[41px]  sm:flex-row  gap-[11px] lg:gap-[13px]">
                                        <button
                                            type="button"
                                            className=" whitespace-nowrap w-full justify-center h-[30px] lg:h-[40px] px-[34px]  lg:px-[45px] border-none text-sm font-bold rounded-md text-white bg-peepgreen focus:outline-none focus:ring-2"
                                        >
                                            Confirm delete

                                        </button>
                                        <button
                                            type="button"
                                           
                                            className=" whitespace-nowrap w-full justify-center h-[30px] lg:h-[40px]  px-[34px] lg:px-[45px] font-bold border border-peepmedgray rounded-md text-sm   focus:outline-none focus:ring-2 "
                                        >
                                            Cancel
                                        </button>

                                    </div>
                                </div> 
                            </div>*/}


                        </div>

                    </div>

                </div>


                <div className=" w-full flex flex-col gap-[8px] lg:gap-[10px] pt-[23px] md:pt-0   ">
                    <div>
                        <div className="text-base bg-peepgray px-[11px] py-[5px] xl:px-[12px] xl:py-[6px] rounded-[8px] inline-flex gap-[5px] items-center lg:text-base ">
                            Organised by {patronCampaign.entity_name}
                            <img src={verified} alt='verified' />
                        </div>

                    </div>
                    <p className="font-bold text-sm lg:text-sm  xl:text-lg flex justify-between">
                        {patronCampaign.campaign_name || patronCampaign.name_of_cause}
                    </p>

                    <div className="flex mb-[27px] text-base font-bold gap-[13px]  lg:text-base justify-between items-start lg:mt-[3px]">
                        <p className=" "> Funding Amount {`GH₵${patronCampaign.funding_amount}`} </p>

                    </div>
                    {renderDescription(patronCampaign.description_of_cause)}


                    {/* mobile screen */}
                    <div className=" md:hidden lg:flex  mb-[25px] flex align-content-end  gap-[24px] items-center mt-[25px] lg:mt-[17px]">

                        {userInfo?.is_superuser && (
                            <div className="flex flex-col items-center justify-center gap-[7px]">
                                <Button
                                    variant="primary"
                                    className="rounded-full bg-transparent text-[#33BBC5] p-2 border-1 border-[#C1C1C150]"
                                    onClick={() => setShowTeamMemberModal(true)}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" height="24px"
                                        viewBox="0 -960 960 960" fill="#33BBC5"
                                        width="24px">
                                        <path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z" />
                                    </svg>
                                </Button>
                                <p className="text-peepinput text-base" >Add</p>

                            </div>
                        )}
                        {userInfo?.is_superuser && (
                            <div className="flex flex-col items-center justify-center gap-[7px]">
                                <Button
                                    className="rounded-full bg-transparent text-[#33BBC5] p-2 border-1 border-[#C1C1C150]"
                                // onClick={() => navigate(`/campaign-update/${campaign.slug}`, { state: { id: campaign.id } })}
                                // onClick={() => setCampaignUpdateModal(true)}
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" height="24px"
                                        viewBox="0 -960 960 960" fill="#33BBC5"
                                        width="24px">
                                        <path
                                            d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z" />
                                    </svg>
                                </Button>
                                <p className="text-peepinput text-base" >Edit</p>
                                {/* <CampaignUpdateModal show={showCampaignUpdateModal} handleClose={handleCloseCampaignUpdateModal} handleCancelEdit={handleCancelEdit} /> */}
                            </div>

                        )}

                        <div className=" flex flex-col items-center justify-center gap-[7px]">
                            <Button
                                onClick={() => handleShowShareModal(true)}
                                className=" rounded-full bg-transparent text-[#33BBC5] p-2 border-1 border-[#C1C1C150]"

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
                                campaignName={patronCampaign.name_of_cause}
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

                        {/* <div className={`fixed  inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50  `}>
                            <div className=" bg-white rounded-lg w-full max-w-[90%] sm:max-w-[386px] lg:max-w-[502px]  h-fit pt-[19px] lg:pt-[34px] pb-[51px] lg:pb-[77px] px-[31px]  relative">
                                <div className="flex justify-end ">
                                    <button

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
                                    <p> "{patronCampaign.campaign_name}"</p>
                                </div>
                                <div className=" flex flex-col mt-[28px] lg:mt-[41px]  sm:flex-row  gap-[11px] lg:gap-[13px]">
                                    <button
                                        type="button"
                                        className=" whitespace-nowrap w-full justify-center h-[30px] lg:h-[40px] px-[34px]  lg:px-[45px] border-none text-sm font-bold rounded-md text-white bg-peepgreen focus:outline-none focus:ring-2"
                                    >
                                        Confirm delete

                                    </button>
                                    <button
                                        type="button"

                                        className=" whitespace-nowrap w-full justify-center h-[30px] lg:h-[40px]  px-[34px] lg:px-[45px] font-bold border border-peepmedgray rounded-md text-sm   focus:outline-none focus:ring-2 "
                                    >
                                        Cancel
                                    </button>

                                </div>
                            </div>
                        </div> */}


                    </div>






                    <div className=' md:mt-[13px] lg:mt-0 flex flex-col xl:flex-row gap-[16px]'>
                        <button  onClick={handleShowContactOrganizerModal} className="w-full   rounded-[5px] text-white bg-peepgreen h-[40px] text-sm " >
                            Send <span className='font-bold'>{patronCampaign.entity_name} </span> a message
                           
                        </button>
                    </div>
                    <ContactOrganizerModal
                        show={showContactOrganizerModal}
                        handleClose={handleCloseContactOrganizerModal}
                        organizerEmail={patronCampaign.campaign_creator_email}
                        organizerFirstName={patronCampaign.campaign_creator_first_name}
                        organizerLastName={patronCampaign.campaign_creator_last_name}
                        campaign={patronCampaign.id}
                    />

                </div>
            </div>

            <div className='mt-[86px] mb-[50px] grid grid-cols-1 md:grid-cols-3  gap-[51px] justify-center'>
                {/* Withdrawals Section */}
                <div className='flex flex-col h-full justify-between'>
                    <div>
                        <h4 className='text-lg font-bold'>Withdrawals ({withdrawals.length})</h4>
                        {withdrawalsLoading ? (
                            ''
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
                    </div>
                    <button className="  text-sm font-bold w-[45.3%] md:w-[170px] h-[40px] border border-peepmedgray rounded mt-[20px]">
                        See All
                    </button>
                </div>


                {/* Campaign Team Section */}
                {staff.length > 0 && (
                    <div className='flex flex-col h-full justify-between'>
                        <div>
                            <h4 className='text-lg font-bold'>Campaign team ({staff.length})</h4>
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
                        </div>
                        <button className="w-[45.3%]  text-sm font-bold md:w-[170px] h-[40px] border border-peepmedgray rounded mt-[20px]">
                            See All
                        </button>
                    </div>


                )}
            </div>

        </div>
    );
}

export default PatronCampaignDetailsPage;
