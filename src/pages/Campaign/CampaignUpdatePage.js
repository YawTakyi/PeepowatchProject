import React, { useState, useEffect } from 'react'
import { Form, Button, Spinner } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useLocation, useParams } from 'react-router-dom'
import { getCampaignDetails, updateCampaign } from '../../actions/campaignActions'
import { checkTokenValidation, logout } from '../../actions/userActions'
import { UPDATE_CAMPAIGN_RESET } from '../../constants'

const CampaignUpdatePage = ({ match }) => {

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
    const { success: campaignUpdationSuccess, loading: loadingcampaignUpdations, error: campaignUpdationError , campaign:updatedcampaign} = updateCampaignReducer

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

    const handleCancelEdit = () => {
        navigate(`/campaign/${campaign.slug}`, { state: { id: campaign.id } });

    };

    return (
        <div>
            <span className="d-flex justify-content-center text-info">
                <em>Edit Campaign</em>
            </span>
            {campaignUpdationError && (
                <div>
                    {/* Scroll to top functionality if required */}
                    {/* <Message variant='danger'>{campaignUpdationError.image[0]}</Message> */}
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
            <Form onSubmit={onSubmit}>
                <Form.Group controlId='image'>
                    <Form.Label><b>Campaign Image</b></Form.Label>
                    <p>
                        <img src={`http://127.0.0.1:8000/${campaign.image}`} alt={campaign.name} height="200" />
                    </p>
                    {newImage ? (
                        <div>
                            <Form.Control
                                type="file"
                                onChange={(e) => setImage(e.target.files[0])}
                            />
                            <span
                                onClick={() => {
                                    setNewImage(!newImage)
                                    setImage("")
                                    dispatch({ type: UPDATE_CAMPAIGN_RESET })
                                }}
                                className="btn btn-primary btn-sm mt-2"
                            >
                                Cancel
                            </span>
                        </div>
                    ) : (
                        <p>
                            <span
                                onClick={() => setNewImage(!newImage)}
                                className="btn btn-success btn-sm"
                            >
                                Choose different image
                            </span>
                        </p>
                    )}
                </Form.Group>

                <Form.Group controlId='campaign_name'>
                    <Form.Label><b>Campaign Name</b></Form.Label>
                    <Form.Control
                        autoFocus={true}
                        type="text"
                        defaultValue={campaign.campaign_name}
                        placeholder="Campaign name"
                        onChange={(e) => setCampaignName(e.target.value)}
                    />
                </Form.Group>

                <Form.Group controlId='campaign_description'>
                    <Form.Label><b>Campaign Description</b></Form.Label>
                    <Form.Control
                        type="text"
                        defaultValue={campaign.campaign_description}
                        placeholder="Campaign description"
                        onChange={(e) => setCampaignDescription(e.target.value)}
                    />
                </Form.Group>

                <Form.Group controlId='campaign_intro'>
                    <Form.Label><b>Campaign Introduction</b></Form.Label>
                    <Form.Control
                        type="text"
                        defaultValue={campaign.campaign_intro}
                        placeholder="Campaign introduction"
                        onChange={(e) => setCampaignIntro(e.target.value)}
                    />
                </Form.Group>

                <Form.Group controlId='price'>
                    <Form.Label><b>Funding Goal</b></Form.Label>
                    <Form.Control
                        type="number"
                        defaultValue={campaign.funding_goal}
                        placeholder="199.99"
                        onChange={(e) => setFundingGoal(e.target.value)}
                    />
                </Form.Group>

                <Button
                    type="submit"
                    variant='success'
                    className="btn-sm button-focus-css mb-4"
                    disabled={!isFormChanged}
                >
                    Save Changes
                </Button>
                <Button  
                    onClick={() => handleCancelEdit(campaign)}
                    variant='primary'
                    className="btn-sm ml-2 button-focus-css mb-4"
                >
                    Cancel
                </Button>
            </Form>
        </div>
    )
}

export default CampaignUpdatePage
