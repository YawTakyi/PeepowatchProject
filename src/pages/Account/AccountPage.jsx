import React, { useEffect } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { userDetails, logout, checkTokenValidation } from '../../actions/userActions'
//import { UPDATE_USER_ACCOUNT_RESET } from '../constants'
import Message from '../../components/Message'
import { Spinner } from 'react-bootstrap'
import {useNavigate} from 'react-router-dom'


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
    console.log("user information",userAccDetails);
    const renderData = () => {
        try {

            return (
                <div className="h-min-screen campaigns-list-container  ">
                <div className='  pt-[106px] px-[29px] md:px-[44px] lg:px-[67px]  xl:px-[102px] lg:pt-[114px]  xl:pt-[124px]'>
                    {loading && <span style = {{ display: "flex" }}><h5>Getting User Information</h5><span className = "ml-2"><Spinner animation="border" /></span></span>}
                    <Container>
                        {/* <Row className="mr-6 mb-2 border border-dark">
                            <Col xs={2} className="p-3 bg-info text-white">Name:</Col>
                            <Col className="p-3">{userAccDetails.username}</Col>
                        </Row> */}
                         <Row className="mb-2 border border-dark">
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
                        </Row>
                        {/* <Row className="mb-2 border border-dark">
                            <Col xs={2} className="p-3 bg-info text-white">Admin Privileges:</Col>
                            <Col className="p-3">{userAccDetails.admin ? "Yes" : "No"}</Col>
                        </Row> */}
                        <Row className="mb-2 border border-dark">
                            <Col xs={2} className="p-3 bg-info text-white">Phone:</Col>
                            <Col className="p-3">{userAccDetails.phone}</Col>
                        </Row>
                    </Container>
                    <span style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <Link to={`/account/update`}>Update Account details</Link>
                        <span className="ml-1 text-primary">| </span>
                        <span className="ml-1"></span>

                        <Link to={`/account/delete/`}>Delete Account</Link>
                    </span>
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
