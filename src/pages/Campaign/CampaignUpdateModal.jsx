import React, { useState, useEffect, useRef } from 'react'
import { Form, Button, Spinner } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useLocation, useParams } from 'react-router-dom'
import { getCampaignDetails, updateCampaign } from '../../actions/campaignActions'
import { checkTokenValidation, logout } from '../../actions/userActions'
import { UPDATE_CAMPAIGN_RESET } from '../../constants'
import Logo from "../Account/LogIn/assets/logo1.png";


const CampaignUpdateModal = ({ match, show, handleClose, handleCancelEdit}) => {

    const modalRef = useRef(null);


    const campaignDetailsReducer = useSelector(state => state.campaignDetailsReducer)
    const { loading: loadingPageDetails, campaign } = campaignDetailsReducer

    const location = useLocation();
    const id = location.state?.id;
    const { slug } = useParams();

    const [campaignName, setCampaignName] = useState("")
    const [campaignDescription, setCampaignDescription] = useState("")
    const [campaignIntro, setCampaignIntro] = useState("")
    const [fundingGoal, setFundingGoal] = useState("")
    const [image, setImage] = useState("")
    const [newImage, setNewImage] = useState(false)
    const [isFormChanged, setIsFormChanged] = useState(false)

    let navigate = useNavigate()
    const dispatch = useDispatch()

    const userLoginReducer = useSelector(state => state.userLoginReducer)
    const { userInfo } = userLoginReducer

    const updateCampaignReducer = useSelector(state => state.updateCampaignReducer)
    const { success: campaignUpdationSuccess, loading: loadingcampaignUpdations, error: campaignUpdationError, campaign: updatedcampaign } = updateCampaignReducer

    const checkTokenValidationReducer = useSelector(state => state.checkTokenValidationReducer)
    const { error: tokenError } = checkTokenValidationReducer

    useEffect(() => {
        dispatch(checkTokenValidation())
        dispatch(getCampaignDetails(id))
    }, [dispatch, userInfo, navigate, match, id])

    useEffect(() => {
        if (campaign) {
            setCampaignName(campaign.campaign_name)
            setCampaignDescription(campaign.campaign_description)
            setCampaignIntro(campaign.campaign_intro)
            setFundingGoal(campaign.funding_goal)
            setImage(campaign.image)
        }
    }, [campaign])

    useEffect(() => {
        if (
            campaignName !== campaign?.campaign_name ||
            campaignDescription !== campaign?.campaign_description ||
            campaignIntro !== campaign?.campaign_intro ||
            fundingGoal !== campaign?.funding_goal ||
            newImage
        ) {
            setIsFormChanged(true)
        } else {
            setIsFormChanged(false)
        }
    }, [campaignName, campaignDescription, campaignIntro, fundingGoal, newImage, campaign])

    const onSubmit = (e) => {
        e.preventDefault()
        const campaignId = campaign.id
        let formData = new FormData()
        formData.append('campaign_name', campaignName)
        formData.append('campaign_description', campaignDescription)
        formData.append('campaign_intro', campaignIntro)
        formData.append('funding_goal', fundingGoal)
        if (newImage) formData.append('image', image)

        dispatch(updateCampaign(campaignId, formData))
    }

    if (campaignUpdationSuccess) {
        console.log('updated campaign', updatedcampaign)
        alert("Campaign successfully updated.")
        dispatch({
            type: UPDATE_CAMPAIGN_RESET
        })
        //navigate(`/campaign/${updatedcampaign.slug}`)
    }

    if (userInfo && tokenError === "Request failed with status code 401") {
        alert("Session expired, please login again.")
        dispatch(logout())
        navigate("/login")
        window.location.reload()
    }

    // const handleCancelEdit = () => {
    //     navigate(`/campaign/${campaign.slug}`, { state: { id: campaign.id } });

    // };
    // const handleCancelEdit = () => {
    //     setShowModal(false);
    //     navigate(`/campaign/${campaign.slug}`, { state: { id: campaign.id } });
    // };

    return (
        <div className={`fixed  inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 overflow-scroll ${show ? 'block' : 'hidden'}`}>
            <div ref={modalRef} className="  bg-white rounded-lg w-full max-w-[90%] sm:max-w-[386px] lg:max-w-[500px]  h-fit pt-[8px]  pb-[10px]  lg:pb-[33px] px-[31px] lg:px-[45px]   relative">

                {campaignUpdationError && (
                    <div>

                    </div>
                )}
                {loadingPageDetails && (
                    <span style={{ display: "flex" }}>
                        <h5>Getting Campaign Details</h5>
                        <span className="ml-2">
                            <Spinner animation="border" />
                        </span>
                    </span>
                )}
                {loadingcampaignUpdations && (
                    <span style={{ display: "flex" }}>
                        <h5>Updating Campaign</h5>
                        <span className="ml-2">
                            <Spinner animation="border" />
                        </span>
                    </span>
                )}


                {/* new */}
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
                    <img src={Logo} alt="logo" className="align-items-center h-[21px] w-[93px] lg:h-[29px] lg:w-[129px]" />
                </div>

                <h3 className="text-sm lg:text-lg font-bold text-center ">Edit Campaign</h3>

                <Form onSubmit={onSubmit}>
                    <div className='mt-[22px]'>
                        <div className='flex flex-col justify-center gap-[10px] '>

                            <Form.Group controlId="image" className="flex flex-col">
                                <div className="pb-[18px]">
                                    {/* Display the current image */}
                                    <img
                                        src={
                                            newImage && image instanceof File
                                                ? URL.createObjectURL(image) // Show preview only if `image` is a valid File
                                                : `http://127.0.0.1:8000/${campaign.image}`
                                        }
                                        alt={campaign.campaign_name}
                                        className="w-full h-[140px] object-cover rounded-[5px] shadow-input md:shadow-none"
                                    />
                                </div>


                                {newImage ? (
                                    <div className="flex flex-col">
                                        <Form.Control
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) => setImage(e.target.files[0])}
                                            className="mb-2"
                                        />

                                        <button
                                            onClick={() => {
                                                setNewImage(false); // Cancel image selection
                                                setImage(""); // Reset the image file
                                                dispatch({ type: UPDATE_CAMPAIGN_RESET }); // Reset campaign update state
                                            }}
                                            className="mt-2 items-center justify-center h-[30px] lg:h-[40px] px-[9px] font-bold border border-peepgray rounded-md text-sm flex focus:outline-none focus:ring-2"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                ) : (
                                    <div className="flex justify-center">
                                        <button
                                            onClick={() => setNewImage(true)} // Enable image selection
                                            className="items-center h-[30px] lg:h-[40px] px-[9px] text-white font-bold border bg-peepgreen rounded-md text-sm flex focus:outline-none focus:ring-2"
                                        >
                                            Choose a different image
                                        </button>
                                    </div>
                                )}
                            </Form.Group>



                            <Form.Group controlId='campaign_name'>
                                <Form.Control
                                    required
                                    autoFocus={true}
                                    type="text"
                                    defaultValue={campaign.campaign_name}
                                    onChange={(e) => setCampaignName(e.target.value)}
                                    className='text-base font-normal h-[35px] md:h-[45px] rounded-[5px] md:rounded-[10px] border-peepgray border placeholder:text-peepinput'
                                />
                            </Form.Group>

                            <Form.Group controlId='campaign_intro'>
                                <Form.Control
                                    required
                                    autoFocus={true}
                                    type="text"
                                    defaultValue={campaign.campaign_intro}
                                    placeholder="Campaign introduction"
                                    onChange={(e) => setCampaignIntro(e.target.value)}
                                    className='text-base font-normal h-[35px] md:h-[45px] rounded-[5px] md:rounded-[10px]  border-peepgray border placeholder:text-peepinput'
                                />
                            </Form.Group>

                            <Form.Group controlId='campaign_description'>
                                <Form.Control
                                    as='textarea'
                                    type="text"
                                    defaultValue={campaign.campaign_description}
                                    placeholder="Campaign description"
                                    onChange={(e) => setCampaignDescription(e.target.value)}
                                    required
                                    className='text-base h-[120px] h-max-[186px] lg:h-[135px] font-normal border-peepgray border rounded-[5px] md:rounded-[10px]  placeholder:text-peepinput'
                                />
                            </Form.Group>


                        </div>
                        <div className="w-full flex flex-col justify-between mt-[10px]">

                            <Form.Group controlId='funding_goal'>
                                <Form.Control
                                    required
                                    type="number"
                                    defaultValue={campaign.funding_goal}
                                    placeholder="199.99"
                                    onChange={(e) => setFundingGoal(e.target.value)}
                                    className='text-base h-[40px] md:h-[45px] rounded-[5px] md:rounded-[10px] font-normal border-peepgray border placeholder:text-peepinput mb-[25px]'
                                />
                            </Form.Group>


                        </div>

                    </div>


                    <div className=" flex  justify-between sm:px-[20px]">
                        <button
                            type="submit"
                            disabled={!isFormChanged}
                            className={`whitespace-nowrap  justify-center h-[30px] lg:h-[40px] w-[130px] lg:w-[170px] border-none text-sm font-bold rounded-md focus:outline-none focus:ring-2 ${!isFormChanged ? 'bg-[#E5E5E5] text-[#C1C1C1]' : ' bg-peepgreen  text-white'}`}
                        >
                            Save changes

                        </button>
                        <button
                            type="button"
                            onClick={() => handleCancelEdit(campaign)}
                            className=" whitespace-nowrap  justify-center h-[30px] lg:h-[40px]  w-[130px] lg:w-[170px] font-bold border border-peepmedgray rounded-md text-sm   focus:outline-none focus:ring-2 "
                        >
                            Cancel
                        </button>

                    </div>
                </Form>
            </div>
        </div>

    )
}

export default CampaignUpdateModal
