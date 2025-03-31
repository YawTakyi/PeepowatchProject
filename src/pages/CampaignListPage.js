import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getCampaignsList } from '../actions/campaignActions';
import { getPatronCampaignsList } from '../actions/patronAction';
import Message from '../components/Message';
import { Spinner, Row, Col } from 'react-bootstrap';
import Campaign from '../components/Campaign';
import PatronCampaign from '../components/PatronCampaign';
import { CREATE_CAMPAIGN_RESET } from '../constants';
import { useNavigate, useLocation } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import SearchBarForCampaigns from '../components/SearchBarForCampaigns';
import profile1 from '../images/PEEP 1.jpg'
import profile2 from '../images/PEEP 2.jpg'
import profile3 from '../images/PEEP 3.jpg'



function CampaignsListPage() {
    const location = useLocation();
    const searchTerm = new URLSearchParams(location.search).get('searchTerm');

    const dispatch = useDispatch();

    const navigate = useNavigate();

    const campaignsListReducer = useSelector(state => state.campaignsListReducer);
    const { loading, error, campaigns } = campaignsListReducer;

    const patronCampaignsListReducer = useSelector(state => state.patronCampaignsListReducer);
    const { loading: patronLoading, error: patronError, patronCampaigns } = patronCampaignsListReducer;

    useEffect(() => {
        dispatch(getCampaignsList());
        dispatch(getPatronCampaignsList());
        dispatch({
            type: CREATE_CAMPAIGN_RESET
        });
    }, [dispatch]);

    const showNothingMessage = () => {
        return (
            <div>
                {!loading && !patronLoading && <Message variant='info'>Nothing to show</Message>}
            </div>
        );
    };

    const filteredCampaigns = campaigns && campaigns.filter(item => {
        const searchTermLower = searchTerm ? searchTerm.toLowerCase() : '';
        return item && item.campaign_name && item.campaign_name.toLowerCase().includes(searchTermLower);
    });

    const filteredPatronCampaigns = patronCampaigns && patronCampaigns.filter(item => {
        const searchTermLower = searchTerm ? searchTerm.toLowerCase() : '';
        return item && item.name_of_cause && item.name_of_cause.toLowerCase().includes(searchTermLower);
    });

    return (
        <>
            <div className="h-min-screen campaigns-list-container  ">
                <div className='  pt-[106px] px-[29px] md:px-[44px] lg:px-[67px]  xl:px-[102px] lg:pt-[114px]  xl:pt-[124px]'>
                    <div className='mb-[20px]  '>
                        <div className='flex items-center mb-[15px] md:mb-[17px] gap-[5px]'>
                            <div className="flex -space-x-2  text-base lg:text-sm  font-normal  ">
                                <img src={profile1} className="w-[40px]  h-[40px] md:w-[50px]  md:h-[50px] lg:w-[60px]  lg:h-[60px] border-2 border-white rounded-full" alt="Profile" />
                                <img src={profile2} className=" w-[40px]  h-[40px] md:w-[50px]  md:h-[50px] lg:w-[60px]  lg:h-[60px] border-2 border-white rounded-full " alt="Profile" />
                                <img src={profile3} className=" w-[40px]  h-[40px] md:w-[50px]  md:h-[50px] lg:w-[60px]  lg:h-[60px] border-2 border-white rounded-full" alt="Profile" />

                            </div>
                            <p> Join us and change lives</p>
                        </div>


                        <p className='text-xl lg:text-xb xl:text-huge font-bold lg:w-[755px] xl:w-[943px]'>  Raise Funds. Build Trust. Empower Communities
                            <span className='bg-gradient-to-r from-[#BDFFF3] to-peepgreen bg-clip-text text-transparent '> – With 100% Transparency.</span> </p>
                    </div>
                    <button  onClick={() => navigate("/howitworks")} className='text-white bg-peepgreen px-[37px] h-[40px] lg:h-[45px] rounded-[5px] font-bold text-sm'>How it works</button>

                    <div className=' my-[33px] md:w-[445px] lg:w-[672px] lg:mt-[61px] lg:mb-[41px] flex-grow' >
                        <SearchBarForCampaigns />
                        {error && <Message variant='danger'>{error}</Message>}
                        {patronError && <Message variant='danger'>{patronError}</Message>}
                        {(loading || patronLoading) && (
                            <span style={{ display: "flex" }}>
                                <h5>Getting Campaign</h5>
                                <span className="ml-2">
                                    <Spinner animation="border" />
                                </span>
                            </span>
                        )}
                    </div>
                </div>
                <div className=' flex flex-col py-[30px] gap-[50px]'>

                    <div>
                        <h2 className=" text-sm lg:text-lg font-bold px-[29px] md:px-[44px] lg:px-[67px]  xl:px-[102px]">Campaigns</h2>
                        {filteredCampaigns && filteredCampaigns.length > 0 && (
                            <div className=" py-[16px] lg:py-[21px] flex flex-row gap-[23px] lg:gap-y-[35px] lg:gap-x-[28px] overflow-x-auto overflow-y-hidden no-scrollbar">
                                {filteredCampaigns.map((campaign) => (
                                    <div className={` flex-shrink-0 first:pl-[29px] last:pr-[29px] md:first:pl-[44px] md:last:pr-[44px] lg:first:pl-[67px] lg:last:pr-[67px]  xl:first:pl-[102px] xl:last:pr-[102px] `} key={campaign.id}>
                                        <Campaign campaign={campaign} />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>


                    <div>
                        <h2 className=" text-sm lg:text-lg  font-bold px-[29px] md:px-[44px] lg:px-[67px]  xl:px-[102px]">Patron Campaigns</h2>
                        {filteredPatronCampaigns && filteredPatronCampaigns.length > 0 && (
                            <div className="py-[16px] lg:py-[21px] flex flex-row gap-[23px] lg:gap-y-[35px] lg:gap-x-[28px] overflow-x-auto  overflow-y-hidden no-scrollbar">
                                {filteredPatronCampaigns.map((patroncampaign) => (
                                    <div className={` flex-shrink-0 first:pl-[29px] last:pr-[29px] md:first:pl-[44px] md:last:pr-[44px] lg:first:pl-[67px] lg:last:pr-[67px] xl:first:pl-[102px] xl:last:pr-[102px]`} key={patroncampaign.id}>
                                        <PatronCampaign patroncampaign={patroncampaign} />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                    <div>
                        {(!filteredCampaigns || filteredCampaigns.length === 0) &&
                            (!filteredPatronCampaigns || filteredPatronCampaigns.length === 0) &&
                            showNothingMessage()}
                    </div>
                </div>

            </div>

        </>
    );
}

export default CampaignsListPage;
