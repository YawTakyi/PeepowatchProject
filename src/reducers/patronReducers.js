import {
    PATRON_CREATE_REQUEST,
    PATRON_CREATE_SUCCESS,
    PATRON_CREATE_FAIL,

    PATRON_CAMPAIGN_LIST_REQUEST,
    PATRON_CAMPAIGN_LIST_SUCCESS,
    PATRON_CAMPAIGN_LIST_FAIL,

    PATRON_CAMPAIGN_DETAILS_REQUEST,
    PATRON_CAMPAIGN_DETAILS_SUCCESS,
    PATRON_CAMPAIGN_DETAILS_FAIL,

    
    PATRON_CAMPAIGN_UPDATE_REQUEST,
    PATRON_CAMPAIGN_UPDATE_SUCCESS,
    PATRON_CAMPAIGN_UPDATE_FAIL,
    PATRON_CAMPAIGN_UPDATE_RESET,

    
    PATRON_CAMPAIGN_STATS_REQUEST,
    PATRON_CAMPAIGN_STATS_SUCCESS,
    PATRON_CAMPAIGN_STATS_FAIL,
} from '../constants/index'

export const patronCreateReducer = (state = {}, action) => {
    switch (action.type) {
        case PATRON_CREATE_REQUEST:
            return { loading: true };
        case PATRON_CREATE_SUCCESS:
            return { loading: false, success: true, patron: action.payload };
        case PATRON_CREATE_FAIL:
            return { loading: false, error: action.payload };
        default:
            return state;
    }
};


export const patronCampaignsListReducer = (state = { patronCampaigns: [] }, action) => {
    switch (action.type) {
        case PATRON_CAMPAIGN_LIST_REQUEST:
            return { loading: true, patronCampaigns: [] };
        case PATRON_CAMPAIGN_LIST_SUCCESS:
            return { loading: false, patronCampaigns: action.payload };
        case PATRON_CAMPAIGN_LIST_FAIL:
            return { loading: false, error: action.payload };
        default:
            return state;
    }
};


export const patronCampaignDetailsReducer = (state = { patronCampaign: {} }, action) => {
    switch (action.type) {
        case PATRON_CAMPAIGN_DETAILS_REQUEST:
            return { loading: true, ...state };
        case PATRON_CAMPAIGN_DETAILS_SUCCESS:
            return { loading: false, patronCampaign: action.payload };
        case PATRON_CAMPAIGN_DETAILS_FAIL:
            return { loading: false, error: action.payload };
        default:
            return state;
    }
};

export const updatePatronCampaignReducer = (state = { patronCampaign: {} }, action) => {
    switch (action.type) {
        case PATRON_CAMPAIGN_UPDATE_REQUEST:
            return {
                ...state,
                loading: true,
                patronCampaign: {},
                success: false,
                error: ""
            }
        case PATRON_CAMPAIGN_UPDATE_SUCCESS:
            return {
                ...state,
                loading: false,
                success: true,
                patronCampaign: action.payload,
                error: ""
            }
        case PATRON_CAMPAIGN_UPDATE_FAIL:
            return {
                ...state,
                loading: false,
                success: false,
                patronCampaign: {},
                error: action.payload
            }
        case PATRON_CAMPAIGN_UPDATE_RESET:
            return {
                ...state,
                loading: false,
                success: false,
                patronCampaign: {},
                error: ""
            }
        default:
            return state
    }
}



export const patronCampaignStatsReducer = (state = { stats: {} }, action) => {
    switch (action.type) {
        case PATRON_CAMPAIGN_STATS_REQUEST:
            return { loading: true };
        case PATRON_CAMPAIGN_STATS_SUCCESS:
            return { loading: false, stats: action.payload };
        case PATRON_CAMPAIGN_STATS_FAIL:
            return { loading: false, error: action.payload };
        default:
            return state;
    }
};