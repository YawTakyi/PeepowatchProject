import {


    DONATE_CAMPAIGN_REQUEST  ,
    DONATE_CAMPAIGN_SUCCESS,
    DONATE_CAMPAIGN_FAIL,
    DONATE_CAMPAIGN_RESET,
    USER_DONATIONS_REQUEST,
    USER_DONATIONS_SUCCESS,
    USER_DONATIONS_FAIL,

} from '../constants/index'




export const donateCampaignReducer = (state = { donation: [] }, action) => {
    switch (action.type) {
        case DONATE_CAMPAIGN_REQUEST:
            return {
                ...state,
                loading: true,
                donation: [], // Initialize donation as an array
                error: ''
            };
        case DONATE_CAMPAIGN_SUCCESS:
            return {
                ...state,
                loading: false,
                donation: action.payload,
                error: ''
            };
        case DONATE_CAMPAIGN_FAIL:
            return {
                ...state,
                loading: false,
                error: action.payload
            };
        case DONATE_CAMPAIGN_RESET:
            return {
                ...state,
                loading: false,
                donation: [],
                error: ''
            };
        default:
            return state;
    }
};



export const userDonationsReducer = (state = { donations: [] }, action) => {
    switch (action.type) {
        case USER_DONATIONS_REQUEST:
            return { loading: true, donations: [] };
        case USER_DONATIONS_SUCCESS:
            return { loading: false, donations: action.payload };
        case USER_DONATIONS_FAIL:
            return { loading: false, error: action.payload };
        default:
            return state;
    }
};