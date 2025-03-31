import React, { useEffect } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { userDetails, logout, checkTokenValidation } from '../../actions/userActions'
//import { UPDATE_USER_ACCOUNT_RESET } from '../constants'
import Message from '../../components/Message'
import { Spinner } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'


function AccountPage() {


    let navigate = useNavigate()
    const dispatch = useDispatch()

    // check token validation reducer
    const checkTokenValidationReducer = useSelector(state => state.checkTokenValidationReducer)
    const { error: tokenError } = checkTokenValidationReducer

    // login reducer
    const userLoginReducer = useSelector(state => state.userLoginReducer)
    const { userInfo } = userLoginReducer

    // user details reducer
    const userDetailsReducer = useSelector(state => state.userDetailsReducer)
    const { user: userAccDetails, loading } = userDetailsReducer
    document.title = "Peepowatch | Account"

    useEffect(() => {
        if (!userInfo) {
            navigate("/login")
        } else {
            try {
                dispatch(checkTokenValidation())
                dispatch(userDetails(userInfo.id))
            } catch (error) {
                navigate("/")
            }
        }
    }, [navigate, userInfo, dispatch])

    // logout
    const logoutHandler = () => {
        dispatch(logout()) // action
    }

    if (userInfo && tokenError === "Request failed with status code 401") {
        alert("Session expired, please login again.")
        dispatch(logout())
        navigate("/login")
        window.location.reload()
    }
    console.log("user information", userAccDetails);
    const renderData = () => {
        try {

            return (
                <div className=" ">
                    <div className=' shadow-input border border-peepmedgray rounded-[10px] py-[40px] px-[19px] lg:w-[619px]  xl:w-[768px] lg:flex-1'>
                        {loading && <span style={{ display: "flex" }}><h5>Getting User Information</h5><span className="ml-2"><Spinner animation="border" /></span></span>}
                        <div>
                            {/* Profile Picture */}
                            <div className="relative  items-center mb-[33px]">
                                {/* Placeholder for profile picture with specified styles */}
                                <div
                                    className="w-[100px] text-base font-bold text-[#C1C1C1] h-[100px] bg-peepgray border-[1px] border-dashed border-peepmedgray rounded-full flex items-center justify-center cursor-pointer"
                                    onClick={() => document.getElementById('file-input').click()}
                                >
                                    Add photo
                                    <input
                                        id="file-input"
                                        type="file"
                                        accept="image/*"

                                        className="hidden"
                                    />
                                </div>
                            </div>
                            <div className='flex flex-col text-sm font-bold gap-[33px]'>
                                <div className='flex gap-[46px]  md:gap-[107px] '>
                                    <div className='space-y-[8px]'>
                                        <p className=''>First name</p>
                                        <p className='font-normal text-peepinput'>{userAccDetails.first_name}</p>
                                    </div>
                                    <div className='space-y-[8px]'>
                                        <p className=''>Last name</p>
                                        <p className='font-normal text-peepinput'>{userAccDetails.last_name}</p>
                                    </div>
                                </div>
                                <div className='flex flex-col md:flex-row  gap-[33px] md:gap-[107px]'>
                                    <div className='space-y-[8px]'>
                                        <p className=''>Email</p>
                                        <p className='font-normal text-peepinput'>{userAccDetails.email}</p>
                                    </div>

                                    <div className='space-y-[8px]'>
                                        <p className=''>Phone</p>
                                        <p className='font-normal text-peepinput'>{userAccDetails.phone}</p>
                                    </div>
                                </div>


                            </div>
                            {/* <Row className="mb-2 border border-dark">
                                <Col xs={2} className="p-3 bg-info text-white">First Name:</Col>
                                <Col className="p-3">{userAccDetails.first_name}</Col>
                            </Row>
                            <Row className="mb-2 border border-dark">
                                <Col xs={2} className="p-3 bg-info text-white">Last Name:</Col>
                                <Col className="p-3">{userAccDetails.last_name}</Col>
                            </Row>
                            <Row className="mb-2 border border-dark">
                                <Col xs={2} className="p-3 bg-info text-white">Email:</Col>
                                <Col className="p-3">{userAccDetails.email}</Col>
                            </Row> */}
                            {/* <Row className="mb-2 border border-dark">
                            <Col xs={2} className="p-3 bg-info text-white">Admin Privileges:</Col>
                            <Col className="p-3">{userAccDetails.admin ? "Yes" : "No"}</Col>
                        </Row> */}
                            {/* <Row className="mb-2 border border-dark">
                                <Col xs={2} className="p-3 bg-info text-white">Phone:</Col>
                                <Col className="p-3">{userAccDetails.phone}</Col>
                            </Row> */}
                        </div>
                        {/* <span style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <Link to={`/account/update`}>Update Account details</Link>
                        <span className="ml-1 text-primary">| </span>
                        <span className="ml-1"></span>

                        <Link to={`/account/delete/`}>Delete Account</Link>
                    </span> */}
                    </div>
                </div>
            )
        } catch (error) {
            return <Message variant='danger'>Something went wrong, go back to <Link
                onClick={logoutHandler} to={`/login`}
            > Login</Link> page.</Message>
        }
    }


    return renderData()

}

export default AccountPage
