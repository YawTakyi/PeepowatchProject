import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useLocation } from 'react-router-dom';
import { makePaymentCampaign } from '../../actions/paymentActions';
import Message from '../../components/Message';
import { Spinner, Row, Col, Container, Card, Button, Form } from 'react-bootstrap';
import { getCampaignDetails } from '../../actions/campaignActions';
import verified from '../../images/verified.svg'


import 'bootstrap/dist/css/bootstrap.min.css';

function DonatePage() {
    const dispatch = useDispatch();
    const location = useLocation();
    const id = location.state?.id;
    const { slug } = useParams();

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        amount: '',
        phonenumber: '',
        anonymous: false
    });
    const { fullName, email, amount, phonenumber, anonymous } = formData;



    const [serviceFee, setServiceFee] = useState(0);
    const [totalDonation, setTotalDonation] = useState(0);

    const userLoginReducer = useSelector(state => state.userLoginReducer);
    const { userInfo } = userLoginReducer;

    const makePayment = useSelector(state => state.makePaymentCampaignReducer);
    const { paymentSuccess, paymentData, error: paymentError } = makePayment;

    const [showFullDescription, setShowFullDescription] = useState(false);
    const toggleDescription = () => setShowFullDescription(!showFullDescription);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });

        if (name === 'amount') {
            const enteredAmount = parseFloat(value);
            if (!isNaN(enteredAmount)) {
                const calculatedFee = enteredAmount * 0.05;
                const calculatedTotal = enteredAmount + calculatedFee;
                setServiceFee(calculatedFee.toFixed(2));
                setTotalDonation(calculatedTotal.toFixed(2));
            } else {
                setServiceFee(0);
                setTotalDonation(0);
            }
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Dispatching the action with total donation instead of amount
        const modifiedFormData = { ...formData, amount: totalDonation };
        dispatch(makePaymentCampaign(id, modifiedFormData));
    };

    useEffect(() => {
        dispatch(getCampaignDetails(id));
    }, [dispatch, id]);

    const campaignDetailsReducer = useSelector(state => state.campaignDetailsReducer);
    const { loading, error, campaign } = campaignDetailsReducer;

    useEffect(() => {
        const defaultTitle = 'Peepowatch | Support Causes & Ensure Accountability';
        document.title = campaign.campaign_name ? `Donate to ${campaign.campaign_name}` : defaultTitle;

        return () => {
            document.title = defaultTitle;
        };
    }, [campaign.campaign_name]);

    const renderDescription = (description) => {
        const maxLines = 5;
        const maxCharacters = 300;
        if (description && description.length > maxCharacters) {
            return (
                <div className='font-normal text-sm   text-peepinput '>
                    <p >
                        {showFullDescription ? description : `${description.substring(0, maxCharacters)}...`}
                    </p>
                    <Button className=' px-0 font-bold !text-peepgreen bg-none focus:outline-none hover:text-peepgreen active:text-peepgreen' variant="link" onClick={toggleDescription}>
                        {showFullDescription ? "Show less" : "Show more"}
                    </Button>
                </div>
            );
        }
        return <p className=' xl:h-[95px] h-fit  h-max-[114px] font-normal text-sm text-peepinput '>{description}</p>;
    };

    const progressPercentage = Math.min((campaign.total_donations / campaign.funding_goal) * 100, 100);


    return (
        <div className="h-min-screen campaigns-list-container  ">
            <div className='  pt-[106px] px-[29px] md:px-[44px] lg:px-[67px]  xl:px-[102px] lg:pt-[114px] pb-[100px] xl:pt-[124px]'>
                {loading && (
                    <div style={{ display: "flex" }}>
                        <h5>Processing Donation...</h5>
                        <span className="ml-2">
                            <Spinner animation="border" />
                        </span>
                    </div>
                )}
                {error && <Message variant='danger'>{error}</Message>}
                {paymentError && <Message variant='danger'>{paymentError}</Message>}
                {/* <Container>
                <Row>
                    <Col md={6}>
                        <Card>
                            <Card.Body>
                                <Card.Title>Campaign Details</Card.Title>
                                <Container>
                                    <Row>
                                        <b>{campaign.campaign_name}</b>
                                        <Col md={6}>
                                            <Card.Img variant="top" src={`http://127.0.0.1:8000/${campaign.image}`} height="420" />
                                            <b>{campaign.campaign_intro}</b>
                                        </Col>
                                        <Col sm>
                                            <hr />
                                            <span className="justify-description-css">
                                                <p>{campaign.campaign_description}</p>
                                            </span>
                                            <span style={{
                                                display: "flex",
                                                justifyContent: "center",
                                                border: "1px solid",
                                                borderColor: "#C6ACE7",
                                                padding: "2px"
                                            }}>
                                                Funding Goal:<span className="text-success ml-2">GHS{campaign.funding_goal}</span>
                                            </span>
                                        </Col>
                                    </Row>
                                </Container>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={6}>
                        <Card>
                            <Card.Body>
                                <Card.Title>Make a Donation</Card.Title>
                                <Form onSubmit={handleSubmit}>
                                    <Form.Group controlId='anonymous'>
                                        <Form.Check
                                            type='checkbox'
                                            label={
                                                <div>
                                                    <span style={{ fontWeight: 'bold' }}>Donate Anonymously</span>
                                                    <small style={{ marginLeft: '5px', color: '#6c757d' }}> (Your name will not be displayed publicly)</small>
                                                </div>
                                            }
                                            name='anonymous'
                                            checked={anonymous}
                                            onChange={(e) => setFormData({ ...formData, anonymous: e.target.checked })}
                                        />
                                    </Form.Group>
                                    <Form.Group controlId='fullName'>
                                        <Form.Label>Name</Form.Label>
                                        <Form.Control
                                            type='text'
                                            placeholder='Enter your name'
                                            name='fullName'
                                            value={fullName}
                                            onChange={handleChange}
                                            required={!anonymous}
                                            disabled={anonymous}
                                        />
                                    </Form.Group>
                                    <Form.Group controlId='email'>
                                        <Form.Label>Email Address</Form.Label>
                                        <Form.Control
                                            type='email'
                                            placeholder='Enter your email'
                                            name='email'
                                            value={email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </Form.Group>
                                    <Form.Group controlId='phonenumber'>
                                        <Form.Label>Phone Number</Form.Label>
                                        <Form.Control
                                            type='text'
                                            placeholder='Enter phone number'
                                            name='phonenumber'
                                            value={phonenumber}
                                            onChange={handleChange}
                                            required
                                        />
                                    </Form.Group>
                                    <Form.Group controlId='amount'>
                                        <Form.Label>Amount</Form.Label>
                                        <div className="input-group">
                                            <div className="input-group-prepend">
                                                <span className="input-group-text">GHS</span>
                                            </div>
                                            <Form.Control
                                                type='number'  // Use number type to allow decimals
                                                step='0.01'   // Specify step to allow decimal values
                                                placeholder='Enter donation amount'
                                                name='amount'
                                                value={amount}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>
                                    </Form.Group>
                                    <div className="mt-3">
                                        <h5>Total Donations</h5>
                                        <p>Tour donation: GHS{amount}</p>
                                        <p>Service Fee (5%): GHS{serviceFee}</p>
                                        <p>Total Donation: GHS{totalDonation}</p>
                                    </div>
                               
                                    <Button type='submit' variant='primary'>
                                        Donate now
                                    </Button>
                                </Form>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container> */}
                <div className=' w-full flex flex-col md:flex-row md:gap-[22px] lg:gap-[40px] '>
                    <div className='w-full flex flex-col gap-[26px]'>

                        <div className='flex gap-x-[12px] w-full'>



                            <img
                                src={`http://127.0.0.1:8000/${campaign.image}`}
                                alt={campaign.campaign_name}
                                className="w-full  h-[121px] lg:w-[200px] lg:h-[156px] object-cover rounded-[10px]  grow"
                            />

                            <div className='w-full'>
                                <div className="text-base bg-peepgray px-[11px] py-[5px] xl:px-[12px] xl:py-[6px] rounded-[8px] inline-flex gap-[5px] items-center whitespace-nowrap lg:text-base mb-[9px]">
                                    {campaign.campaign_creator_first_name}
                                    <img src={verified} alt='verified' />
                                </div>
                                <h5 className="font-bold text-sm  lg:text-lg flex justify-between mb-[10px]">
                                    {campaign.campaign_name || campaign.name_of_cause}
                                </h5>
                                <p className='text-[10px] leading-[12.13px] lg:text-sm font-normal text-peepinput flex justify-end mb-[4px]'>{`${progressPercentage}%`}</p>
                                <div className="w-full bg-gray-200 rounded-[80px] h-[4px] lg:h-[5px] mb-[8px] lg:mb-[10px] flex flex-col">

                                    <div className="bg-[#33BBC5] h-[4px] rounded-[80px]"
                                        style={{ width: `${progressPercentage}%` }}>

                                    </div>
                                </div>
                                <div className="flex  text-[8px] leading-[9.7px] font-normal gap-[21px] lg:text-sm  justify-between items-start ">
                                    <p className="text-peepinput "> Target {`GH₵${campaign.total_donations}`} </p>
                                    <p className='text-black'>Raised {`GH₵${campaign.funding_goal}`}</p>
                                </div>
                            </div>

                        </div>
                        {renderDescription(campaign.campaign_description)}

                    </div>


                    <div className='mt-[14px] flex flex-col w-full'>
                        <div>
                            <div className='w-full'>
                                <div className='font-bold text-ml lg:text-xl mb-[8px]'>Make a Donation</div>
                                <Form onSubmit={handleSubmit} className='flex flex-col gap-[16px]'>
                                    <Form.Group controlId='anonymous' className='mb-[17px]'>
                                        <Form.Check
                                            type='checkbox'
                                            label={
                                                <div className='text-base lg:text-sm'>
                                                    <span className=' font-bold'>Donate Anonymously</span>
                                                    <span className=' text-peepinput '> (Your name will not be displayed publicly)</span>
                                                </div>
                                            }
                                            name='anonymous'
                                            checked={anonymous}
                                            onChange={(e) => setFormData({ ...formData, anonymous: e.target.checked })}
                                        />
                                    </Form.Group>
                                    <div className='flex flex-col lg:flex-row w-full gap-[16px] lg:gap-[12px] '>
                                        <Form.Group controlId='fullName' className='flex-1'>
                                            <Form.Label className='font-bold text-base md:text-sm md:mb-[7px] mb-[10px]'><p >Name</p></Form.Label>
                                            <Form.Control
                                                type="text"
                                                name='fullName'
                                                value={fullName}
                                                placeholder='Enter your name'
                                                onChange={handleChange}
                                                required={!anonymous}
                                                disabled={anonymous}
                                                className='w-full text-base font-normal h-[40px] md:h-[45px] rounded-[5px] md:rounded-[10px] bg-peepgray border-none placeholder:text-peepinput'
                                            />
                                        </Form.Group>

                                        <Form.Group controlId='email' className='flex-1'>

                                            <Form.Label className='font-bold text-base md:text-sm md:mb-[7px] mb-[10px]'><p >Email</p></Form.Label>
                                            <Form.Control
                                                type='email'
                                                placeholder='Enter your email'
                                                name='email'
                                                value={email}
                                                onChange={handleChange}
                                                required
                                                className='w-full text-base font-normal h-[40px] md:h-[45px] rounded-[5px] md:rounded-[10px] bg-peepgray border-none placeholder:text-peepinput'
                                            />
                                        </Form.Group>
                                    </div>
                                    <Form.Group controlId='phonenumber'>
                                        <Form.Label className='font-bold text-base md:text-sm md:mb-[7px] mb-[10px]'><p >Phone Number</p></Form.Label>
                                        <Form.Control
                                            type='text'
                                            placeholder='Enter phone number'
                                            name='phonenumber'
                                            value={phonenumber}
                                            onChange={handleChange}
                                            required
                                            className='text-base font-normal h-[40px] md:h-[45px] rounded-[5px] md:rounded-[10px] bg-peepgray border-none placeholder:text-peepinput'
                                        />
                                    </Form.Group>
                                    <Form.Group controlId='amount'>
                                        <Form.Label className='font-bold text-base md:text-sm md:mb-[7px] mb-[10px]'><p >Amount</p></Form.Label>
                                        <div className="input-group">
                                            <div className="input-group-prepend">
                                                <span className="input-group-text bg-[#D9D9D9] text-base font-bold h-[40px] md:h-[45px] rounded-[5px] md:rounded-[10px] rounded-r-none md:rounded-r-none">GHS</span>
                                            </div>
                                            <Form.Control
                                                type='number'  // Use number type to allow decimals
                                                step='0.01'   // Specify step to allow decimal values
                                                placeholder='Enter donation amount'
                                                name='amount'
                                                value={amount}
                                                onChange={handleChange}
                                                required
                                                className='text-base font-normal h-[40px] md:h-[45px] rounded-[5px] md:rounded-[10px] bg-peepgray border-none placeholder:text-peepinput'

                                            />
                                        </div>
                                    </Form.Group>
                                    <div className="bg-peepgray h-[116px] px-[19px] py-[14px] flex flex-col gap-[6px] rounded-[5px] mt-[11px]">
                                        {/* <h5>Total Donations</h5>
                                        <p>Tour donation: GHS{amount}</p>
                                        <p>Service Fee (5%): GHS{serviceFee}</p>
                                        <p>Total Donation: GHS{totalDonation}</p> */}
                                        <div className='flex justify-between font-bold text-sm'> Your donation<span className='font-normal text-peepinput'>GHS{amount}</span></div>
                                        <div className='flex justify-between font-bold text-sm'> Service charge (5%)<span className='font-normal text-peepinput'>GHS{serviceFee}</span></div>
                                        <div className='flex justify-between font-bold text-sm mt-[18px]'> Total<span className='font-normal '> GHS{totalDonation}</span></div>

                                    </div>

                                    <button type='submit' className="w-full mt-[12px]  rounded-[5px] text-white bg-peepgreen h-[40px] lg:h-[45px] text-sm font-bold" >
                                        <span>Donate with Paystack</span>
                                    </button>
                                </Form>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default DonatePage;
