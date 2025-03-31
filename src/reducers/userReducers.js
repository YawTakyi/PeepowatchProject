import {
    USER_LOGIN_REQUEST,
    USER_LOGIN_SUCCESS,
    USER_LOGIN_FAIL,
    USER_LOGOUT,

    USER_REGISTER_REQUEST,
    USER_REGISTER_SUCCESS,
    USER_REGISTER_FAIL,

    USER_DETAILS_REQUEST,
    USER_DETAILS_SUCCESS,
    USER_DETAILS_FAIL,

    UPDATE_USER_DETAILS_REQUEST,
    UPDATE_USER_DETAILS_SUCCESS,
    UPDATE_USER_DETAILS_FAIL,
    UPDATE_USER_DETAILS_RESET,

    DELETE_USER_ACCOUNT_REQUEST,
    DELETE_USER_ACCOUNT_SUCCESS,
    DELETE_USER_ACCOUNT_FAIL,
    DELETE_USER_ACCOUNT_RESET,

    OTP_SEND_REQUEST,
    OTP_SEND_SUCCESS,
    OTP_SEND_FAIL,

    OTP_VERIFY_REQUEST,
    OTP_VERIFY_SUCCESS,
    OTP_VERIFY_FAIL,

    PASSWORD_RESET_REQUEST,
    PASSWORD_RESET_SUCCESS,
    PASSWORD_RESET_FAIL,


    CHECK_TOKEN_VALID_REQUEST,
    CHECK_TOKEN_VALID_SUCCESS,
    CHECK_TOKEN_VALID_FAIL,
    CHECK_TOKEN_VALID_RESET,


    CONFIRM_RESET_PASSWORD_REQUEST,
    CONFIRM_RESET_PASSWORD_SUCCESS,
    CONFIRM_RESET_PASSWORD_FAIL,

    USER_INVITATION_REGISTER_REQUEST,
    USER_INVITATION_REGISTER_SUCCESS,
    USER_INVITATION_REGISTER_FAIL,

    OTP_SEND_INVITATION_REGISTER_REQUEST ,
    OTP_SEND_INVITATION_REGISTER_SUCCESS ,
    OTP_SEND_INVITATION_REGISTER_FAIL ,

    OTP_VERIFY_INVITATION_REGISTER_REQUEST ,
    OTP_VERIFY_INVITATION_REGISTER_SUCCESS,
    OTP_VERIFY_INVITATION_REGISTER_FAIL, 

    CHECK_TOKEN_REQUEST,
    CHECK_TOKEN_SUCCESS,
    CHECK_TOKEN_FAIL,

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


// Login
export const userLoginReducer = (state = {}, action) => {
    switch (action.type) {
        case USER_LOGIN_REQUEST:
            return {
                ...state,
                loading: true
            }
        case USER_LOGIN_SUCCESS:
            return {
                ...state,
                loading: false,
                userInfo: action.payload
            }
        case USER_LOGIN_FAIL:
            return {
                loading: false,
                error: action.payload
            }
        case USER_LOGOUT:
            return {}

        default:
            return state
    }
}

// Register
export const userRegisterReducer = (state = {}, action) => {
    switch (action.type) {
        case USER_REGISTER_REQUEST:
            return {
                ...state,
                loading: true
            }
        case USER_REGISTER_SUCCESS:
            return {
                ...state,
                loading: false,
                registerUserInfo: action.payload
            }
        case USER_REGISTER_FAIL:
            return {
                loading: false,
                error: action.payload
            }
        case USER_LOGOUT:
            return {}

        case 'RESET_EMAIL':
            return { ...state, 
                email: null 
            }

        default:
            return state
    }
}


// user details reducer
export const userDetailsReducer = (state = {}, action) => {
    switch(action.type) {
        case USER_DETAILS_REQUEST:
            return {
                ...state, 
                loading: true,
                user: {},
                error: ""
            }
        case USER_DETAILS_SUCCESS:
            return {
                ...state, 
                loading: false,
                user: action.payload,
                error: ""
            }
        case USER_DETAILS_FAIL:
            return {
                ...state,
                loading: false,
                user: {},
                error: action.payload
            }
        default:
            return state
    }
}

// // user details update reducer
export const userDetailsUpdateReducer = (state = {}, action) => {
    switch(action.type) {
        case UPDATE_USER_DETAILS_REQUEST:
            return {
                ...state, 
                loading: true,
                user: {},
                success: false,
                error: ""
            }
        case UPDATE_USER_DETAILS_SUCCESS:
            return {
                ...state, 
                loading: false,
                success: true,
                user: action.payload,
                error: ""
            }
        case UPDATE_USER_DETAILS_FAIL:
            return {
                ...state,
                loading: false,
                success: false,
                user: {},
                error: action.payload
            }
        case UPDATE_USER_DETAILS_RESET:
            return {
                ...state,
                loading: false,
                success: false,
                user: {},
                error: ""
            }
        default:
            return state
    }
}

// // delete user account reducer
export const deleteUserAccountReducer = (state = {}, action) => {
    switch(action.type) {
        case DELETE_USER_ACCOUNT_REQUEST:
            return {
                ...state, 
                loading: true,
                success: false,
                error: ""
            }
        case DELETE_USER_ACCOUNT_SUCCESS:
            return {
                ...state, 
                loading: false,
                success: true,
                error: ""
            }
        case DELETE_USER_ACCOUNT_FAIL:
            return {
                ...state,
                loading: false,
                success: false,
                error: action.payload
            }
        case DELETE_USER_ACCOUNT_RESET:
            return {
                ...state,
                loading: false,
                success: false,
                error: ""
            }
        default:
            return state
    }
}

// // check token validation reducer
export const checkTokenValidationReducer = (state = {}, action) => {
    switch(action.type) {
        case CHECK_TOKEN_VALID_REQUEST:
            return {
                ...state, 
                loading: true,
                valid: false,
                error: ""
            }
        case CHECK_TOKEN_VALID_SUCCESS:
            return {
                ...state, 
                loading: false,
                valid: true,
                error: ""
            }
        case CHECK_TOKEN_VALID_FAIL:
            return {
                ...state,
                loading: false,
                valid: false,
                error: action.payload
            }
        case CHECK_TOKEN_VALID_RESET:
            return {
                ...state,
                loading: false,
                valid: false,
                error: ""
            }
        default:
            return state
    }
}

// Send OTP reducer
export const otpSendReducer = (state = {}, action) => {
    switch (action.type) {
        case OTP_SEND_REQUEST:
            return {
                loading: true
            };
        case OTP_SEND_SUCCESS:
            return {
                loading: false,
                success: true
            };
        case OTP_SEND_FAIL:
            return {
                loading: false,
                error: action.payload
            };
        default:
            return state;
    }
};

// Verify OTP reducer
// Reducer initial state
const initialState = {
    loading: false,
    error: null,
    verified: false // Initialize verified to false
};

export const otpVerifyReducer = (state = initialState, action) => {
    switch (action.type) {
        case OTP_VERIFY_REQUEST:
            return {
                ...state,
                loading: true
            };
        case OTP_VERIFY_SUCCESS:
            return {
                ...state,
                loading: false,
                verified: true
            };
        case OTP_VERIFY_FAIL:
            return {
                ...state,
                loading: false,
                error: action.payload
            };
        default:
            return state;
    }
};


export const otpSendInvitationRegisterReducer = (state = {}, action) => {
    switch (action.type) {
        case OTP_SEND_INVITATION_REGISTER_REQUEST:
            return {
                loading: true
            };
        case OTP_SEND_INVITATION_REGISTER_SUCCESS:
            return {
                loading: false,
                success: true
            };
        case OTP_SEND_INVITATION_REGISTER_FAIL:
            return {
                loading: false,
                error: action.payload
            };
        default:
            return state;
    }
};

// Verify OTP reducer
// Reducer initial state


export const otpVerifyInvitationRegisterReducer = (state = initialState, action) => {
    switch (action.type) {
        case OTP_VERIFY_INVITATION_REGISTER_REQUEST:
            return {
                ...state,
                loading: true
            };
        case OTP_VERIFY_INVITATION_REGISTER_SUCCESS:
            return {
                ...state,
                loading: false,
                verified: true
            };
        case OTP_VERIFY_INVITATION_REGISTER_FAIL:
            return {
                ...state,
                loading: false,
                error: action.payload
            };
        default:
            return state;
    }
};



export const passwordResetReducer = (state = initialState, action) => {
    switch (action.type) {
        case PASSWORD_RESET_REQUEST:
            return {
                ...state,
                loading: true,
                success: false,
                error: null
            };
        case PASSWORD_RESET_SUCCESS:
            return {
                ...state,
                loading: false,
                success: true,
                error: null
            };
        case PASSWORD_RESET_FAIL:
            return {
                ...state,
                loading: false,
                success: false,
                error: action.payload
            };
        default:
            return state;
    }
};
export const passwordConfirmResetReducer = (state = initialState, action) => {
    switch (action.type) {
        case CONFIRM_RESET_PASSWORD_REQUEST:
            return {
                ...state,
                loading: true,
                success: false,
                error: null
            };
        case CONFIRM_RESET_PASSWORD_SUCCESS:
            return {
                ...state,
                loading: false,
                success: true,
                error: null
            };
        case CONFIRM_RESET_PASSWORD_FAIL:
            return {
                ...state,
                loading: false,
                success: false,
                error: action.payload
            };
        default:
            return state;
    }
};


// Invitation Register
export const userInvitationRegisterReducer = (state = {}, action) => {
    switch (action.type) {
        case USER_INVITATION_REGISTER_REQUEST:
            return { ...state, loading: true };
        case USER_INVITATION_REGISTER_SUCCESS:
            return { ...state, loading: false, userInfo: action.payload };
        case USER_INVITATION_REGISTER_FAIL:
            return { loading: false, error: action.payload };
        default:
            return state;
    }
};

export const checkInvitationTokenReducer = (state = {}, action) => {
    switch (action.type) {
        case CHECK_TOKEN_REQUEST:
            return { loading: true };
        case CHECK_TOKEN_SUCCESS:
            return { loading: false, success: true };
        case CHECK_TOKEN_FAIL:
            return { loading: false, error: action.payload, expiredused: true };
        default:
            return state;
    }
};

export const checkResetPasswordTokenReducer = (state = initialState, action) => {
    switch (action.type) {
        case CHECK_RESET_TOKEN_REQUEST:
            return { loading: true };
        case CHECK_RESET_TOKEN_SUCCESS:
            return { loading: false, success: true };
        case CHECK_RESET_TOKEN_FAIL:
            return { loading: false, error: action.payload, expired: true };
        default:
            return state;
    }
};

export const userProfileReducer = (state = { profile: {} }, action) => {
    switch (action.type) {
        case USER_PROFILE_REQUEST:
            return { loading: true };
        case USER_PROFILE_SUCCESS:
            return { loading: false, profile: action.payload };
        case USER_PROFILE_FAIL:
            return { loading: false, error: action.payload };
        default:
            return state;
    }
};

export const userAcceptInvitationReducer = (state = {}, action) => {
    switch (action.type) {
        case USER_ACCEPT_INVITATION_REQUEST:
            return { ...state, loading: true };
        case USER_ACCEPT_INVITATION_SUCCESS:
            return { ...state, loading: false, userInfo: action.payload, accptedinvitation: true};
        case USER_ACCEPT_INVITATION_FAIL:
            return { loading: false, error: action.payload , usedinvitation: true};
         case USER_ACCEPT_INVITATION_RESET:
            return {};
        default:
            return state;
    }
};


export const checkSessionReducer = (state = { loading: true, valid: true }, action) => {
    switch (action.type) {
        case CHECK_SESSION_REQUEST:
            return { ...state, loading: true };
        case CHECK_SESSION_SUCCESS:
            return { loading: false, valid: true, userInfo: action.payload };
        case CHECK_SESSION_FAIL:
            return { loading: false, valid: false, error: action.payload };
        default:
            return state;
    }
};
