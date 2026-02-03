import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUserDonations } from '../../actions/donateActions';
import { Spinner, Table } from 'react-bootstrap';
import Message from '../../components/Message';

const UserDonations = () => {

    const [activeTopTab, setActiveTopTab] = useState("Your Contributions");
    const topTabs = ["Your Contributions", "Your Withdrawals"];


    const dispatch = useDispatch();

    // Correctly access the userDonations state from the Redux store
    const userDonationsReducer = useSelector(state => state.userDonationsReducer);
    const { loading, error, donations } = userDonationsReducer;

    // const userLoginReducer = useSelector(state => state.userLoginReducer);
    // const { userInfo } = userLoginReducer;
    document.title = "Peepowatch | Your Donations"

    useEffect(() => {
        dispatch(getUserDonations());
    }, [dispatch]);
    console.log("donations", donations)
    return (
        <div className="min-h-screen campaigns-list-container  ">
            <div className='  pt-[106px] px-[29px] md:px-[44px] lg:px-[67px]  xl:px-[102px] lg:pt-[114px]  xl:pt-[124px] pb-[113px]'>

                <p className='text-sm text-peepinput mb-[7px]'>Welcome</p>
                {/* <p className='text-lg font-bold '>Nii Addo Tetteh</p> */}

                <div className="h-min-screen flex gap-[17px] justify-between md:justify-start md:gap-[42px] text-base rounded-[10px] py-[6px] px-[7px] mt-[28px]  md:mt-[15px] lg:mt-[42px] border border-peepmedgray mb-[28px]">
                    {topTabs.map((tab, index) => (
                        <button
                            key={index}
                            onClick={() => setActiveTopTab(tab)}
                            className={`flex items-center gap-[7px] py-[17px]  rounded-[5px] ${activeTopTab === tab
                                ? "text-peepgreen bg-peepgray  px-[15px]"
                                : ""
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
                {activeTopTab === "Your Contributions" && (
                    <>

                        {/* Tab Content */}
                        {loading ? (
                            <Spinner animation="border" />
                        ) : error ? (
                            <Message variant='danger'>{error}</Message>
                        ) : (
                            // <Table >
                            //     <thead className=''>
                            //         <tr className=''>
                            //             <th>Campaign Name</th>
                            //             <th>Day of Donation</th>
                            //             <th>Amount</th>
                            //         </tr>
                            //     </thead>
                            //     <tbody>
                            //         {donations.map(donation => (
                            //             <tr key={donation.id}>
                            //                 <td>{donation.campaign ? (donation.campaign.campaign_name || '') : ''}</td>
                            //                 <td>{new Date(donation.date_created).toLocaleDateString()}</td>
                            //                 <td>{donation.amount}</td>
                            //             </tr>
                            //         ))}
                            //     </tbody>
                            // </Table>

                        
                        <div className="">
                            <div className="overflow-x-auto border rounded-[10px] ">
                                <table className="w-full border-collapse bg-white text-left text-base md:text-sm">
                                    <thead className="bg-peepgray">
                                        <tr>
                                            <th className="pl-[20px] py-[7px] md: md:py-[14px]  w-[69px] pr-[32px] font-bold ">Campaign name</th>
                                            <th className="py-[7px] md:py-[14px] w-[57px] pr-[32px] font-bold ">Day of donation</th>
                                            <th className=" py-[7px] md:py-[14px] w-[52px] font-bold ">Amount</th>
                                        </tr>
                                    </thead>
                                    <tbody >
                                        {donations.map((donation) => (
                                            <tr
                                                key={donation.id} className='border-t '
                                                
                                            >
                                                <td className=" pl-[19px] py-[21px] md:py-[32px] font-bold">{donation.campaign ? (donation.campaign.campaign_name || '') : ''}</td>
                                                <td className=" pl-[12px] py-[21px] md:py-[32px] text-peepinput">{new Date(donation.created_at).toLocaleDateString()}</td>
                                                <td className=" pr-[19px] py-[21px] md:py-[32px] text-peepinput">{donation.currency}{donation.amount}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        )}




                    </>
                )}

            </div>
        </div>
    );
};

export default UserDonations;
