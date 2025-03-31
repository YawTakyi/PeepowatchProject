import React, { useState, useEffect } from 'react'
import { Form, Button, Spinner } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useLocation, useParams } from 'react-router-dom'
import { getPatronCampaignDetails, updatePatronCampaign } from '../../actions/patronAction'
import { checkTokenValidation, logout } from '../../actions/userActions'
import { PATRON_CAMPAIGN_UPDATE_RESET } from '../../constants'
import Message from '../../components/Message'

const PatronCampaignUpdatePage = ({ match }) => {

    const patronCampaignDetailsReducer = useSelector(state => state.patronCampaignDetailsReducer)
    const { loading: loadingPageDetails, patronCampaign } = patronCampaignDetailsReducer

    const location = useLocation();
    const id = location.state?.id;
    const { slug } = useParams();

    const [patronCampaignName, setPatronCampaignName] = useState("")
    const [patronCampaignDescription, setPatronCampaignDescription] = useState("")
    const [patronCampaignIntro, setPatronCampaignIntro] = useState("")
    const [patronfundingAmount, setFundingAmount] = useState("")
    const [image, setImage] = useState("")
    const [newImage, setNewImage] = useState(false)
    const [isFormChanged, setIsFormChanged] = useState(false)

    let navigate = useNavigate()
    const dispatch = useDispatch()

    const userLoginReducer = useSelector(state => state.userLoginReducer)
    const { userInfo } = userLoginReducer

    const updatePatronCampaignReducer = useSelector(state => state.updatePatronCampaignReducer)
    const { success: patronCampaignUpdationSuccess, loading: loadingPatronCampaignUpdations, error: patronCampaignUpdationError , patronCampaign:updatedPatronCampaign} = updatePatronCampaignReducer

    const checkTokenValidationReducer = useSelector(state => state.checkTokenValidationReducer)
    const { error: tokenError } = checkTokenValidationReducer
    
    useEffect(() => {
        dispatch(checkTokenValidation())
        dispatch(getPatronCampaignDetails(id))
    }, [dispatch, userInfo, navigate, match, id])

    useEffect(() => {
        if (patronCampaign) {
            setPatronCampaignName(patronCampaign.name_of_cause)
            setPatronCampaignDescription(patronCampaign.description_of_cause)
            setPatronCampaignIntro(patronCampaign.introduction_of_cause)
            setFundingAmount(patronCampaign.funding_amount)
            setImage(patronCampaign.image)
        }
    }, [patronCampaign])

    useEffect(() => {
        if (
            patronCampaignName !== patronCampaign?.name_of_cause ||
            patronCampaignDescription !== patronCampaign?.description_of_cause ||
            patronCampaignIntro !== patronCampaign?.introduction_of_cause ||
            patronfundingAmount !== patronCampaign?.funding_amount ||
            newImage
        ) {
            setIsFormChanged(true)
        } else {
            setIsFormChanged(false)
        }
    }, [patronCampaignName, patronCampaignDescription, patronCampaignIntro, patronfundingAmount, newImage, patronCampaign])

    const onSubmit = (e) => {
        e.preventDefault()
        const patronCampaignId = patronCampaign.id
        let formData = new FormData()
        formData.append('name_of_cause', patronCampaignName)
        formData.append('description_of_cause', patronCampaignDescription)
        formData.append('introduction_of_cause', patronCampaignIntro)
        formData.append('funding_amount', patronfundingAmount)
        if (newImage) formData.append('image', image)

        dispatch(updatePatronCampaign(patronCampaignId, formData))
    }

    if (patronCampaignUpdationSuccess) {
        // console.log('updated campaign', updatedPatronCampaign)
        alert("Campaign successfully updated.")
        dispatch({
            type: PATRON_CAMPAIGN_UPDATE_RESET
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
        navigate(`/patron-campaign/${patronCampaign.slug}`, { state: { id: patronCampaign.id } });

    };

    return (
        <div>
            <span className="d-flex justify-content-center text-info">
                <em>Edit Campaign</em>
            </span>
            {patronCampaignUpdationError && (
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
            {loadingPatronCampaignUpdations && (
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
                        <img src={`http://127.0.0.1:8000/${patronCampaign.image}`} alt={patronCampaign.name} height="200" />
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
                                    dispatch({ type: PATRON_CAMPAIGN_UPDATE_RESET })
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
                        defaultValue={patronCampaign.name_of_cause}
                        placeholder="Campaign name"
                        onChange={(e) => setPatronCampaignName(e.target.value)}
                    />
                </Form.Group>

                <Form.Group controlId='description_of_cause'>
                    <Form.Label><b>Campaign Description</b></Form.Label>
                    <Form.Control
                        type="text"
                        defaultValue={patronCampaign.description_of_cause}
                        placeholder="Campaign description"
                        onChange={(e) => setPatronCampaignDescription(e.target.value)}
                    />
                </Form.Group>

                <Form.Group controlId='campaign_intro'>
                    <Form.Label><b>Campaign Introduction</b></Form.Label>
                    <Form.Control
                        type="text"
                        defaultValue={patronCampaign.introduction_of_cause}
                        placeholder="Campaign introduction"
                        onChange={(e) => setPatronCampaignIntro(e.target.value)}
                    />
                </Form.Group>

                <Form.Group controlId='funding_amount'>
                    <Form.Label><b>Funding Goal</b></Form.Label>
                    <Form.Control
                        type="number"
                        defaultValue={patronCampaign.funding_amount}
                        placeholder="199.99"
                        onChange={(e) => setFundingAmount(e.target.value)}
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
                    onClick={() => handleCancelEdit(patronCampaign)}
                    variant='primary'
                    className="btn-sm ml-2 button-focus-css mb-4"
                >
                    Cancel
                </Button>
            </Form>
        </div>
    )
}

export default PatronCampaignUpdatePage
