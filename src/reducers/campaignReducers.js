import {
    CAMPAIGNS_LIST_REQUEST,
    CAMPAIGNS_LIST_SUCCESS,
    CAMPAIGNS_LIST_FAIL,

    CAMPAIGN_DETAILS_REQUEST,
    CAMPAIGN_DETAILS_SUCCESS,
    CAMPAIGN_DETAILS_FAIL,

    CREATE_CAMPAIGN_REQUEST,
    CREATE_CAMPAIGN_SUCCESS,
    CREATE_CAMPAIGN_FAIL,
    CREATE_CAMPAIGN_RESET,

    UPDATE_CAMPAIGN_REQUEST,
    UPDATE_CAMPAIGN_SUCCESS,
    UPDATE_CAMPAIGN_FAIL,
    UPDATE_CAMPAIGN_RESET,

    DELETE_CAMPAIGN_REQUEST,
    DELETE_CAMPAIGN_SUCCESS,
    DELETE_CAMPAIGN_FAIL,
    DELETE_CAMPAIGN_RESET,


    DONATE_CAMPAIGN_REQUEST  ,
    DONATE_CAMPAIGN_SUCCESS,
    DONATE_CAMPAIGN_FAIL,
    DONATE_CAMPAIGN_RESET,

    SEND_MESSAGE_REQUEST,
    SEND_MESSAGE_SUCCESS,
    SEND_MESSAGE_FAIL,

    CAMPAIGN_STATS_REQUEST,
    CAMPAIGN_STATS_SUCCESS,
    CAMPAIGN_STATS_FAIL,

} from '../constants/index'


// campaigns list
export const campaignsListReducer = (state = { campaign: [] }, action) => {
    switch (action.type) {
        case CAMPAIGNS_LIST_REQUEST:
            return {
                ...state,
                loading: true,
                campaigns: [],   // always pass the object during the request
                error: ""
            }
        case CAMPAIGNS_LIST_SUCCESS:
            return {
                ...state,
                loading: false,
                campaigns: action.payload,
                error: ""
            }
        case CAMPAIGNS_LIST_FAIL:
            return {
                ...state,
                loading: false,
                error: action.payload
            }
        default:
            return state
    }
}

// // campaign details
export const donateCampaignReducer = (state = { campaign: {} }, action) => {
    switch (action.type) {
        case DONATE_CAMPAIGN_REQUEST:
            return {
                ...state,
                loading: true,
                campaign: {},        // always pass the object during the request
                error: ""
            }
        case DONATE_CAMPAIGN_SUCCESS:
            return {
                ...state,
                loading: false,
                campaign: action.payload,
                error: ""
            }
        case DONATE_CAMPAIGN_FAIL:
            return {
                ...state,
                loading: false,
                error: action.payload
            }
        case DONATE_CAMPAIGN_RESET:
            return {
                ...state,
                loading: false,
                success: false,
                campaign: {},
                error: ""
            }
         default:
                return state
    
    }
}

// // campaign details
export const campaignDetailsReducer = (state = { campaign: {} }, action) => {
    switch (action.type) {
        case CAMPAIGN_DETAILS_REQUEST:
            return {
                ...state,
                loading: true,
                campaign: {},        // always pass the object during the request
                error: ""
            }
        case CAMPAIGN_DETAILS_SUCCESS:
            return {
                ...state,
                loading: false,
                campaign: action.payload,
                error: ""
            }
        case CAMPAIGN_DETAILS_FAIL:
            return {
                ...state,
                loading: false,
                error: action.payload
            }
        default:
            return state
    }
}

// create campaign reducer
export const createCampaignReducer = (state = { campaign: {} }, action) => {
    switch (action.type) {
        case CREATE_CAMPAIGN_REQUEST:
            return {
                ...state,
                loading: true,
                campaign: {},
                success: false,
                error: ""
            }
        case CREATE_CAMPAIGN_SUCCESS:
            return {
                ...state,
                loading: false,
                success: true,
                campaign: action.payload,
                error: ""
            }
        case CREATE_CAMPAIGN_FAIL:
            return {
                ...state,
                loading: false,
                success: false,
                campaign: {},
                error: action.payload
            }
        case CREATE_CAMPAIGN_RESET:
            return {
                ...state,
                loading: false,
                success: false,
                campaign: {},
                error: ""
            }
        default:
            return state
    }
}

// update campaign reducer
export const updateCampaignReducer = (state = { campaign: {} }, action) => {
    switch (action.type) {
        case UPDATE_CAMPAIGN_REQUEST:
            return {
                ...state,
                loading: true,
                campaign: {},
                success: false,
                error: ""
            }
        case UPDATE_CAMPAIGN_SUCCESS:
            return {
                ...state,
                loading: false,
                success: true,
                campaign: action.payload,
                error: ""
            }
        case UPDATE_CAMPAIGN_FAIL:
            return {
                ...state,
                loading: false,
                success: false,
                campaign: {},
                error: action.payload
            }
        case UPDATE_CAMPAIGN_RESET:
            return {
                ...state,
                loading: false,
                success: false,
                campaign: {},
                error: ""
            }
        default:
            return state
    }
}


// // delete campaign reducer
export const deleteCampaignReducer = (state = {}, action) => {
    switch (action.type) {
        case DELETE_CAMPAIGN_REQUEST:
            return {
                ...state,
                loading: true,
                success: false,
                error: ""
            }
        case DELETE_CAMPAIGN_SUCCESS:
            return {
                ...state,
                loading: false,
                success: true,
                error: ""
            }
        case DELETE_CAMPAIGN_FAIL:
            return {
                ...state,
                loading: false,
                success: false,
                error: action.payload
            }
        case DELETE_CAMPAIGN_RESET:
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
 
export const sendMessageToOrganizerReducer = (state = {}, action) => {
    switch (action.type) {
      case SEND_MESSAGE_REQUEST:
        return {
          ...state,
          loading: true,
          success: false,
          error: '',
        };
      case SEND_MESSAGE_SUCCESS:
        return {
          ...state,
          loading: false,
          success: true,
          error: '',
        };
      case SEND_MESSAGE_FAIL:
        return {
          ...state,
          loading: false,
          success: false,
          error: action.payload,
        };
      default:
        return state;
    }
  };



  export const campaignStatsReducer = (state = { stats: {} }, action) => {
    switch (action.type) {
        case CAMPAIGN_STATS_REQUEST:
            return { loading: true };
        case CAMPAIGN_STATS_SUCCESS:
            return { loading: false, stats: action.payload };
        case CAMPAIGN_STATS_FAIL:
            return { loading: false, error: action.payload };
        default:
            return state;
    }
};