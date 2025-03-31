import {
    USER_LOGIN_REQUEST,
    USER_LOGIN_SUCCESS,
    USER_LOGIN_FAIL,
    USER_LOGOUT,

    CARD_CREATE_RESET,

    USER_REGISTER_REQUEST,
    USER_REGISTER_SUCCESS,
    USER_REGISTER_FAIL,

    USER_DETAILS_REQUEST,
    USER_DETAILS_SUCCESS,
    USER_DETAILS_FAIL,

    UPDATE_USER_DETAILS_REQUEST,
    UPDATE_USER_DETAILS_SUCCESS,
    UPDATE_USER_DETAILS_FAIL,

    DELETE_USER_ACCOUNT_REQUEST,
    DELETE_USER_ACCOUNT_SUCCESS,
    DELETE_USER_ACCOUNT_FAIL,

    OTP_SEND_REQUEST ,
    OTP_SEND_SUCCESS ,
    OTP_SEND_FAIL ,

    OTP_VERIFY_REQUEST ,
    OTP_VERIFY_SUCCESS,
    OTP_VERIFY_FAIL, 

    OTP_SEND_INVITATION_REGISTER_REQUEST ,
    OTP_SEND_INVITATION_REGISTER_SUCCESS ,
    OTP_SEND_INVITATION_REGISTER_FAIL ,

    OTP_VERIFY_INVITATION_REGISTER_REQUEST ,
    OTP_VERIFY_INVITATION_REGISTER_SUCCESS,
    OTP_VERIFY_INVITATION_REGISTER_FAIL, 
    
    PASSWORD_RESET_REQUEST,
    PASSWORD_RESET_SUCCESS,
    PASSWORD_RESET_FAIL,

    CONFIRM_RESET_PASSWORD_REQUEST,
    CONFIRM_RESET_PASSWORD_SUCCESS ,
    CONFIRM_RESET_PASSWORD_FAIL , 

    USER_INVITATION_REGISTER_REQUEST,
    USER_INVITATION_REGISTER_SUCCESS,
    USER_INVITATION_REGISTER_FAIL,


    CHECK_TOKEN_VALID_REQUEST,
    CHECK_TOKEN_VALID_SUCCESS,
    CHECK_TOKEN_VALID_FAIL,

    CHECK_TOKEN_REQUEST, 
    CHECK_TOKEN_SUCCESS, 
    CHECK_TOKEN_FAIL ,

    USER_PROFILE_REQUEST,
    USER_PROFILE_SUCCESS,
    USER_PROFILE_FAIL,

    USER_ACCEPT_INVITATION_REQUEST,
    USER_ACCEPT_INVITATION_SUCCESS,
    USER_ACCEPT_INVITATION_FAIL,
    USER_ACCEPT_INVITATION_RESET,

    CHECK_RESET_TOKEN_REQUEST,
    CHECK_RESET_TOKEN_SUCCESS,
    CHECK_RESET_TOKEN_FAIL,

    CHECK_SESSION_REQUEST, 
    CHECK_SESSION_SUCCESS, 
    CHECK_SESSION_FAIL,

} from '../constants/index'

import axios from 'axios'

// Login
export const login = (email, password) => async (dispatch) => {
    try {
        dispatch({
            type: USER_LOGIN_REQUEST
        })

        const config = {
            headers: {
                'Content-type': 'application/json'
            }
        }

        const { data } = await axios.post(
            `http://127.0.0.1:8000/accounts/login/`,
            { 'email': email, 'password': password },
            config
        )

        dispatch({
            type: USER_LOGIN_SUCCESS,
            payload: data
        })
        
        localStorage.setItem('userInfo', JSON.stringify(data)) // will create a new key-value pair in localStorage
        // also see store.js file

    } catch (error) {
        dispatch({
            type: USER_LOGIN_FAIL,
            payload: error.response && error.response.data.detail ? error.response.data.detail : error.message
        })
    }
}

// Logout
export const logout = () => (dispatch) => {
    localStorage.removeItem('userInfo')
    dispatch({
        type: USER_LOGOUT
    })
    dispatch({
        type: CARD_CREATE_RESET
    })
}

// register
export const register = (first_name, last_name, email, password, phone) => async (dispatch) => {
    try {
        dispatch({ type: USER_REGISTER_REQUEST })

        const config = {
            headers: {
                'Content-type': 'application/json'
            }
        }

        const { data } = await axios.post(`http://127.0.0.1:8000/accounts/register/`,
            { 'first_name': first_name, 'last_name':last_name, 'email': email, 'password': password, 'phone' : phone},
            config
        )

        dispatch({
            type: USER_REGISTER_SUCCESS,
            payload: data
        })

        dispatch({
            type: USER_REGISTER_SUCCESS,
            payload: data
        })

        //localStorage.setItem('userInfo', JSON.stringify(data))
    }
    catch (error) {
        dispatch({
            type: USER_REGISTER_FAIL,
            payload: error.response && error.response.data.detail ? error.response.data.detail : error.message
        })
    }
}

// check token validation
export const checkTokenValidation = () => async (dispatch, getState) => {
    try {

        dispatch({
            type: CHECK_TOKEN_VALID_REQUEST
        })

        const {
            userLoginReducer: { userInfo }
        } = getState()

        const config = {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${userInfo.token}`
            }
        }

        // call api
        const { data } = await axios.get("http://127.0.0.1:8000/payments/check-token/", config)

        dispatch({
            type: CHECK_TOKEN_VALID_SUCCESS,
            payload: data
        })

        // actions/userActions.js




    } catch (error) {
        dispatch({
            type: CHECK_TOKEN_VALID_FAIL,
            payload: error.response && error.response.data.details ? error.response.data.details : error.message
        })
    }
}



// user details
export const userDetails = (id) => async (dispatch, getState) => {

    try {

        dispatch({
            type: USER_DETAILS_REQUEST
        })

        const {
            userLoginReducer: { userInfo }
        } = getState()

        const config = {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${userInfo.token}`
            }
        }

        // call api
        const { data } = await axios.get(`http://127.0.0.1:8000/accounts/user/${id}`, config)

        dispatch({
            type: USER_DETAILS_SUCCESS,
            payload: data
        })

    } catch (error) {
        dispatch({
            type: USER_DETAILS_FAIL,
            payload: error.response && error.response.data.details ? error.response.data.details : error.message
        })
    }
}

// user update details
export const userUpdateDetails = (userData) => async (dispatch, getState) => {

    try {

        dispatch({
            type: UPDATE_USER_DETAILS_REQUEST
        })

        const {
            userLoginReducer: { userInfo }
        } = getState()

        const config = {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${userInfo.token}`
            }
        }

        // call api
        const { data } = await axios.put(
            `http://127.0.0.1:8000/accounts/user_update/${userInfo.id}/`,
            {
                // "username": userData.username,
                "email": userData.email,
                "password": userData.password
            },
            config
        )

        dispatch({
            type: UPDATE_USER_DETAILS_SUCCESS,
            payload: data
        })

    } catch (error) {
        dispatch({
            type: UPDATE_USER_DETAILS_FAIL,
            payload: error.response && error.response.data.details ? error.response.data.details : error.message
        })
    }
}


// user account delete
export const userAccountDelete = (userData) => async (dispatch, getState) => {

    try {

        dispatch({
            type: DELETE_USER_ACCOUNT_REQUEST
        })

        const {
            userLoginReducer: { userInfo }
        } = getState()

        const config = {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${userInfo.token}`
            }
        }

        // call api
        const { data } = await axios.post(
            `http://127.0.0.1:8000/accounts/user_delete/${userData.id}/`,
            {
                "password": userData.password
            },
            config
        )

        dispatch({
            type: DELETE_USER_ACCOUNT_SUCCESS,
            payload: data
        })

    } catch (error) {
        dispatch({
            type: DELETE_USER_ACCOUNT_FAIL,
            payload: error.response && error.response.data.details ? error.response.data.details : error.message
        })
    }
}


// Action creator to send OTP
export const sendOTP = (email) => async (dispatch, getState) => {
    try {
        dispatch({ type: OTP_SEND_REQUEST });

        const config = {
            headers: {
                'Content-Type': 'application/json',
            },
        };

        const { data } = await axios.post(
            `http://127.0.0.1:8000/accounts/send-otp/`,
            { email }, // Send email to the backend to send OTP to this email
            config
        );

        dispatch({
            type: OTP_SEND_SUCCESS,
            payload: data,
        });
    } catch (error) {
        dispatch({
            type: OTP_SEND_FAIL,
            payload: error.response && error.response.data.detail ? error.response.data.detail : error.message,
        });
    }
};

export const verifyOTP = (email, otp) => async (dispatch, getState) => {
    try {
        dispatch({ type: OTP_VERIFY_REQUEST });

        const config = {
            headers: {
                'Content-Type': 'application/json',
            },
        };

        const response = await axios.post(
            `http://127.0.0.1:8000/accounts/verify-otp/`,
            { email, otp },
            config
        );

        if (response && response.data && response.data.verified) {
            dispatch({
                type: OTP_VERIFY_SUCCESS,
                payload: response.data, // Include any additional data you may need
            });
        } else {
            dispatch({
                type: OTP_VERIFY_FAIL,
                payload: response && response.data && response.data.detail 
                    ? response.data.detail 
                    : 'Failed to verify OTP',
            });
        }

        localStorage.setItem('verified', JSON.stringify(response.data));
    } catch (error) {
        dispatch({
            type: OTP_VERIFY_FAIL,
            payload: error.response && error.response.data.detail 
                ? error.response.data.detail 
                : error.message,
        });
    }
};



export const resetPassword = (email) => async (dispatch) => {
    try {
        dispatch({ type: PASSWORD_RESET_REQUEST });

        const config = {
            headers: {
                'Content-Type': 'application/json'
            }
        };

        // Send a POST request to your backend API endpoint for password reset
        await axios.post('http://127.0.0.1:8000/accounts/reset-password/', { email }, config);

        dispatch({ type: PASSWORD_RESET_SUCCESS });
    } catch (error) {
        dispatch({
            type: PASSWORD_RESET_FAIL,
            payload: error.response && error.response.data.detail ? error.response.data.detail : error.message
        });
    }
};

export const resetConfirmPassword = (userId, token, password) => async (dispatch) => {
    try {
        dispatch({ type:  CONFIRM_RESET_PASSWORD_REQUEST });

        const config = {
            headers: {
                'Content-Type': 'application/json',
            },
        };

        const { data } = await axios.post(
            `http://127.0.0.1:8000/accounts/confirm/${userId}/${token}/`,
            { password },
            config
        );

        dispatch({ type:  CONFIRM_RESET_PASSWORD_SUCCESS, payload: data });
    } catch (error) {
        dispatch({
            type: CONFIRM_RESET_PASSWORD_FAIL,
            payload: error.response && error.response.data.detail
                ? error.response.data.detail
                : error.message,
        });
    }
};


export const registerWithInvitation = (registerData) => async (dispatch, getState) => {
    try {
        dispatch({ type: USER_INVITATION_REGISTER_REQUEST });

        const config = {
            headers: {
                'Content-Type': 'application/json'
            }
        };

        const { data } = await axios.post('http://127.0.0.1:8000/staff/invitation-register/', 
            registerData,
            config
        );

        dispatch({
            type: USER_INVITATION_REGISTER_SUCCESS,
            payload: data
        });

    } catch (error) {
        dispatch({
            type: USER_INVITATION_REGISTER_FAIL,
            payload: error.response && error.response.data.detail ? error.response.data.detail : error.message
        });
    }
};


export const sendInvitationRegisterOTP = (email) => async (dispatch, getState) => {
    try {
        dispatch({ type: OTP_SEND_INVITATION_REGISTER_REQUEST });

        const config = {
            headers: {
                'Content-Type': 'application/json',
            },
        };

        const { data } = await axios.post(
            `http://127.0.0.1:8000/staff/send-otp-invitation/`,
            { email }, // Send email to the backend to send OTP to this email
            config
        );

        dispatch({
            type: OTP_SEND_INVITATION_REGISTER_SUCCESS,
            payload: data,
        });
    } catch (error) {
        dispatch({
            type: OTP_SEND_INVITATION_REGISTER_FAIL,
            payload: error.response && error.response.data.detail ? error.response.data.detail : error.message,
        });
    }
};

export const verifyInvitationRegisterOTP = (email, first_name, last_name, patronCampaignCreatorEmail, campaignCreatorEmail, campaign, patronCampaign, otp) => async (dispatch, getState) => {
    try {
        dispatch({ type: OTP_VERIFY_INVITATION_REGISTER_REQUEST });

        const config = {
            headers: {
                'Content-Type': 'application/json',
            },
        };

        const response = await axios.post(
            `http://127.0.0.1:8000/staff/verify-otp-invitation/`,
            { email, first_name, last_name, patronCampaignCreatorEmail, campaignCreatorEmail, campaign, patronCampaign, otp },
            config
        );

        if (response && response.data && response.data.verified) {
            dispatch({
                type: OTP_VERIFY_INVITATION_REGISTER_SUCCESS,
                payload: response.data, // Include any additional data you may need
            });
        } else {
            dispatch({
                type: OTP_VERIFY_INVITATION_REGISTER_FAIL,
                payload: response && response.data && response.data.detail 
                    ? response.data.detail 
                    : 'Failed to verify OTP',
            });
        }

        localStorage.setItem('verified', JSON.stringify(response.data));
    } catch (error) {
        dispatch({
            type: OTP_VERIFY_INVITATION_REGISTER_FAIL,
            payload: error.response && error.response.data.detail 
                ? error.response.data.detail 
                : error.message,
        });
    }
};

export const checkInvitationToken = (token) => async (dispatch) => {
    try {
        dispatch({ type: CHECK_TOKEN_REQUEST });

        const { data } = await axios.get(`http://127.0.0.1:8000/staff/check-invitation-token/${token}/`);

        dispatch({
            type: CHECK_TOKEN_SUCCESS,
            payload: data,
        });
    } catch (error) {
        dispatch({
            type: CHECK_TOKEN_FAIL,
            payload: error.response && error.response.data.detail
                ? error.response.data.detail
                : error.message,
        });
    }
};


export const checkResetPasswordToken = (userId, token) => async (dispatch) => {
    try {
        dispatch({ type: CHECK_RESET_TOKEN_REQUEST });

        const { data } = await axios.get(`http://127.0.0.1:8000/accounts/check-reset-password-token/${userId}/${token}/`);

        dispatch({
            type: CHECK_RESET_TOKEN_SUCCESS,
            payload: data,
        });
    } catch (error) {
        dispatch({
            type: CHECK_RESET_TOKEN_FAIL,
            payload: error.response && error.response.data.error
                ? error.response.data.error
                : error.message,
        });
    }
};


export const getUserProfile = () => async (dispatch, getState) => {
    try {
        dispatch({ type: USER_PROFILE_REQUEST });

        const {
            userLoginReducer: { userInfo }
        } = getState()

        const config = {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${userInfo.token}`
            }
        }


        const { data } = await axios.get('http://127.0.0.1:8000/accounts/profile/', config);

        dispatch({
            type: USER_PROFILE_SUCCESS,
            payload: data,
        });
    } catch (error) {
        dispatch({
            type: USER_PROFILE_FAIL,
            payload:
                error.response && error.response.data.message
                    ? error.response.data.message
                    : error.message,
        });
    }
};

export const acceptInvitation = (invitationData) => async (dispatch, getState) => {
    try {
        dispatch({ type: USER_ACCEPT_INVITATION_REQUEST });

        const config = {
            headers: {
                'Content-Type': 'application/json'
            }
        };

        const { data } = await axios.post('http://127.0.0.1:8000/staff/accept-invitation/', 
            invitationData,
            config
        );

        dispatch({
            type: USER_ACCEPT_INVITATION_SUCCESS,
            payload: data
        });

        // Reset the state after a delay to ensure the success action is processed
        setTimeout(() => {
            dispatch({ type: USER_ACCEPT_INVITATION_RESET });
        }, 2000);  // Adjust the delay as needed

    } catch (error) {
        dispatch({
            type: USER_ACCEPT_INVITATION_FAIL,
            payload: error.response && error.response.data.detail ? error.response.data.detail : error.message
        });
    }
};



export const checkSession = () => async (dispatch, getState) => {
    try {
        dispatch({ type: CHECK_SESSION_REQUEST });

        const { userLoginReducer: { userInfo } } = getState();
        const config = {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${userInfo.token}`
            }
        };

        const { data } = await axios.get('http://127.0.0.1:8000/accounts/check-session/', config);
        
        dispatch({
            type: CHECK_SESSION_SUCCESS,
            payload: data
        });
    } catch (error) {
        dispatch({
            type: CHECK_SESSION_FAIL,
            payload: error.response && error.response.data.message
                ? error.response.data.message
                : error.message,
        });
    }
};

export const resetEmail = () => ({
    type: 'RESET_EMAIL',
});