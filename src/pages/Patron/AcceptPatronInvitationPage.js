import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { Form, Button, Row, Col } from 'react-bootstrap';
import { acceptInvitation, checkInvitationToken } from '../../actions/userActions';
import Message from '../../components/Message';
import InvitationRegisterVerificationModal from '../Account/InvitationRegisterVerificationModal';
import 'bootstrap/dist/css/bootstrap.min.css';

function AcceptPatronInvitationPage() {
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(true); // Add loading state

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const location = useLocation();

    const checkTokenReducer = useSelector((state) => state.checkInvitationTokenReducer);
    const { error: tokenError, accptedinvitation: invitation, expiredused: tokenExpiredUsed } = checkTokenReducer;

    // Parse URL parameters to extract token and data
    const params = new URLSearchParams(location.search);
    const token = params.get('token');
    const encodedData = params.get('data');
    let decodedData = {};
    const decodedString = atob(encodedData);   
    let correctedJsonString = decodedString.replace(/'/g, '"');
    correctedJsonString = correctedJsonString.replace(/True/g, 'true');
    decodedData = JSON.parse(correctedJsonString);
    useEffect(() => {
        if (token) {
            dispatch(checkInvitationToken(token)).finally(() => setLoading(false)); // Set loading to false after checking the token
        } else {
            setLoading(false); // Set loading to false if no token is present
        }
    }, [dispatch, token]);
console.log("Patron", decodedData)
    const submitHandler = (e) => {
        e.preventDefault();

        const data = {
            email: decodedData.email, 
            campaign: decodedData.patron_campaign_id,
            campaign_creator: decodedData.campaign_creator, 
            campaignCreatorEmail: decodedData.patronCampaignCreatorEmail, 
            is_withdrawal: decodedData.is_withdrawal, 
            role: decodedData.role, 
            campaign_name: decodedData.campaign_name,
            team_member_name: decodedData.team_member_name,
            campaign_creator_name: decodedData.campaign_creator_name,
            is_team_member:decodedData.is_team_member, 
            campaignType: "patron_campaign",
            token
          };

        if (token) {
            dispatch(acceptInvitation(data));
            if(invitation){
                alert("Invitation accepted successfully");
                navigate("/");
            }
        }
    };

    if (loading) {
        return null; // Render nothing while loading
    }

    if (tokenExpiredUsed) {
        return (
            <div className="container-fluid">
                <Row className="justify-content-center">
                    <Col xs={12} md={6}>
                        <h1 className="signup-heading">This invite link is no longer active.</h1>
                        <p>Please check with the person who shared it with you to see if there's a new link available.</p>
                    </Col>
                </Row>
            </div>
        );
    }

    return (
        <div className="container-fluid">
            <Row className="justify-content-center">
                <Col xs={12} md={6}>
                    <h1 className="signup-heading">Accept Invitation</h1>
                    {message && <Message variant="danger">{message}</Message>}
                    <Form className="form-container" onSubmit={submitHandler}>
                        <Button className="btn-signup" type="submit">Accept Invitation</Button>
                    </Form>
                    <InvitationRegisterVerificationModal 
                        email={decodedData.email}
                    />
                </Col>
            </Row>
        </div>
    );
}

export default AcceptPatronInvitationPage;
