import {
    ADMIN_CAMPAIGN_LIST_REQUEST,
    ADMIN_CAMPAIGN_LIST_SUCCESS,
    ADMIN_CAMPAIGN_LIST_FAIL,
    
    ADMIN_UPDATE_CAMPAIGN_STATUS_REQUEST,
    ADMIN_UPDATE_CAMPAIGN_STATUS_SUCCESS,
    ADMIN_UPDATE_CAMPAIGN_STATUS_FAIL
} from  '../constants/index'

export const adminCampaignListReducer = (state = { campaigns: [], patron_campaigns: [] }, action) => {
    switch (action.type) {
        case ADMIN_CAMPAIGN_LIST_REQUEST:
            return { loading: true, campaigns: [], patron_campaigns: [] };
        case ADMIN_CAMPAIGN_LIST_SUCCESS:
            return { loading: false, campaigns: action.payload.campaigns, patron_campaigns: action.payload.patron_campaigns };
        case ADMIN_CAMPAIGN_LIST_FAIL:
            return { loading: false, error: action.payload };
        default:
            return state;
    }
};

export const adminUpdateCampaignStatusReducer = (state = {}, action) => {
    switch (action.type) {
        case ADMIN_UPDATE_CAMPAIGN_STATUS_REQUEST:
            return { loading: true };
        case ADMIN_UPDATE_CAMPAIGN_STATUS_SUCCESS:
            return { loading: false, success: true };
        case ADMIN_UPDATE_CAMPAIGN_STATUS_FAIL:
            return { loading: false, error: action.payload };
        default:
            return state;
    }
};
