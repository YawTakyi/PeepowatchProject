import React, { useState, useEffect, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Form, Button, Row, Col } from 'react-bootstrap';
import { createWithdrawal } from '../../actions/withdrawalActions';
import { getCampaignStats } from '../../actions/campaignActions';
import Message from '../../components/Message';
import Loader from '../../components/Loader'; // Ensure this path is correct
import { useLocation } from 'react-router-dom';
import Logo from "../Account/LogIn/assets/logo1.png";
import arrowdown from '../../images/arrowdown.svg'


function WithdrawalPageModal({ show, handleClose }) {

    const modalRef = useRef(null);

    const location = useLocation();
    const campaignId = location.state?.id;

    const [amount, setAmount] = useState('');
    const [withdrawalMethod, setWithdrawalMethod] = useState('');
    const [mobileMoneyProvider, setMobileMoneyProvider] = useState('');
    const [bankName, setBankName] = useState('');
    const [accountNumber, setAccountNumber] = useState('');
    const [purpose, setPurpose] = useState('');
    const [transactionFee, setTransactionFee] = useState(0);

    const dispatch = useDispatch();

    const withdrawalCreate = useSelector((state) => state.withdrawalCreateReducer);
    const { loading: loadingWithdraw, error: errorWithdraw, success: successWithdraw } = withdrawalCreate;

    const campaignStats = useSelector((state) => state.campaignStatsReducer);
    const { loading: loadingStats, error: errorStats, stats } = campaignStats;

    useEffect(() => {
        dispatch(getCampaignStats(campaignId));
    }, [dispatch, campaignId]);

    const handleAmountChange = (e) => {
        const inputAmount = e.target.value;
        setAmount(inputAmount);
        const fee = (inputAmount * 0.05).toFixed(2);
        setTransactionFee(fee);
    };

    const submitHandler = (e) => {
        e.preventDefault();
        const withdrawalData = {
            amount,
            transactionFee,
            withdrawalMethod,
            mobileMoneyProvider,
            bankName,
            accountNumber,
            purpose,
            campaign: campaignId,
            campaignType: 'campaign'
        };
        dispatch(createWithdrawal(withdrawalData));
    };

    return (
        <div className={`fixed  inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 overflow-scroll ${show ? 'block' : 'hidden'}`}>
            <div ref={modalRef} className="  bg-white rounded-lg w-full max-w-[90%] sm:max-w-[317px] lg:max-w-[500px]  h-fit pt-[16px]  pb-[9px]  lg:pb-[33px] px-[31px] lg:px-[45px]   relative">

                <div className="flex justify-end ">

                    <button
                        onClick={handleClose}
                        className="mb-[16px] text-peepinput hover:text-gray-700 bg-peepgray p-2 w-[30px] h-[30px] rounded-full hover:bg-gray-300 focus:outline-none flex items-center justify-center"
                    >
                        <svg className="h-[29px] w-[29px] lg:h-[20px] lg:w-[20px]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>
                    </button>
                </div>
                <div className="flex justify-center mb-[24px] lg:mb-[34px]">
                    <img src={Logo} alt="logo" className="align-items-center h-[25px] w-[113px] lg:h-[29px] lg:w-[129px]" />
                </div>

                <h3 className="text-sm lg:text-lg font-bold text-start mb-[13px] ">Withdraw Funds</h3>

                <div>

                    {loadingStats ? <Loader /> : errorStats ? <Message variant='danger'>{errorStats}</Message> : (
                        <div className='py-[15px]  border !border-[#33BBC5] rounded-[5px] mb-[24px] shadow-input'>
                            <h4 className='flex justify-between text-xs text-peepinput px-[15px] pb-[14px]'>Total Donations <span className='text-base text-peepgreen font-bold'> {stats.total_donations} </span></h4>
                            <div className='border-t border-peepmedgray '></div>
                            <h4 className='flex justify-between text-xs text-peepinput px-[15px] pt-[16px]'>Total Withdrawals <span className='text-base text-black font-bold'>{stats.total_withdrawals} </span></h4>

                            <h4 className='flex justify-between text-xs text-peepinput px-[15px] pt-[8px]'>Remaining Donations <span className='text-base text-black font-bold'>{stats.remaining_donations}</span></h4>
                            {/* <h4 className='flex justify-between text-xs text-peepinput'>Most Recent Donation {stats.most_recent_donation}</h4> */}
                        </div>
                    )}
                    <Form onSubmit={submitHandler} className='space-y-[16px]'>
                        <Form.Group controlId='amount'>
                            <Form.Label className='font-bold text-base'>Amount</Form.Label>
                            <div className="input-group">
                                <div className="input-group-prepend">
                                    <span className="input-group-text bg-[#D9D9D9] text-base font-bold h-[40px] rounded-[5px] md:rounded-[10px] rounded-r-none md:rounded-r-none">GHS</span>
                                </div>
                                <Form.Control
                                    type='number'
                                    placeholder='Enter withdrawal amount'
                                    value={amount}
                                    onChange={handleAmountChange}
                                    className='placeholder:text-peepinput h-[40px] text-base'
                                ></Form.Control>
                            </div>
                        </Form.Group>



                        <Form.Group controlId='withdrawalMethod'>
                            <Form.Label className='font-bold text-base'>Withdrawal Method</Form.Label>
                            <div className='relative'>
                                <Form.Control
                                    as='select'
                                    value={withdrawalMethod}
                                    onChange={(e) => setWithdrawalMethod(e.target.value)}
                                    className=' text-peepinput h-[40px] text-base  pr-[40px]'>
                                    <option value=''>Select withdrawal method </option>
                                    <option value='mobile_money'>Mobile Money</option>
                                    <option value='bank'>Bank</option>
                                </Form.Control>
                                <img src={arrowdown} alt={arrowdown} className="absolute right-[12px] top-[50%] transform -translate-y-1/2 pointer-events-none" />

                            </div>
                        </Form.Group>

                        {withdrawalMethod === 'mobile_money' && (
                            <Form.Group controlId='mobileMoneyProvider'>
                                <Form.Label className='font-bold text-base'>Mobile Money Provider</Form.Label>
                                <Form.Control
                                    as='select'
                                    value={mobileMoneyProvider}
                                    onChange={(e) => setMobileMoneyProvider(e.target.value)}
                                    className='text-peepinput h-[40px] text-base'

                                >
                                    <option value=''>Select withdrawal method</option>
                                    <option value='MTN'>MTN</option>
                                    <option value='AirtelTigo'>AirtelTigo</option>
                                </Form.Control>
                            </Form.Group>
                        )}

                        {withdrawalMethod === 'bank' && (
                            <>
                                <Form.Group controlId='bankName'>
                                    <Form.Label className='font-bold text-base'>Bank Name</Form.Label>
                                    <Form.Control
                                        type='text'
                                        placeholder='Enter bank name'
                                        value={bankName}
                                        onChange={(e) => setBankName(e.target.value)}
                                        className='placeholder:text-peepinput h-[40px] text-base'

                                    ></Form.Control>
                                </Form.Group>
                                <Form.Group controlId='accountNumber'>
                                    <Form.Label className='font-bold text-base'>Account Number</Form.Label>
                                    <Form.Control
                                        type='text'
                                        placeholder='Enter account number'
                                        value={accountNumber}
                                        onChange={(e) => setAccountNumber(e.target.value)}
                                        className='placeholder:text-peepinput h-[40px] text-base'

                                    ></Form.Control>
                                </Form.Group>
                            </>
                        )}

                        <Form.Group controlId='purpose'>
                            <Form.Label className='font-bold text-base'>Purpose</Form.Label>
                            <Form.Control
                                type='text'
                                placeholder='Enter purpose of withdrawal'
                                value={purpose}
                                onChange={(e) => setPurpose(e.target.value)}
                                className='placeholder:text-peepinput h-[40px] text-base'

                            ></Form.Control>
                        </Form.Group>

                        {/* <Form.Group controlId='transactionFee'>
                            <Form.Label className='font-bold text-base' >Transaction Fee (5%)</Form.Label>
                            <Form.Control
                                type='text'
                                value={`$${transactionFee}`}
                                readOnly
                            ></Form.Control>
                        </Form.Group> */}

                        {/* <Button type='submit' variant='primary'>
                        Withdraw Now
                    </Button> */}
                    </Form>

                    <div className=" flex  justify-between mt-[24px] sm:px-[20px]">
                        <button
                            type="submit"

                            className={`whitespace-nowrap  justify-center  h-[40px]   w-[118px] lg:w-[170px] lg:w-[170px] border-none text-sm font-bold rounded-md focus:outline-none focus:ring-2 bg-peepgreen  text-white`}
                        >
                            Withdraw

                        </button>
                        <button
                            type="button"
                            onClick={handleClose}
                            className=" whitespace-nowrap  justify-center h-[40px]   w-[118px] lg:w-[170px] font-bold border border-peepmedgray rounded-md text-sm   focus:outline-none focus:ring-2 "
                        >
                            Cancel
                        </button>

                    </div>
                </div>

            </div>
        </div>
    );
}

export default WithdrawalPageModal;
