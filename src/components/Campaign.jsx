import React from 'react';
import { Card } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import verified from '../images/verified.svg'

function Campaign({ campaign }) {
    const navigate = useNavigate();

    const handleCardClick = () => {
        navigate(`/campaign/${campaign.slug}`, { state: { id: campaign.id } });
    };
    const capitalizeFirstLetter = (str) =>
        str
            .split(' ')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
            .join(' ');

    const capitalize = (str) =>
        str ? str.charAt(0).toUpperCase() + str.slice(1).toLowerCase() : '';

    const progressPercentage = Math.min((campaign.total_donations / campaign.funding_goal) * 100, 100);

    const formatNumber = (number) => {
        return number ? number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") : '0';
    };

    // console.log("campaign", campaign)
    return (
        <div>
            {/* <Card className="mb-4 rounded" onClick={handleCardClick} style={{ cursor: 'pointer' }}>
                <Card.Body>
                    <Card.Img variant="top" src={`http://127.0.0.1:8000/${campaign.image}`} height="162" />
                    <Card.Title as="div">
                        <strong>{campaign.campaign_name}</strong>
                    </Card.Title>
                    <Card.Text as="div">
                        <div className="my-3">
                            {`GHS${campaign.total_donations} raised of GHS${campaign.funding_goal} goal`}
                        </div>
                    </Card.Text> */}
            {/* <Card.Subtitle as="h3">
                        {campaign.campaign_intro}
                    </Card.Subtitle> */}
            {/* <Card.Body as="h3">
                        {campaign.campaign_description}
                    </Card.Body> */}
            {/* <Card.Text as="h3">
                        GHS {campaign.funding_goal}
                    </Card.Text> */}
            {/* </Card.Body>
            </Card> */}
            
                <div
                    className="w-[233px]  rounded-[10px] overflow-hidden lg:w-[380px]  border-[1px] border-peepmedgray cursor-pointer flex flex-col  transition-transform transform hover:scale-105"
                    onClick={handleCardClick}
                >
                    <div className="relative  h-[158px]  lg:h-[283px] flex-shrink-0">
                        <img
                            src={`http://127.0.0.1:8000/${campaign.image}`}
                            alt={campaign.campaign_name}
                            className="object-cover w-full h-full rounded-[10px] shadow-input absolute"
                        />
                    </div>
                    <div className=" h-[150px] flex flex-col gap-[8px] lg:gap-[14px] pt-[23px] pb-[14px] px-[18px] lg:py-[28px] lg:px-[21px] flex-grow">
                        <div>
                            <div className="text-xs bg-peepgray px-[11px] py-[5px] rounded-[8px] inline-flex gap-[5px] items-center whitespace-nowrap lg:text-base ">
                                Created by {capitalizeFirstLetter(campaign.campaign_creator_first_name)}
                                <img src={verified} alt='verified' />
                            </div>

                        </div>
                        <h5 className="font-bold text-base  lg:text-sm ">
                            {capitalize(campaign.campaign_name || campaign.name_of_cause)}
                        </h5>
                        <div className="w-[144px] lg:w-[252px] bg-gray-200 rounded-[80px] h-[4px] lg:h-[5px]">
                            <div className="bg-[#33BBC5] h-[4px] rounded-[80px]"
                                style={{ width: `${progressPercentage}%` }}
                            ></div>
                        </div>
                        <div className="flex flex-col lg:flex-row gap-[13px] text-xs lg:text-base md:space-y-0 md:justify-between items-start font-normal lg:mt-[3px]">
                            <span className="flex ">
                                {`GH₵${formatNumber(campaign.total_donations)} raised of GH₵${formatNumber(campaign.funding_goal)}`}
                            </span>
                            <span className="text-peepinput  md:text-left">
                                20 days left
                            </span>
                        </div>
                    </div>
                </div>
            </div>
       
    );
}

export default Campaign;
