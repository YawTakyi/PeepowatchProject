import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Form, Button, Row, Col } from 'react-bootstrap';
import { createWithdrawal } from '../../actions/withdrawalActions';
import { getPatronCampaignStats } from '../../actions/patronAction';
import Message from '../../components/Message';
import Loader from '../../components/Loader'; // Ensure this path is correct
import { useLocation } from 'react-router-dom';
import Footer from '../../components/Footer';
import { WITHDRAW_RESET } from '../../constants/index';
import ConfirmationModal from '../ConfirmationModal'; // Import the new confirmation modal component

function PatronCampaignWithdrawalPage() {
    const location = useLocation();
    const campaignId = location.state?.id;

    const [amount, setAmount] = useState('');
    const [withdrawalMethod, setWithdrawalMethod] = useState('');
    const [mobileMoneyProvider, setMobileMoneyProvider] = useState('');
    const [bankName, setBankName] = useState('');
    const [accountNumber, setAccountNumber] = useState('');
    const [purpose, setPurpose] = useState('');

    const dispatch = useDispatch();

    const withdrawalCreate = useSelector((state) => state.withdrawalCreateReducer);
    const { loading: loadingWithdraw, error: errorWithdraw, success: successWithdraw } = withdrawalCreate;

    const campaignStats = useSelector((state) => state.patronCampaignStatsReducer);
    const { loading: loadingStats, error: errorStats, stats } = campaignStats;

    const [showConfirmationModal, setShowConfirmationModal] = useState(false);

    useEffect(() => {
        if (successWithdraw) {
            setShowConfirmationModal(true); // Show confirmation modal
            setAmount('');
            setWithdrawalMethod('');
            setMobileMoneyProvider('');
            setBankName('');
            setAccountNumber('');
            setPurpose('');
            dispatch({ type: WITHDRAW_RESET });
        }
    }, [successWithdraw, dispatch]);

    useEffect(() => {
        dispatch(getPatronCampaignStats(campaignId));
    }, [dispatch, campaignId]);

    const handleClose = () => {
        setShowConfirmationModal(false);
        window.location.reload(); // Refresh the page
    };

    const submitHandler = (e) => {
        e.preventDefault();
        const withdrawalData = { amount, withdrawalMethod, mobileMoneyProvider, bankName, accountNumber, purpose, campaign: campaignId, campaignType: 'patron_campaign' };
        dispatch(createWithdrawal(withdrawalData));
    };

    return (
        <>
            <Row>
                <Col md={6}>
                    <h2>Withdraw Funds</h2>
                    {loadingStats ? <Loader /> : errorStats ? <Message variant='danger'>{errorStats}</Message> : (
                        <>
                            <h4>Funding Amount: {stats.funding_amount}</h4>
                            <h4>Total Withdrawals: {stats.total_withdrawals}</h4>
                            <h4>Remaining Funds: {stats.remaining_funds}</h4>
                            <h4>Most recent withdrawal: {stats.most_recent_withdrawal ? stats.most_recent_withdrawal.amount : 'N/A'} When: {stats.most_recent_withdrawal ? stats.most_recent_withdrawal.date_created : 'N/A'}</h4>
                        </>
                    )}
                    <Form onSubmit={submitHandler}>
                        <Form.Group controlId='amount'>
                            <Form.Label>Amount</Form.Label>
                            <Form.Control
                                type='number'
                                placeholder='Enter amount'
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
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

                        <Button type='submit' variant='primary'>
                            Withdraw Now
                        </Button>
                    </Form>
                </Col>
                <Footer />
            </Row>
            <ConfirmationModal
                show={showConfirmationModal}
                handleClose={handleClose}
                message="Withdrawal successful!"
            />
        </>
    );
}

export default PatronCampaignWithdrawalPage;
