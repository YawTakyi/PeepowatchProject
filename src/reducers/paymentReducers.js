import {
    MAKE_PAYMENT_CAMPAIGN_REQUEST,
    MAKE_PAYMENT_CAMPAIGN_SUCCESS,
    MAKE_PAYMENT_CAMPAIGN_FAIL,
    MAKE_PAYMENT_CAMPAIGN_RESET
} from '../constants';

export const makePaymentCampaignReducer = (state = { paymentData: {} }, action) => {
    switch (action.type) {
        case MAKE_PAYMENT_CAMPAIGN_REQUEST:
            return {
                ...state,
                loading: true,
                paymentData: {}, // Initialize paymentData
                error: ''
            };
        case MAKE_PAYMENT_CAMPAIGN_SUCCESS:
            return {
                ...state,
                loading: false,
                paymentData: action.payload, // Store payment data here
                error: '',
                paymentSuccess: true
            };
        case MAKE_PAYMENT_CAMPAIGN_FAIL:
            return {
                ...state,
                loading: false,
                error: action.payload
            };
        case MAKE_PAYMENT_CAMPAIGN_RESET:
            return {
                ...state,
                loading: false,
                paymentData: {}, // Reset paymentData
                error: ''
            };
        default:
            return state;
    }
};
