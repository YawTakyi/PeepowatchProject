import React from 'react';
import { Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

function PatronCampaign({ patroncampaign }) {
    const navigate = useNavigate();

    const handleCardClick = () => {
        navigate(`/patron-campaign/${patroncampaign.slug}`, { state: { id: patroncampaign.id } });
    };

    return (
        <div>
            {/* <Card className="mb-4 rounded" onClick={handleCardClick} style={{ cursor: 'pointer' }}>
                <Card.Body>
                    <Card.Img variant="top" src={`http://127.0.0.1:8000/${patroncampaign.image}`} height="162" />
                    <Card.Title as="div">
                        <strong>{patroncampaign.name_of_cause}</strong>
                    </Card.Title>
                    <Card.Text as="div">
                        <div className="my-3">
                            {`${patroncampaign.entity_name} donated GHS${patroncampaign.funding_amount}`}
                        </div>
                    </Card.Text>

                </Card.Body>
            </Card> */}
            <div
                className="w-[233px] rounded-[10px] overflow-hidden lg:w-[380px]  border-[1px] border-peepmedgray cursor-pointer flex flex-col  transition-transform transform hover:scale-105"
                onClick={handleCardClick}
            >
                <div className="relative  h-[158px]  lg:h-[283px] flex-shrink-0">
                    <img
                        src={`http://127.0.0.1:8000/${patroncampaign.image}`}
                        alt={patroncampaign.name_of_cause}
                        className="object-cover w-full h-full rounded-[10px] shadow-input absolute"
                    />
                </div>
                <div className=" h-[126px] flex  flex-col gap-[8px] lg:gap-[20px] pt-[23px] pb-[14px] px-[18px]  lg:px-[21px] lg:py-[28px] flex-grow justify-between">

                   <div>
                    <h5 className="font-bold text-base lg:text-sm mb-[4px] ">
                        {patroncampaign.name_of_cause}
                    </h5>
                    <div className="text-xs  lg:text-base font-normal ">
                        {`${patroncampaign.entity_name} donated GHS${patroncampaign.funding_amount}`}
                    </div>
                    </div>

                    <div className="text-xs lg:text-base text-peepgreen font-bold  md:text-left">
                        Total withdrawn GHs 3,300
                    </div>
                </div>

            </div>

        </div>
    );
}

export default PatronCampaign;
