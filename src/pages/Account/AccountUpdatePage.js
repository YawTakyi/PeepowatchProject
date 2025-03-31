import React, { useState, useEffect } from 'react'
import { Row, Col, Form, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { userDetails, userUpdateDetails, checkTokenValidation, logout } from '../../actions/userActions'
import Message from '../../components/Message'
import { Spinner } from 'react-bootstrap'
import {useNavigate} from 'react-router-dom'
import { UPDATE_USER_DETAILS_RESET } from '../../constants'


function AccountUpdatePage() {

    let navigate = useNavigate()
    const dispatch = useDispatch()
  

    // check token validation reducer
    const checkTokenValidationReducer = useSelector(state => state.checkTokenValidationReducer)
    const { error: tokenError } = checkTokenValidationReducer

    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")

    // login reducer
    const userLoginReducer = useSelector(state => state.userLoginReducer)
    const { userInfo } = userLoginReducer

    // user details reducer
    const userDetailsReducer = useSelector(state => state.userDetailsReducer)
    const { user: userAccDetails, loading } = userDetailsReducer

    // user update details reducer
    const userDetailsUpdateReducer = useSelector(state => state.userDetailsUpdateReducer)
    const { success } = userDetailsUpdateReducer

    useEffect(() => {
        if (!userInfo) {
            navigate("/login")
        }
        dispatch(checkTokenValidation())
        dispatch(userDetails(userInfo.id))
    }, [dispatch, navigate, userInfo])

    if (userInfo && tokenError === "Request failed with status code 401") {
        alert("Session expired, please login again.")
        dispatch(logout())
        navigate("/login")
        window.location.reload()
      }

    const onSubmit = (e) => {
        e.preventDefault()
        const updatedUsername = username === "" ? userAccDetails.username : username
        const updatedEmail = email === "" ? userAccDetails.email : email

        if (password !== confirmPassword) {
            alert("Passwords do not match")
        } else {
            const userData = {
                'username': updatedUsername,
                'email': updatedEmail,
                'password': password,
            }
            dispatch(userUpdateDetails(userData))
        }
    }

    // logout
    const logoutHandler = () => {
        navigate("/login")
        dispatch(logout()) // action        
    }

    if(success) {
        alert("Account successfully updated.")
        dispatch({
            type: UPDATE_USER_DETAILS_RESET
        })
        navigate("/account/")
        dispatch(userDetails(userInfo.id))
    }

    const renderData = () => {
        try {
            return (
                <div className=' shadow-input border border-peepmedgray rounded-[10px] py-[40px]  px-[19px] lg:w-[619px]  xl:w-[768px] lg:flex-1'>

                <div className='text-sm flex flex-col gap-[16px] md:w-[496px] md:grow   '>
                  
                       
                            {loading && <Spinner animation="border" />}
                            <Form onSubmit={onSubmit} className='text-sm flex flex-col gap-[16px]'>

                                {/* <Form.Group controlId='username'>
                                    <Form.Label>
                                        Username
                                    </Form.Label>
                                    <Form.Control
                                        autoFocus={true}
                                        type="text"
                                        defaultValue={userAccDetails.username}
                                        placeholder="username"
                                        onChange={(e) => setUsername(e.target.value)}
                                    >
                                    </Form.Control>
                                </Form.Group> */}

                                <Form.Group controlId='email'>
                                    <Form.Label className='font-bold text-sm mb-[16px]'>
                                        Email Address
                                    </Form.Label>
                                    <Form.Control
                                        type="email"
                                        placeholder="Enter email"
                                        defaultValue={userAccDetails.email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className='h-[40px] bg-peepgray rounded-5px placeholder:text-base placeholder:text-peepinput border-none '
                                    >
                                    </Form.Control>
                                </Form.Group>

                                <Form.Group controlId='password'>
                                    <Form.Label className='font-bold text-sm mb-[16px]'>
                                        New password
                                    </Form.Label>
                                    <Form.Control
                                        type="password"
                                        placeholder="Enter new password"
                                        onChange={(e) => setPassword(e.target.value)}
                                        className='h-[40px] bg-peepgray rounded-5px placeholder:text-base placeholder:text-peepinput border-none '

                                    >
                                    </Form.Control>
                                </Form.Group>

                                <Form.Group controlId='confirmPassword'>
                                    <Form.Label className='font-bold text-sm mb-[16px]'>
                                        Confirm password
                                    </Form.Label>
                                    <Form.Control
                                        type="password"
                                        placeholder="Confirm new password"
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className='h-[40px] bg-peepgray rounded-5px placeholder:text-base placeholder:text-peepinput border-none '

                                    >
                                    </Form.Control>
                                </Form.Group>

                                <button type="submit" className="h-[40px] bg-peepgreen text-white border-none rounded-[5px] font-bold">Save Changes</button>
                                {/* <Link to={`/account`}>
                                    <button className="btn btn-primary btn-sm ml-2" type="button">
                                        Cancel
                                    </button>
                                </Link> */}
                            </Form>
                       
                   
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

export default AccountUpdatePage
