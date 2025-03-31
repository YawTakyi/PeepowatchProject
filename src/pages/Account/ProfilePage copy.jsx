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

    const [activeTopTab, setActiveTopTab] = useState("Campaigns");
    const [activeSubTab, setActiveSubTab] = useState("campaignMembership");

    const topTabs = ["Campaigns", "Membership", "Account settings"];
    const subTabs = [
        { id: "campaign", title: "Campaigns", count: 2 },
        { id: "patronCampaign", title: "Patron Campaigns ", count: 5 },
    ];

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
    console.log("profile", profile)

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
    console.log(profile?.created_campaigns)
    return (
        <div className="h-min-screen campaigns-list-container  ">
            <div className='  pt-[106px] px-[29px] md:px-[44px] lg:px-[67px]  xl:px-[102px] lg:pt-[114px]  xl:pt-[124px]'>
                {/* <h2>User Profile</h2> */}
                {loading ? <p>Loading...</p> : (
                    <>
                        {/* Top Tab Navigation */}
                        <div className="flex justify-between items-center text-center text-base gap-[8px] fot-bold">
                            {topTabs.map((tab, index) => (
                                <button
                                    key={index}
                                    onClick={() => setActiveTopTab(tab)}
                                    className={`py-2  ${activeTopTab === tab
                                        ? "text-[#FFFFFF] bg-[#33BBC5] px-[10px] font-bold rounded-md"
                                        : "text-gray-500"
                                        }`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>

                        <div className="">

                            {/* Conditional Rendering for Top Tabs */}
                            {activeTopTab === "Campaigns" && (
                                <>
                                    {/* Membership Sub-Tabs */}
                                    <div className="h-min-screen flex justify-between  text-base rounded-[10px] p-[6px] mt-[32px] border border-peepmedgray">
                                        {subTabs.map((tab) => (
                                            <button
                                                key={tab.id}
                                                onClick={() => setActiveSubTab(tab.id)}
                                                className={`flex items-center gap-[5px] py-2 font-bold rounded-[5px] ${activeSubTab === tab.id
                                                    ? "text-peepgreen bg-peepgray  px-[15px] "
                                                    : ""
                                                    }`}
                                            >
                                                {tab.title}{" "}
                                                <span className={` text-xs px-1.5 py-1.5 rounded-full ${activeSubTab === tab.id
                                                    ? "text-white bg-peepgreen "
                                                    : " bg-peepgray"
                                                    }`}>
                                                    {tab.count.toString().padStart(2, "0")}
                                                </span>
                                            </button>
                                        ))}
                                    </div>

                                    {/* Tab Content */}
                                    <div className="mt-6">
                                        {/* {campaigns.map((campaign) => (
                                    <div
                                        key={campaign.id}
                                        className="bg-white shadow-input rounded-[10px] overflow-hidden mb-[30px]"
                                    >
                                        
                                        <img
                                            src={campaign.image}
                                            alt={campaign.title}
                                            className="w-full h-40 object-cover"
                                        />

                                        
                                        <div className="px-[10px] py-[14px]">
                                            <div className="flex  items-center justify-between ">
                                                <div className="w-[173px]">
                                                    <h3 className="text-sm font-bold">{campaign.title}</h3>
                                                    <p className="text-base text-peepinput">{campaign.date}</p>
                                                </div>
                                                <div className=" mt-4">
                                                    
                                                    <div className="flex -space-x-2 self-start">
                                                        {campaign.members.map((member, index) => (
                                                            <img
                                                                key={index}
                                                                src={member}
                                                                alt="member"
                                                                className=" rounded-full w-[40px] h-full border-2 border-white"
                                                            />
                                                        ))}
                                                        <div className="relative flex items-center justify-center text-sm text-white font-bold bg-peepgreen w-[40px] h-[40px] rounded-full">
                                                            +{campaign.membersCount}
                                                        </div>
                                                    </div>
                                                    

                                                </div>
                                            </div>
                                            <button className="mt-[12px] w-full h-[38px] text-sm text-white bg-[#33BBC5] font-bold rounded-md">
                                                Edit
                                            </button>
                                        </div>
                                    </div>
                                ))} */}
                                        {profile?.created_campaigns?.length ? (
                                            profile.created_campaigns.map(campaign => (
                                                <div key={campaign.id} className="bg-white shadow-input rounded-[10px] overflow-hidden mb-[30px]">
                                                    {/* <h6>{getDisplayStatus(campaign.status)}</h6>
                                                            <h4>{campaign.campaign_name}</h4>
                                                            <h4>{campaign.campaign_intro}</h4>
                                                            <p>{campaign.campaign_description}</p>
                                                            <h3>Total Donations: {campaign.total_donations}</h3> */}
                                                                {/* <Card.Img variant="top" src={`${campaign.image}`} height="150" style={{ width: "20%" }} /> */}
                                                    <img
                                                        src={campaign.image}
                                                        alt={campaign.title}
                                                        className="w-full h-40 object-cover"
                                                    />
                                                    <div className="px-[10px] py-[14px]">
                                                        <div className="flex  items-center justify-between ">
                                                            <div className="w-[173px]">
                                                                <h3 className="text-sm font-bold">{campaign.campaign_name}</h3>
                                                                <p className="text-base text-peepinput">{campaign.created}</p>
                                                            </div>
                                                            <div className=" mt-4">

                                                                <div className="flex -space-x-2 self-start">
                                                                    {/* {campaign.members.map((member, index) => (
                                                            <img
                                                                key={index}
                                                                src={member}
                                                                alt="member"
                                                                className=" rounded-full w-[40px] h-full border-2 border-white"
                                                            />
                                                        ))} */}
                                                                    <div className="relative flex items-center justify-center text-sm text-white font-bold bg-peepgreen w-[40px] h-[40px] rounded-full">
                                                                        +{profile?.created_campaigns.length}
                                                                    </div>
                                                                </div>


                                                            </div>
                                                        </div>
                                                        <button className="mt-[12px] w-full h-[38px] text-sm text-white bg-[#33BBC5] font-bold rounded-md">
                                                            Edit
                                                        </button>
                                                    </div>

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
                                                </div>
                                            ))
                                        ) : (
                                            <p>There is nothing to show.</p>
                                        )}
                                    </div>
                                </>
                            )}

                            {activeTopTab === "Membership" && (
                                <div className=" h-min-screen mt-6 text-center">
                                    <p className="text-gray-600">Campaign-related content goes here.</p>
                                </div>
                            )}

                            {activeTopTab === "Account settings" && (
                                <div className="h-min-screen mt-6 text-center">
                                    <p className="text-gray-600">Account settings content goes here.</p>
                                </div>
                            )}
                        </div>



                        {/* old */}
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
                                                <Card.Img variant="top" src={`${campaign.image}`} height="150" style={{ width: "20%" }} />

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
                                                <Card.Img variant="top" src={`${patronCampaign.image}`} height="150" style={{ width: "20%" }} />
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
                                                    <Card.Img variant="top" src={`http://127.0.0.1:8000/${member.campaign.image}`} height="150" style={{ width: "20%" }} />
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
                                                    <Card.Img variant="top" src={`http://127.0.0.1:8000/${member.patron_campaign.image}`} height="150" style={{ width: "20%" }} />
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
                )}
            </div>
        </div>
    );
};

export default ProfilePage;
