import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Card, Tab, Tabs } from 'react-bootstrap';
import { getUserProfile } from '../../actions/userActions';
import { useNavigate } from 'react-router-dom';
import { deleteCampaign } from '../../actions/campaignActions';
import { DELETE_CAMPAIGN_RESET, REMOVE_TEAM_MEMBER_RESET } from '../../constants';
import EditTeamMemberModal from '../TeamMember/EditTeamMemberModal';
import ConfirmModal from '../ConfirmModal';
import { removeTeamMember } from '../../actions/staffActions';
import Message from '../../components/Message';
import ProfileTabs from './Profile';
import money from '../../images/money 3.png'


const ProfilePage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const userProfileReducer = useSelector(state => state.userProfileReducer);
    const { loading, error, profile } = userProfileReducer;

    const userLoginReducer = useSelector(state => state.userLoginReducer);
    const { userInfo } = userLoginReducer;

    const deleteCampaignReducer = useSelector(state => state.deleteCampaignReducer);
    const { success: campaignDeletionSuccess } = deleteCampaignReducer;

    const teamMemberUpdateReducer = useSelector(state => state.teamMemberUpdateReducer);
    const { success: teamMemberUpdateSuccess } = teamMemberUpdateReducer;

    const teamMemberRemoveReducer = useSelector(state => state.teamMemberRemoveReducer);
    const { success: teamMemberRemoveSuccess } = teamMemberRemoveReducer;

    const withdrawalCreateReducer = useSelector(state => state.withdrawalCreateReducer);
    const { error: withdrawalError, success: withdrawalSuccess } = withdrawalCreateReducer;

    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedTeamMember, setSelectedTeamMember] = useState(null);
    const [selectedCampaignId, setSelectedCampaignId] = useState(null);
    const [selectedCampaignType, setSelectedCampaignType] = useState(null);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [teamMemberToRemove, setTeamMemberToRemove] = useState(null);

    document.title = "Peepowatch | Profile";

    useEffect(() => {
        if (userInfo) {
            dispatch(getUserProfile());
        }

        if (campaignDeletionSuccess || teamMemberUpdateSuccess || teamMemberRemoveSuccess) {
            dispatch(getUserProfile());
        }

        dispatch({ type: DELETE_CAMPAIGN_RESET });
        dispatch({ type: REMOVE_TEAM_MEMBER_RESET });

    }, [dispatch, userInfo, campaignDeletionSuccess, teamMemberUpdateSuccess, teamMemberRemoveSuccess]);

    const handleEdit = (campaign) => {
        navigate(`/campaign-update/${campaign.slug}`, { state: { id: campaign.id } });
    };

    const handlePatronCampaignEdit = (campaign) => {
        navigate(`/patron-campaign-update/${campaign.slug}`, { state: { id: campaign.id } });
    };

    const handleDelete = (campaignId) => {
        if (window.confirm("Are you sure you want to delete this campaign?")) {
            dispatch(deleteCampaign(campaignId));
        }
    };

    const handleWithdraw = (campaign) => {
        navigate(`/withdraw/${campaign.slug}`, { state: { id: campaign.id } });
    };

    const handlePatronCampaignWithdraw = (patronCampaign) => {
        navigate(`/patron-withdraw/${patronCampaign.slug}`, { state: { id: patronCampaign.id } });
    };

    const handleEditTeamMember = (teamMember, campaignId, campaignType) => {
        setSelectedTeamMember(teamMember);
        setSelectedCampaignId(campaignId);
        setSelectedCampaignType(campaignType);
        setShowEditModal(true);
    };

    const handleRemoveTeamMember = (campaignId, teamMemberId, campaignType) => {
        setSelectedCampaignId(campaignId);
        setSelectedCampaignType(campaignType);
        setTeamMemberToRemove(teamMemberId);
        setShowConfirmModal(true);
    };

    const handleConfirmRemoveTeamMember = () => {
        dispatch(removeTeamMember(selectedCampaignType, selectedCampaignId, teamMemberToRemove));
        setShowConfirmModal(false);
    };

    const handleCloseEditModal = () => {
        setShowEditModal(false);
        setSelectedTeamMember(null);
        setSelectedCampaignId(null);
        setSelectedCampaignType(null);
    };

    const handleCloseConfirmModal = () => {
        setShowConfirmModal(false);
        setTeamMemberToRemove(null);
    };

    const getDisplayStatus = (status) => {
        switch (status) {
            case 'approved':
                return 'Live';
            case 'in_review':
                return 'In Review';
            case 'rejected':
                return 'Rejected';
            default:
                return status; // Display the original status for other cases
        }
    };
    console.log("profile", profile)
    // console.log(profile?.team_member_campaigns)


    // console.log(typeof(profile))
    return (
        <div className="min-h-screen campaigns-list-container  ">
            <div className='  pt-[106px] px-[29px] md:px-[44px] lg:px-[67px]  xl:px-[102px] lg:pt-[114px]  xl:pt-[124px] pb-[135px]'>
                <div className=' relative mt-[43px] xl:mt-[67px] mb-[43px] h-[151px] xl:h-[226px] bg-gradient-to-r  from-[#BDFFF3] to-[#33BBC5] '>
                    <img className='absolute  right-[21px] left-[56px] bottom-0' src={money} alt='money' />

                </div>
                <ProfileTabs campaigns={profile?.created_campaigns} patronCampaign={profile?.created_patron_campaigns} team_member_campaigns={profile?.team_member_campaigns} />

                {/* <h2>User Profile</h2>
            {loading ? <p>Loading...</p> : (
                <>
                <ProfileTabs campaigns={profile?.created_campaigns} patronCampaign= {profile.created_patron_campaigns} team_member_campaigns={profile.team_member_campaigns}/>
                    {error && <Message variant="danger">{error}</Message>}
                    {withdrawalError && <Message variant="danger">{withdrawalError}</Message>}

                    <Tabs defaultActiveKey="createdCampaigns" id="profile-tabs">
                        <Tab eventKey="createdCampaigns" title="Campaigns Created">
                            <h3>Campaigns Created</h3>
                            <ul>
                                {profile?.created_campaigns?.length ? (
                                    profile.created_campaigns.map(campaign => (
                                        <li key={campaign.id}>
                                            <h6>{getDisplayStatus(campaign.status)}</h6>
                                            <h4>{campaign.campaign_name}</h4>
                                            <h4>{campaign.campaign_intro}</h4>
                                            <p>{campaign.campaign_description}</p>
                                            <h3>Total Donations: {campaign.total_donations}</h3>
                                            <Card.Img variant="top" src={`${campaign.image}`} height="150" style={{ width: "20%" }}/>
                                           
                                            <Button onClick={() => handleEdit(campaign)}>Edit</Button>
                                            <Button onClick={() => handleDelete(campaign.id)}>Delete</Button>
                                            <Button onClick={() => handleWithdraw(campaign)}>Withdraw Donations</Button>
                                            <h5>Team Members:</h5>
                                            <ul>
                                                {campaign.team_members?.map((member, index) => (
                                                    <li key={index}>
                                                        <p>{member.user.first_name} {member.user.last_name}</p>
                                                        <p>Can Withdraw: {member.is_withdrawal ? 'Yes' : 'No'}</p>
                                                        <p>Role: {member.role} </p>
                                                        <Button onClick={() => handleEditTeamMember(member, campaign.id, 'campaign')}>Edit team member</Button>
                                                        <Button onClick={() => handleRemoveTeamMember(campaign.id, member.user.id, 'campaign')}>Remove team member</Button>
                                                    </li>
                                                ))}
                                            </ul>
                                        </li>
                                    ))
                                ) : (
                                    <p>There is nothing to show.</p>
                                )}
                            </ul>
                        </Tab>
                        <Tab eventKey="createdPatronCampaigns" title="Patron Campaigns Created">
                            <h3>Patron Campaigns Created</h3>
                            <ul>
                                {profile?.created_patron_campaigns?.length ? (
                                    profile.created_patron_campaigns.map(patronCampaign => (
                                        <li key={patronCampaign.id}>
                                            <h4>{patronCampaign.name_of_cause}</h4>
                                            <p>{patronCampaign.introduction_of_cause}</p>
                                            <Card.Img variant="top" src={`${patronCampaign.image}`} height="150" style={{ width: "20%" }}/>
                                            <Button onClick={() => handlePatronCampaignEdit(patronCampaign)}>Edit</Button>
                                            <Button onClick={() => handlePatronCampaignWithdraw(patronCampaign)}>Withdraw Donations</Button>

                                            <h5>Team Members:</h5>
                                            <ul>
                                                {patronCampaign.team_members?.map((member, index) => (
                                                    <li key={index}>
                                                        <p>{member.user.first_name} {member.user.last_name}</p>
                                                        <p>Can Withdraw: {member.is_withdrawal ? 'Yes' : 'No'}</p>
                                                        <p>Role: {member.role} </p>
                                                        <Button onClick={() => handleEditTeamMember(member, patronCampaign.id, 'patron_campaign')}>Edit team member</Button>
                                                        <Button onClick={() => handleRemoveTeamMember(patronCampaign.id, member.user.id, 'patron_campaign')}>Remove team member</Button>
                                                    </li>
                                                ))}
                                            </ul>
                                        </li>
                                    ))
                                ) : (
                                    <p>There is nothing to show.</p>
                                )}
                            </ul>
                        </Tab>
                        <Tab eventKey="teamMemberCampaigns" title="Campaigns as Team Member">
                            <h3>Campaigns as Team Member</h3>
                            <ul>
                                {profile?.team_member_campaigns?.length ? (
                                    profile.team_member_campaigns.map(member => (
                                        member.campaign ? (
                                            <li key={member.campaign.id}>
                                                <h4>{member.campaign.campaign_intro}</h4>
                                                <p>{member.campaign.campaign_description}</p>
                                                <p>Role as a Team Member:{member.role}</p>
                                                <Card.Img variant="top" src={`http://127.0.0.1:8000/${member.campaign.image}`} height="150" style={{ width: "20%" }}/>
                                                {member.is_withdrawal && <Button onClick={() => handleWithdraw(member.campaign)}>Withdraw Donations</Button>}
                                            </li>
                                        ) : <p>There is nothing to show.</p>
                                    ))
                                ) : (
                                    <p>There is nothing to show.</p>
                                )}
                            </ul>
                        </Tab>
                        <Tab eventKey="teamMemberPatronCampaigns" title="Team Member in Patron Campaigns">
                            <h3>Team Member in Patron Campaigns</h3>
                            <ul>
                                {profile?.team_member_patron_campaigns?.length ? (
                                    profile.team_member_patron_campaigns.map(member => (
                                        member.patron_campaign ? (
                                            <li key={member.patron_campaign.id}>
                                                <h4>{member.patron_campaign.name_of_cause}</h4>
                                                <p>{member.patron_campaign.introduction_of_cause}</p>
                                                <p>Role as a Team Member:{member.role}</p>
                                                <Card.Img variant="top" src={`http://127.0.0.1:8000/${member.patron_campaign.image}`} height="150" style={{ width: "20%" }}/>
                                                {member.is_withdrawal && <Button onClick={() => handlePatronCampaignWithdraw(member.patron_campaign)}>Withdraw Donations</Button>}
                                            </li>
                                        ) : <p>There is nothing to show.</p>
                                    ))
                                ) : (
                                    <p>There is nothing to show.</p>
                                )}
                            </ul>
                        </Tab>
                    </Tabs> 

                    {selectedTeamMember && (
                        <EditTeamMemberModal
                            show={showEditModal}
                            handleClose={handleCloseEditModal}
                            teamMember={selectedTeamMember}
                            campaignId={selectedCampaignId}
                            campaignType={selectedCampaignType}
                        />
                    )}

                    {showConfirmModal && (
                        <ConfirmModal
                            show={showConfirmModal}
                            handleClose={handleCloseConfirmModal}
                            handleConfirm={handleConfirmRemoveTeamMember}
                            title="Confirm Remove Team Member"
                            body="Are you sure you want to remove this team member?"
                        />
                    )}
                </>
            )}*/}
            </div>
        </div>
    );
};

export default ProfilePage;
