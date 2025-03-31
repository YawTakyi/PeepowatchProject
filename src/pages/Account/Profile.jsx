import React, { useState } from "react";
import AccountPage from "./PersonalInormation";
import AccountUpdatePage from "./AccountUpdatePage";


const ProfileTabs = ({ campaigns, patronCampaign, team_member_campaigns, team_member_patron_campaigns }) => {
    const [activeTopTab, setActiveTopTab] = useState("Campaigns");
    const [activeSubTab, setActiveSubTab] = useState("campaigns");
    const [activeSubTab2, setActiveSubTab2] = useState("campaignsmembership");
    const [activeSubTab3, setActiveSubTab3] = useState("personalinfo");


    const topTabs = ["Campaigns", "Membership", "Account settings"];
    const subTabs = [
        { id: "campaigns", title: "Campaigns", count: campaigns?.length || 0 },
        { id: "patroncampaign", title: "Patron Campaigns ", count: patronCampaign?.length || 0 },
    ];

    const subTabs2 = [
        { id: "campaignsmembership", title: "Campaign Membership", count: team_member_campaigns?.length || 0 },
        { id: "patroncampaignsmembership", title: "Patron Campaign Membership", count: team_member_patron_campaigns?.length || 0 },

    ];

    const subTabs3 = [
        { id: "personalinfo", title: "Personal Information" },
        { id: "updateinfo", title: "Update Information" },

    ];

    const getDisplayStatus = (status) => {
        switch (status) {
            case 'approved':
                return <div className="text-base font-bold border-[1px] rounded-[5px] border-[#4FBF26] bg-[#D6FBC9] text-[#4FBF26] px-[11px] py-[4px]">
                    Live
                </div>;
            case 'in_review':
                return <div className="text-base font-bold border-[1px] rounded-[5px] border-[#AAAAAA] bg-[#E5E5E580] text-[#AAAAAA] px-[11px]  py-[4px]">
                    In Review
                </div>;
            case 'rejected':
                return <div className="text-base font-bold border-[1px] rounded-[5px] border-[#EB0728] bg-[#FFDFDE] text-[#EB0728] px-[11px]  py-[4px]">
                    Rejected
                </div>;
            default:
                return status; // Display the original status for other cases
        }
    };



    // const campaigns = [
    //     {
    //         id: 1,
    //         image: "https://via.placeholder.com/300",
    //         title: "In memory of late Mrs. Adwoa",
    //         date: "22/09/24",
    //         membersCount: 45,
    //         members: [
    //             profile1,
    //             profile1,

    //         ],
    //     },
    //     {
    //         id: 2,
    //         image: "https://via.placeholder.com/300",
    //         title: "In memory of late Mrs. Adwoa",
    //         date: "22/09/24",
    //         membersCount: 45,
    //         members: [
    //             profile1,
    //             profile1,

    //         ],
    //     },
    // ];

    return (
        <div className="min-h-screen flex flex-col lg:flex-row lg:overflow-x-hidden lg:gap-[32px] ">
            {/* <div className="w-full max-w-4xl mx-auto pt-[106px] px-[29px] md:px-[44px] lg:px-[67px]  xl:px-[102px] lg:pt-[114px]  xl:pt-[124px]"> */}
            {/* Top Tab Navigation */}
            <div className="  justify-between md:justify-normal lg:flex-col  lg:h-screen lg:w-[206px] xl:w-[278px] lg:mt-[28px]  lg:border lg:border-peepmedgray flex  md:gap-[46px] lg:gap-[20px] lg:py-[26px] items-center text-center text-base lg:text-lg  lg:px-[16px] lg:text-center font-bold rounded-[10px] shrink-0">
                {topTabs.map((tab, index) => (
                    <button
                        key={index}
                        onClick={() => setActiveTopTab(tab)}
                        className={`py-2 font-bold  whitespace-nowrap  ${activeTopTab === tab
                            ? "text-[#FFFFFF] bg-[#33BBC5] px-[10px] md:px-[27px]  rounded-md h-[40px]"
                            : ""
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div className="w-full ">

                {/* Conditional Rendering for Top Tabs */}
                {activeTopTab === "Campaigns" && (
                    <>
                        {/* campaign Sub-Tabs */}
                        <div className="h-min-screen flex justify-between md:justify-normal  md:gap-[46px]  text-base rounded-[10px] py-[6px] px-[7px] mt-[28px] border border-peepmedgray">

                            {subTabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveSubTab(tab.id)}
                                    className={`flex items-center gap-[7px] py-[7px] pl-[7px] font-normal rounded-[5px] ${activeSubTab === tab.id
                                        ? "text-peepgreen bg-peepgray  px-[15px] md:px-[40px] "
                                        : ""
                                        }`}
                                >
                                    {tab.title}{" "}
                                    <span className={`text-xs px-1.5 py-1.5 font-bold rounded-full ${activeSubTab === tab.id
                                        ? "text-white bg-peepgreen "
                                        : "bg-peepgray"
                                        }`}>
                                        {tab.count.toString().padStart(2, "0")}
                                    </span>
                                </button>
                            ))}

                        </div>

                        {/* Tab Content */}
                        {activeSubTab === "campaigns" && (
                            <div className="mt-[28px] md:mt-[58px] flex items-center flex-col md:flex-row gap-[30px]  overflow-x-scroll no-scrollbar ">
                                {campaigns?.length ? (


                                    campaigns?.map((campaign) => (
                                        <div
                                            key={campaign.id}
                                            className="bg-white  w-[317px] shadow-input  h-[380px]  shrink-0 rounded-[10px]  "
                                        >
                                            {/* Campaign Image */}
                                            <img
                                                src={campaign.image}
                                                alt={campaign.campaign_name}
                                                className="w-full h-[182px] rounded-t-[10px]  object-cover"
                                            />

                                            {/* Campaign Info */}
                                            <div className="px-[19px] pt-[12px]  pb-[24px]">
                                                <div className="flex  items-center justify-between pb-[8px]">
                                                    <div>
                                                        {getDisplayStatus(campaign.status)}
                                                    </div>
                                                    {/* Members */}
                                                    <div className="relative flex items-center justify-center text-base text-white font-bold bg-peepgreen w-[30px] h-[30px] rounded-full">
                                                        {campaign.team_members.length}
                                                    </div>
                                                </div>

                                                <div className="flex  items-center justify-between ">
                                                    <div className="">
                                                        <h3 className="text-sm font-bold">{campaign.campaign_name}</h3>
                                                        <p className="text-base text-peepinput">{new Date(campaign.created_at).toLocaleDateString("en-US", {
                                                            day: "2-digit",
                                                            month: "short",
                                                            year: "numeric",
                                                        })}</p>
                                                    </div>

                                                </div>
                                                <button className="mt-[15px] w-full h-[38px] text-sm text-white bg-[#33BBC5] font-bold rounded-md">
                                                    View Members
                                                </button>
                                            </div>

                                        </div>
                                    ))

                                ) : (
                                    <p>No campaigns to display</p>

                                )}
                            </div>

                        )}

                        {/* Tab Content */}
                        {activeSubTab === "patroncampaign" && (
                            <div className="mt-[28px] md:mt-[58px] flex items-center flex-col md:flex-row gap-[30px]  overflow-x-scroll no-scrollbar">
                                {patronCampaign?.length ? (
                                    patronCampaign?.map((patronCampaign) => (
                                        <div
                                            key={patronCampaign.id}
                                            className="bg-white shadow-input rounded-[10px]  mb-[30px] w-[317px]  h-[380px] shrink-0 "
                                        >
                                            {/* Campaign Image */}
                                            <img
                                                src={patronCampaign.image}
                                                alt={patronCampaign.name_of_cause}
                                                className="w-full h-[182px] shadow-input rounded-t-[10px] object-cover"
                                            />

                                            {/* Campaign Info */}

                                            <div className="px-[19px] pt-[12px]  pb-[24px]">
                                                <div className="flex items-center gap-[7px] py-[7px] font-bold rounded-[5px]">
                                                    <div>
                                                        {getDisplayStatus(patronCampaign.status)}
                                                    </div>
                                                    {/* Members */}
                                                    <div className="relative flex items-center justify-center text-base text-white font-bold bg-peepgreen w-[30px] h-[30px] rounded-full">
                                                        {patronCampaign.team_members.length}
                                                    </div>
                                                </div>

                                                <div className="flex  items-center justify-between ">
                                                    <div className="">
                                                        <h3 className="text-sm font-bold">{patronCampaign.name_of_cause}</h3>
                                                        <p className="text-base text-peepinput">{new Date(patronCampaign.created_at).toLocaleDateString("en-US", {
                                                            day: "2-digit",
                                                            month: "short",
                                                            year: "numeric",
                                                        })}</p>
                                                    </div>

                                                </div>
                                                <button className="mt-[15px] w-full h-[38px] text-sm text-white bg-[#33BBC5] font-bold rounded-md">
                                                    View all Members
                                                </button>
                                            </div>
                                        </div>
                                    ))

                                ) : (
                                    <p>No campaigns to display</p>
                                )}
                            </div>

                        )}


                    </>
                )}

                {/* team_member_campaigns */}


                {activeTopTab === "Membership" && (
                    <>
                        {/* campaign Sub-Tabs */}

                        <div className="h-min-screen flex gap-[11px] md:gap-[46px]  text-base rounded-[10px] py-[6px] px-[7px] mt-[28px] border border-peepmedgray">
                            {subTabs2.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveSubTab2(tab.id)}
                                    className={`flex items-center text-start gap-[7px] py-[7px] pl-[7px] font-normal rounded-[5px] ${activeSubTab2 === tab.id
                                        ? "text-peepgreen bg-peepgray  px-[15px] "
                                        : ""
                                        }`}
                                >
                                    {tab.title}{" "}
                                    <span className={` text-xs px-1.5 py-1.5 font-bold  rounded-full ${activeSubTab2 === tab.id
                                        ? "text-white bg-peepgreen "
                                        : " bg-peepgray"
                                        }`}>
                                        {tab.count.toString().padStart(2, "0")}
                                    </span>
                                </button>
                            ))}
                        </div>

                        {/* Tab Content */}
                        {activeSubTab2 === "campaignsmembership" && (
                            <div className="mt-[28px] md:mt-[58px] flex items-center flex-col md:flex-row gap-[30px]  overflow-x-scroll no-scrollbar">

                                {team_member_campaigns?.length ? (


                                    team_member_campaigns?.map(member => (
                                        member.campaign ? (
                                            <div
                                                key={member.campaign.id}
                                                className="bg-white shadow-input rounded-[10px] mb-[30px] w-[317px]  h-[380px]"
                                            >
                                                {/* Campaign Image */}
                                                <img
                                                    src={`http://127.0.0.1:8000/${member.campaign.image}`}
                                                    alt={member.campaign_name}
                                                    className="w-full h-[182px] shadow-input object-cover"
                                                />

                                                {/* Campaign Info */}
                                                <div className="px-[10px] py-[14px]">

                                                    <div className="flex items-center gap-[7px] py-[7px] font-bold rounded-[5px] justify-between">
                                                        <div>
                                                            {getDisplayStatus(member.campaign.status)}
                                                        </div>
                                                        {/* Members */}
                                                        <div className="relative flex items-center justify-center text-base text-white font-bold bg-peepgreen w-[30px] h-[30px] rounded-full">
                                                            {member.campaign.team_members?.length}
                                                        </div>
                                                    </div>


                                                    <div className="flex  items-center justify-between ">

                                                        <div className="">
                                                            <h3 className="text-sm font-bold">{member.campaign.campaign_intro}</h3>
                                                            <p className="text-base text-peepinput"> {member.role}</p>
                                                        </div>

                                                    </div>
                                                    {/* {member.is_withdrawal && <button onClick={() => handleWithdraw(member.campaign)}>Withdraw Donations</button>} */}

                                                    <button className="mt-[12px] w-full h-[38px] text-sm text-white bg-[#33BBC5] font-bold rounded-md">
                                                        View all Members
                                                    </button>
                                                </div>
                                            </div>) : <p>There is nothing to show.</p>
                                    ))

                                ) : (
                                    <p>No campaigns to display</p>
                                )}
                            </div>

                        )}

                        {/* Tab Content */}
                        {activeSubTab === "patroncampaignsmembership" && (
                            <div className="mt-[28px] md:mt-[58px] flex items-center flex-col md:flex-row gap-[30px]  overflow-x-scroll no-scrollbar">

                                {patronCampaign?.length ? (
                                    patronCampaign?.map((patronCampaign) => (
                                        <div
                                            key={patronCampaign.id}
                                            className="bg-white shadow-input rounded-[10px] mb-[30px] w-[317px]  h-[380px]"
                                        >
                                            {/* Campaign Image */}
                                            <img
                                                src={patronCampaign.image}
                                                alt={patronCampaign.name_of_cause}
                                                className="w-full h-[182px] object-cover"
                                            />

                                            {/* Campaign Info */}
                                            <div className="px-[10px] py-[14px]">
                                                <div className="flex  items-center justify-between ">
                                                    <div className="w-[173px]">
                                                        <h3 className="text-sm font-bold">{patronCampaign.name_of_cause}</h3>
                                                        <p className="text-base text-peepinput">{new Date(patronCampaign.created_at).toLocaleDateString("en-US", {
                                                            day: "2-digit",
                                                            month: "short",
                                                            year: "numeric",
                                                        })}</p>
                                                    </div>
                                                    <div className="flex flex-col items-center ">
                                                        {/* Members */}
                                                        <div className="relative flex items-center justify-center text-sm text-white font-bold bg-peepgreen w-[40px] h-[40px] rounded-full">
                                                            {patronCampaign.team_members.length}
                                                        </div>
                                                        <p className="text-peepinput text-base">
                                                            {patronCampaign.team_members.length === 1 ? "Member" : "Members"}
                                                        </p>



                                                    </div>
                                                </div>
                                                <button className="mt-[12px] w-full h-[38px] text-sm text-white bg-[#33BBC5] font-bold rounded-md">
                                                    Edit
                                                </button>
                                            </div>
                                        </div>
                                    ))

                                ) : (
                                    <p>No campaigns to display</p>
                                )}
                            </div>

                        )}


                    </>
                )}

                {activeTopTab === "Account settings" && (
                    <>
                        {/* campaign Sub-Tabs */}
                        <div className="h-min-screen flex gap-[12px] md:gap-[67px] justify-between md:justify-normal text-base rounded-[10px] py-[7px] px-[7px] mt-[28px] border border-peepmedgray">
                            {subTabs3.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveSubTab3(tab.id)}
                                    className={`flex items-center gap-[7px] py-[14px] px-[5px] font-normal rounded-[5px] whitespace-nowrap ${activeSubTab3 === tab.id
                                        ? "text-peepgreen bg-peepgray   "
                                        : ""
                                        }`}
                                >
                                    {tab.title}

                                </button>
                            ))}
                        </div>

                        {/* Tab Content */}
                        {activeSubTab3 === "personalinfo" && (
                            <div className="mt-6">
                                <AccountPage />

                            </div>

                        )}

                        {/* Tab Content */}
                        {activeSubTab3 === "updateinfo" && (
                            <div className="mt-6">
                                <AccountUpdatePage />

                            </div>

                        )}


                    </>
                )}

            </div>
            {/* </div> */}
        </div>
    );
};

export default ProfileTabs;
