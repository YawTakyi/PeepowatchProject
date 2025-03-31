
import {
    WITHDRAW_REQUEST,
    WITHDRAW_SUCCESS,
    WITHDRAW_FAIL,
    WITHDRAW_RESET,
    
    GET_WITHDRAWALS_REQUEST,
    GET_WITHDRAWALS_SUCCESS,
    GET_WITHDRAWALS_FAIL,
    GET_WITHDRAWALS_RESET,

    GET_PATRON_CAMPAIGN_WITHDRAWALS_REQUEST,
    GET_PATRON_CAMPAIGN_WITHDRAWALS_SUCCESS,
    GET_PATRON_CAMPAIGN_WITHDRAWALS_FAIL,
    GET_PATRON_CAMPAIGN_WITHDRAWALS_RESET
} from '../constants';

export const withdrawalCreateReducer = (state = {}, action) => {
    switch (action.type) {
        case WITHDRAW_REQUEST:
            return { loading: true };
        case WITHDRAW_SUCCESS:
            return { loading: false, success: true, withdrawal: action.payload };
        case WITHDRAW_FAIL:
            return { loading: false, error: action.payload };
        case WITHDRAW_RESET:
            return {};
        default:
            return state;
    }
};


export const withdrawalsReducer = (state = { withdrawals: [] }, action) => {
    switch (action.type) {
        case GET_WITHDRAWALS_REQUEST:
            return { loading: true, withdrawals: [] };
        case GET_WITHDRAWALS_SUCCESS:
            return { loading: false, withdrawals: action.payload };
        case GET_WITHDRAWALS_FAIL:
            return { loading: false, error: action.payload };
        case GET_WITHDRAWALS_RESET:
            return { withdrawals: [] }; // Reset state
        default:
            return state;
    }
};

export const withdrawalsPatronReducer = (state = { withdrawals: [] }, action) => {
    switch (action.type) {
        case GET_PATRON_CAMPAIGN_WITHDRAWALS_REQUEST:
            return { loading: true, withdrawals: [] };
        case GET_PATRON_CAMPAIGN_WITHDRAWALS_SUCCESS:
            return { loading: false, withdrawals: action.payload };
        case GET_PATRON_CAMPAIGN_WITHDRAWALS_FAIL:
            return { loading: false, error: action.payload };
        case GET_PATRON_CAMPAIGN_WITHDRAWALS_RESET:
            return { withdrawals: [] }; // Reset state
        default:
            return state;
    }
};