import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Form, Button, Modal } from 'react-bootstrap';
import { createCampaign } from '../../actions/campaignActions';
import { checkTokenValidation, logout } from '../../actions/userActions';
import { CREATE_CAMPAIGN_RESET } from '../../constants';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import SessionTimeoutModal from '../../components/SessionTimeoutModal';
import Footer from '../../components/Footer';
import ConfirmationModal from '../ConfirmationModal'; // Import the new confirmation modal component
import './CampaignCreatePage.css'; // Import the CSS file for custom styles
import deleteIcon from '../../images/delete.svg'
import upload from '../../images/upload.svg'


const CampaignCreatePage = () => {


    const [rows, setRows] = useState(10); // Default rows

    useEffect(() => {
        const updateRows = () => {
            const width = window.innerWidth;

            if (width < 744) {
                // Small screens
                setRows(9);
            } else if (width >= 768 && width < 1024) {
                // Medium screens
                setRows(10);
            } else if (width >= 1024 && width < 1444) {
                // Large screens
                setRows(14);
            } else {
                // Extra large screens
                setRows(13);
            }
        };

        updateRows(); // Run on component mount

        window.addEventListener('resize', updateRows); // Listen for resize events
        return () => window.removeEventListener('resize', updateRows); // Cleanup event listener on unmount
    }, []);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [campaign_name, setName] = useState("");
    const [campaign_description, setDescription] = useState("");
    const [campaign_intro, setIntro] = useState('');
    const [funding_goal, setGoal] = useState('');
    const [image, setImage] = useState(null);
    const [fileName, setFileName] = useState(""); // Default message
    const [fileSize, setFileSize] = useState(0); // Default message

    const [showModal, setShowModal] = useState(false);
    const [showReview, setShowReview] = useState(false);
    const [showConfirmation, setShowConfirmation] = useState(false);
    const fileInputRef = useRef(null);

    const userLoginReducer = useSelector(state => state.userLoginReducer);
    const { userInfo } = userLoginReducer;

    const createCampaignReducer = useSelector(state => state.createCampaignReducer);
    const { success: campaignCreationSuccess, error: campaignCreationError } = createCampaignReducer;

    const checkTokenValidationReducer = useSelector(state => state.checkTokenValidationReducer);
    const { error: tokenError } = checkTokenValidationReducer;

    document.title = "Peepowatch | Create Campaign";

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setImage(file);
            setFileName(file.name); // Update file name
            setFileSize((file.size / 1024).toFixed(1)); // Convert bytes to KB and round to 2 decimal places


        }
    };

    const handleRemoveImage = () => {
        setImage(null);
        setFileName(""); // Reset to default message
        if (fileInputRef.current) {
            fileInputRef.current.value = null; // Reset input field
        }
    };


    useEffect(() => {
        if (!userInfo) {
            navigate("/login");
        }
        dispatch(checkTokenValidation());
    }, [dispatch, userInfo, navigate]);

    useEffect(() => {
        if (tokenError === "Request failed with status code 401") {
            setShowModal(true);
        }
    }, [tokenError]);

    useEffect(() => {
        if (campaignCreationSuccess) {
            setShowReview(false); // Close the review modal
            setShowConfirmation(true); // Show the confirmation modal
            dispatch({
                type: CREATE_CAMPAIGN_RESET
            });
        }
    }, [campaignCreationSuccess, dispatch]);

    const handleLogout = () => {
        setShowModal(false);
        dispatch(logout());
        navigate("/login");
        window.location.reload();
    };

    const handleCloseModal = () => {
        setShowModal(false);
    };

    const handleCloseConfirmation = () => {
        setShowConfirmation(false);
        navigate(`/`);
    };

    const onSubmit = (e) => {
        e.preventDefault();

        let form_data = new FormData();
        form_data.append('campaign_name', campaign_name);
        form_data.append('campaign_intro', campaign_intro);
        form_data.append('campaign_description', campaign_description);
        form_data.append('funding_goal', funding_goal);
        form_data.append('image', image);
        dispatch(createCampaign(form_data));
    };

    const handleReview = () => {
        setShowReview(true);
    };

    const handleEdit = () => {
        setShowReview(false);
    };

    return (
        <div className="h-min-screen pt-[130px] md:pt-[118px] lg:pt-[144px] xl:pt-[173px] px-[29px] md:px-[44px] lg:px-[67px] xl:px-[120px] pb-[242px]">
            <p className='text-ml md:text-xl font-bold mb-[34px]'>Create a campaign</p>

            <Form onSubmit={onSubmit}>
                <div className='w-full md:flex gap-[17px] lg:gap-[20px] xl:gap-[85px]'>
                    <div className='w-full flex flex-col justify-between md:justify-normal gap-[20px] '>
                        <Form.Group controlId='campaign_name'>
                            <Form.Label className='font-bold text-base md:text-sm md:mb-[7px] mb-[10px]'><p >Campaign Name</p></Form.Label>
                            <Form.Control
                                required
                                autoFocus={true}
                                type="text"
                                value={campaign_name}
                                placeholder="campaign name"
                                onChange={(e) => setName(e.target.value)}
                                className='text-base font-normal h-[40px] md:h-[45px] rounded-[5px] md:rounded-[10px] bg-peepgray border-none placeholder:text-peepinput'
                            />
                        </Form.Group>

                        <Form.Group controlId='campaign_intro'>
                            <Form.Label className='font-bold text-base md:text-sm md:mb-[7px] mb-[10px]'><p >Campaign Introduction</p></Form.Label>
                            <Form.Control
                                required
                                autoFocus={true}
                                type="text"
                                value={campaign_intro}
                                placeholder="campaign introduction"
                                onChange={(e) => setIntro(e.target.value)}
                                className='text-base font-normal h-[40px] md:h-[45px] rounded-[5px] md:rounded-[10px]  border-none bg-peepgray placeholder:text-peepinput'
                            />
                        </Form.Group>

                        <Form.Group controlId='campaign_description'>
                            <Form.Label className='font-bold text-base md:text-sm md:mb-[7px] mb-[10px]' >Campaign Description</Form.Label>
                            <Form.Control
                                as='textarea'
                                rows={rows}
                                placeholder="campaign description"
                                value={campaign_description}
                                onChange={(e) => setDescription(e.target.value)}
                                required
                                className='text-base font-normal bg-peepgray rounded-[5px] md:rounded-[10px] border-none placeholder:text-peepinput'
                            />
                        </Form.Group>


                    </div>
                    <div className="w-full flex flex-col justify-between md:justify-normal mt-[20px] md:mt-0">

                        <Form.Group controlId='funding_goal'>
                            <Form.Label className='font-bold text-base md:text-sm md:mb-[7px] mb-[10px]'><p>Funding Goal</p></Form.Label>
                            <Form.Control
                                required
                                type="number"
                                value={funding_goal}
                                placeholder="GHS0.00"
                                onChange={(e) => setGoal(e.target.value)}
                                className='text-base h-[40px] md:h-[45px] rounded-[5px] md:rounded-[10px] font-normal bg-peepgray border-none placeholder:text-peepinput mb-[30px]'
                            />
                        </Form.Group>

                        <div className="form-group">
                            {image ? (
                                <>
                                    <div className="image-preview-container ">
                                        <img
                                            alt="Campaign Preview"
                                            className=" w-[317px] h-[190px] md:w-[100%] md:h-[215px] lg:h-[301px] "
                                            src={URL.createObjectURL(image)}
                                            style={{ objectFit: "cover" }}
                                        />

                                    </div>
                                    <div className=" flex justify-between mt-[18px] mb-[13px] px-[14px] py-[7px] items-center rounded-[5px] border border-peepmedgray">
                                        <div className='flex items-center gap-[11px]'>
                                            <img src={upload} alt='' />
                                            <div>
                                                <p className="text-base font-bold ">{fileName} </p>
                                                <p className="text-base font-bold text-peepinput ">{fileSize}KB </p>
                                            </div>

                                        </div>

                                        <div
                                            className="relative bg-peepgray rounded-full w-[30px] h-[30px] flex items-center justify-center cursor-pointer"
                                            onClick={handleRemoveImage} // Attach the onClick directly to the container
                                        >
                                            <img
                                                src={deleteIcon}
                                                alt="Delete"
                                                className="" // Adjust size if necessary
                                            />
                                        </div>



                                    </div>
                                </>
                            ) : (
                                <div className="w-full">
                                    <label className="font-bold text-base md:text-sm md:mb-[7px] mb-[10px] block">
                                        Choose file
                                    </label>
                                    <div className="border-[1px] border-dashed border-peepmedgray rounded-[5px] md:rounded-[10px] w-full flex flex-col items-center justify-center h-[200px] md:h-[215px] lg:h-[301px] xl:h-[248px] text-center relative mb-[21px]">
                                        <input
                                            ref={fileInputRef} // Attach ref here
                                            className="absolute inset-0 opacity-0 cursor-pointer"
                                            type="file"
                                            name="image"
                                            accept="image/*"
                                            onChange={handleFileChange} // Use the updated handler
                                            required
                                        />
                                        <p className="text-sm font-normal">
                                            Drop files to upload or <br />
                                            <span className="text-lg text-peepgreen font-bold">
                                                upload from your computer
                                            </span>
                                        </p>
                                    </div>
                                    <p className="text-center mt-2 text-sm font-bold">{fileName}</p> {/* Display custom message */}
                                </div>
                            )}
                            <div className="flex flex-col text-sm font-bold gap-[15px] md:flex-row xl:gap-[19px]">
                                <button
                                    onClick={() => console.log("Review Campaign")}
                                    className="w-full md:px-[11px] bg-peepgreen text-white h-[40px] md:h-[45px] rounded-[5px] md:rounded-[10px]"
                                >
                                    Review Campaign
                                </button>
                                <button
                                    onClick={() => navigate('/')}
                                    className="w-full md:px-[11px] border border-peepmedgray h-[40px] md:h-[45px] rounded-[5px] md:rounded-[10px]"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>

                </div>
            </Form >

            <Modal show={showReview} onHide={handleEdit}>
                <Modal.Header closeButton>
                    <Modal.Title>Review campaign. This is how your campaign will look.</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {image && (
                        <div className="image-preview-container">
                            <img
                                alt="Campaign Preview"
                                className="image-preview"
                                src={URL.createObjectURL(image)}
                            />
                        </div>
                    )}
                    <strong>{campaign_name}</strong>
                    <h5>GHS0 raised of GHS{funding_goal} goal</h5>
                    <h5>{campaign_intro}</h5>
                    <p>{campaign_description}</p>
                    <h5>GHS{funding_goal}</h5>

                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleEdit}>
                        Edit
                    </Button>
                    <Button variant="success" onClick={onSubmit}>
                        Submit
                    </Button>
                </Modal.Footer>
            </Modal>

            <ConfirmationModal
                show={showConfirmation}
                handleClose={handleCloseConfirmation}
                message="Your campaign has been created and is under review. You will be notified once it's approved."
            />


        </div >
    );
};

export default CampaignCreatePage;
