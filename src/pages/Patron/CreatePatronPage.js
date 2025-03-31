// screens/PatronPage.js

import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Form, Button, Modal } from 'react-bootstrap';
import { createPatronCampaign } from '../../actions/patronAction';
import Message from '../../components/Message';
import Loader from '../../components/Loader';
import Slider from '../../components/Slider';
import deleteIcon from '../../images/delete.svg'
import upload from '../../images/upload.svg'



const PatronPage = () => {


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
                setRows(10);
            }
        };

        updateRows(); // Run on component mount

        window.addEventListener('resize', updateRows); // Listen for resize events
        return () => window.removeEventListener('resize', updateRows); // Cleanup event listener on unmount
    }, []);

    const navigate = useNavigate();


    const [entity, setEntity] = useState(false);
    const [entityName, setEntityName] = useState('');
    const [nameOfCause, setNameOfCause] = useState('');
    const [introductionOfCause, setIntroductionOfCause] = useState('');
    const [descriptionOfCause, setDescriptionOfCause] = useState('');
    const [fundingAmount, setFundingAmount] = useState('');
    const [image, setImage] = useState(null);
    const [fileName, setFileName] = useState(""); // Default message
    const [fileSize, setFileSize] = useState(0); // Default message
    const [showReviewModal, setShowReviewModal] = useState(false);

    const fileInputRef = useRef(null);


    const dispatch = useDispatch();


    const userLoginReducer = useSelector(state => state.userLoginReducer);
    const { userInfo } = userLoginReducer;

    const patronCreate = useSelector(state => state.patronCreateReducer);
    const { loading, error } = patronCreate;
    // console.log('UserInfo', userInfo)
    const submitHandler = (e) => {
        e.preventDefault();
        if (!nameOfCause || !introductionOfCause || !descriptionOfCause || !fundingAmount || !image) {
            alert('Please fill in all required fields');
            return;
        }
        setShowReviewModal(true);
    };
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
    const handleReviewSubmit = () => {
        const formData = new FormData();
        if (entity) {
            formData.append('entity_name', entityName);
        } else {
            const entityName = `${userInfo.first_name} ${userInfo.last_name}`;
            formData.append('entity_name', entityName);
        }
        formData.append('name_of_cause', nameOfCause);
        formData.append('introduction_of_cause', introductionOfCause);
        formData.append('description_of_cause', descriptionOfCause);
        formData.append('funding_amount', fundingAmount);
        formData.append('image', image);
        formData.append('email', userInfo.email);
        formData.append('phone', userInfo.phone);

        dispatch(createPatronCampaign(formData));
    };

    return (
        <div className="h-min-screen pt-[130px] md:pt-[118px] lg:pt-[144px] xl:pt-[173px] px-[29px] md:px-[44px] lg:px-[67px] xl:px-[120px] pb-[242px]">

            <p className='text-ml text-xl font-bold mb-[34px] md:mb-[38px]'>Become a Patron</p>
            {error && <Message variant="danger">{error}</Message>}
            {loading && <Loader />}

            <Form onSubmit={submitHandler}>
                <div className='w-full md:flex gap-[17px] xl:gap-[85px]'>
                    <div className='w-full flex flex-col justify-between md:justify-normal gap-[20px] '>
                        <Form.Group controlId='entity'>
                            <div className="flex items-center space-x-2">
                                <input
                                    type='checkbox'
                                    className={`text-peepgray w-[14px] h-[14px] appearance-none bg-[#D9D9D9] border-none rounded-[3px] checked:bg-peepgreen checked:border-transparent relative flex items-center justify-center checked:before:content-['✓'] checked:before:text-white checked:before:absolute checked:before:left-0 checked:before:top-[-1px] checked:before:text-[10px]`}
                                    label=''
                                    checked={entity}
                                    onChange={(e) => setEntity(e.target.checked)}
                                />
                                <label className="font-bold text-base text-peepgreen">
                                    Setup as an entity <span className="text-peepinput">(NGO, company, etc.)</span>
                                </label>
                            </div>

                        </Form.Group>
                        {entity && (
                            <Form.Group controlId='entityName'>
                                <Form.Label className='font-bold text-base md:text-sm md:mb-[7px] mb-[10px]'>Entity Name</Form.Label>
                                <Form.Control
                                    type='text'
                                    placeholder='Enter entity name'
                                    value={entityName}
                                    onChange={(e) => setEntityName(e.target.value)}
                                    className='text-base font-normal h-[40px] md:h-[45px] bg-peepgray border-none placeholder:text-peepinput'
                                />
                            </Form.Group>
                        )}
                        {/* <Form.Group controlId='campaign_name'>
                        <Form.Label className='font-bold text-base  mb-[10px]'><p >Campaign Name</p></Form.Label>
                        <Form.Control
                            required
                            autoFocus={true}
                            type="text"
                            value={campaign_name}
                            placeholder="campaign name"
                            onChange={(e) => setName(e.target.value)}
                            className='text-base font-normal h-[40px] bg-peepgray border-none placeholder:text-peepinput'
                        />
                       </Form.Group> */}

                        {/* <Form.Group controlId='campaign_intro'>
                        <Form.Label className='font-bold text-base  mb-[10px]'><p >Campaign Introduction</p></Form.Label>
                        <Form.Control
                            required
                            autoFocus={true}
                            type="text"
                            value={campaign_intro}
                            placeholder="campaign introduction"
                            onChange={(e) => setIntro(e.target.value)}
                            className='text-base font-normal h-[40px] border-none bg-peepgray placeholder:text-peepinput'
                        />
                         </Form.Group> */}

                        <Form.Group controlId='nameOfCause'>
                            <Form.Label className='font-bold text-base md:text-sm md:mb-[7px] mb-[10px]' >Name of Cause</Form.Label>
                            <Form.Control
                                type='text'
                                placeholder='Enter name of cause'
                                value={nameOfCause}
                                onChange={(e) => setNameOfCause(e.target.value)}
                                required
                                className='text-base font-normal h-[40px] md:h-[45px] border-none bg-peepgray placeholder:text-peepinput'
                            />
                        </Form.Group>

                        <Form.Group controlId='introductionOfCause'>
                            <Form.Label className='font-bold text-base md:text-sm md:mb-[7px] mb-[10px]' >Introduction of Cause</Form.Label>
                            <Form.Control
                                type='text'
                                placeholder='Enter introduction of cause'
                                value={introductionOfCause}
                                onChange={(e) => setIntroductionOfCause(e.target.value)}
                                required
                                className='text-base font-normal h-[40px] md:h-[45px] border-none bg-peepgray placeholder:text-peepinput'
                            />
                        </Form.Group>

                        {/* <Form.Group controlId='campaign_description'>
                        <Form.Label className='font-bold text-base  mb-[10px]' >Campaign Description</Form.Label>
                        <Form.Control
                            as='textarea'
                            rows={9}
                            placeholder="campaign description"
                            value={campaign_description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                            className='text-base font-normal bg-peepgray border-none placeholder:text-peepinput'
                        />
                      </Form.Group> */}

                        <Form.Group controlId='descriptionOfCause'>
                            <Form.Label className='font-bold text-base md:text-sm md:mb-[7px] mb-[10px]'>Description of Cause</Form.Label>
                            <Form.Control
                                as='textarea'
                                rows={rows}
                                placeholder='Enter description of cause'
                                value={descriptionOfCause}
                                onChange={(e) => setDescriptionOfCause(e.target.value)}
                                required
                                className='text-base font-normal bg-peepgray border-none placeholder:text-peepinput'
                            />
                        </Form.Group>
                    </div>





                    <div className="w-full flex flex-col justify-between mt-[20px] md:mt-0">
                        {/* <Slider/> */}
                        <Form.Group controlId='fundingAmount'>
                            <Form.Label className='font-bold text-base md:text-sm md:mb-[7px] mb-[10px]' >Funding Amount</Form.Label>
                            <Form.Control
                                type='number'
                                placeholder='GHS0.00'
                                value={fundingAmount}
                                onChange={(e) => setFundingAmount(e.target.value)}
                                required
                                className='text-base h-[40px] md:h-[45px] font-normal bg-peepgray border-none placeholder:text-peepinput mb-[30px]'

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
            </Form>
            {/* <h1>Become a Patron</h1>
            {error && <Message variant="danger">{error}</Message>}
            {loading && <Loader />}
            <Form onSubmit={submitHandler}>
                <Form.Group controlId='entity'>
                    <Form.Check
                        type='checkbox'
                        label='Setup as an entity (NGO, company, etc.)'
                        checked={entity}
                        onChange={(e) => setEntity(e.target.checked)}
                    />
                </Form.Group>
                {entity && (
                    <Form.Group controlId='entityName'>
                        <Form.Label>Entity Name</Form.Label>
                        <Form.Control
                            type='text'
                            placeholder='Enter entity name'
                            value={entityName}
                            onChange={(e) => setEntityName(e.target.value)}
                        />
                    </Form.Group>
                )}
                <Form.Group controlId='nameOfCause'>
                    <Form.Label>Name of Cause</Form.Label>
                    <Form.Control
                        type='text'
                        placeholder='Enter name of cause'
                        value={nameOfCause}
                        onChange={(e) => setNameOfCause(e.target.value)}
                        required
                    />
                </Form.Group>
                <Form.Group controlId='introductionOfCause'>
                    <Form.Label>Introduction of Cause</Form.Label>
                    <Form.Control
                        type='text'
                        placeholder='Enter introduction of cause'
                        value={introductionOfCause}
                        onChange={(e) => setIntroductionOfCause(e.target.value)}
                        required
                    />
                </Form.Group>
                <Form.Group controlId='descriptionOfCause'>
                    <Form.Label>Description of Cause</Form.Label>
                    <Form.Control
                        as='textarea'
                        rows={5}
                        placeholder='Enter description of cause'
                        value={descriptionOfCause}
                        onChange={(e) => setDescriptionOfCause(e.target.value)}
                        required
                    />
                </Form.Group>
                <Form.Group controlId='fundingAmount'>
                    <Form.Label>Funding Amount</Form.Label>
                    <Form.Control
                        type='number'
                        placeholder='Enter funding amount'
                        value={fundingAmount}
                        onChange={(e) => setFundingAmount(e.target.value)}
                        required
                    />
                </Form.Group>
                <div className="form-group">
                    {image && (
                        <div className="image-preview-container">
                            <img
                                alt="Campaign Preview"
                                className="image-preview"
                                src={URL.createObjectURL(image)}
                            />
                            <Button
                                variant="danger"
                                className="remove-image-button"
                                onClick={() => setImage(null)}
                            >
                                Remove Image
                            </Button>
                        </div>
                    )}
                    <input
                        className="form-control"
                        type="file"
                        name="image"
                        accept="image/*"
                        onChange={(event) => setImage(event.target.files[0])}
                        required
                    />
                </div>
                <Button type='submit' variant='primary'>
                    Review
                </Button>
            </Form> */}

            <Modal show={showReviewModal} onHide={() => setShowReviewModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Review Your Campaign</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <p><strong>Name of Cause:</strong> {nameOfCause}</p>
                    <p><strong>Introduction of Cause:</strong> {introductionOfCause}</p>
                    <p><strong>Description of Cause:</strong> {descriptionOfCause}</p>
                    <p><strong>Funding Amount:</strong> {fundingAmount}</p>
                    {entity && <p><strong>Entity Name:</strong> {entityName}</p>}
                    {image && (
                        <div className="image-preview-container">
                            <img
                                alt="Campaign Preview"
                                className="image-preview"
                                src={URL.createObjectURL(image)}
                            />
                        </div>
                    )}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowReviewModal(false)}>
                        Edit
                    </Button>
                    <Button variant="primary" onClick={handleReviewSubmit}>
                        Confirm and Submit
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default PatronPage;
