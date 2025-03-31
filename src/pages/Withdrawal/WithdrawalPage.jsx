import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Form, Button, Row, Col } from 'react-bootstrap';
import { createWithdrawal } from '../../actions/withdrawalActions';
import { getCampaignStats } from '../../actions/campaignActions';
import Message from '../../components/Message';
import Loader from '../../components/Loader'; // Ensure this path is correct
import { useLocation } from 'react-router-dom';
import Footer from '../../components/Footer';

function WithdrawalPage() {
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
        <div className='pt-[126px] md:pt-[127px] lg:pt-[148px] xl:pt-[173px] px-[30px] md:px-[44px] lg:px-[67px] xl:pl-[122px] xl:pr-[257px] pb-[136px] flex-col justify-between'>

            <Col md={6}>
                <h2>Withdraw Funds</h2>
                {loadingStats ? <Loader /> : errorStats ? <Message variant='danger'>{errorStats}</Message> : (
                    <>
                        <h4>Total Donations: {stats.total_donations}</h4>
                        <h4>Total Withdrawals: {stats.total_withdrawals}</h4>
                        <h4>Remaining Donations: {stats.remaining_donations}</h4>
                        <h4>Most Recent Donation: {stats.most_recent_donation}</h4>
                    </>
                )}
                <Form onSubmit={submitHandler}>
                    <Form.Group controlId='amount'>
                        <Form.Label>Amount</Form.Label>
                        <Form.Control
                            type='number'
                            placeholder='Enter amount'
                            value={amount}
                            onChange={handleAmountChange}
                        ></Form.Control>
                    </Form.Group>

                    <Form.Group controlId='withdrawalMethod'>
                        <Form.Label>Withdrawal Method</Form.Label>
                        <Form.Control
                            as='select'
                            value={withdrawalMethod}
                            onChange={(e) => setWithdrawalMethod(e.target.value)}
                        >
                            <option value=''>Select...</option>
                            <option value='mobile_money'>Mobile Money</option>
                            <option value='bank'>Bank</option>
                        </Form.Control>
                    </Form.Group>

                    {withdrawalMethod === 'mobile_money' && (
                        <Form.Group controlId='mobileMoneyProvider'>
                            <Form.Label>Mobile Money Provider</Form.Label>
                            <Form.Control
                                as='select'
                                value={mobileMoneyProvider}
                                onChange={(e) => setMobileMoneyProvider(e.target.value)}
                            >
                                <option value=''>Select...</option>
                                <option value='MTN'>MTN</option>
                                <option value='AirtelTigo'>AirtelTigo</option>
                            </Form.Control>
                        </Form.Group>
                    )}

                    {withdrawalMethod === 'bank' && (
                        <>
                            <Form.Group controlId='bankName'>
                                <Form.Label>Bank Name</Form.Label>
                                <Form.Control
                                    type='text'
                                    placeholder='Enter bank name'
                                    value={bankName}
                                    onChange={(e) => setBankName(e.target.value)}
                                ></Form.Control>
                            </Form.Group>
                            <Form.Group controlId='accountNumber'>
                                <Form.Label>Account Number</Form.Label>
                                <Form.Control
                                    type='text'
                                    placeholder='Enter account number'
                                    value={accountNumber}
                                    onChange={(e) => setAccountNumber(e.target.value)}
                                ></Form.Control>
                            </Form.Group>
                        </>
                    )}

                    <Form.Group controlId='purpose'>
                        <Form.Label>Purpose</Form.Label>
                        <Form.Control
                            type='text'
                            placeholder='Enter purpose of withdrawal'
                            value={purpose}
                            onChange={(e) => setPurpose(e.target.value)}
                        ></Form.Control>
                    </Form.Group>

                    <Form.Group controlId='transactionFee'>
                        <Form.Label>Transaction Fee (5%)</Form.Label>
                        <Form.Control
                            type='text'
                            value={`$${transactionFee}`}
                            readOnly
                        ></Form.Control>
                    </Form.Group>

                    <Button type='submit' variant='primary'>
                        Withdraw Now
                    </Button>
                </Form>
            </Col>
           
        </div>
    );
}

export default WithdrawalPage;
