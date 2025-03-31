// actions/adminActions.js
import axios from 'axios';
import {
    ADMIN_CAMPAIGN_LIST_REQUEST,
    ADMIN_CAMPAIGN_LIST_SUCCESS,
    ADMIN_CAMPAIGN_LIST_FAIL,
    ADMIN_UPDATE_CAMPAIGN_STATUS_REQUEST,
    ADMIN_UPDATE_CAMPAIGN_STATUS_SUCCESS,
    ADMIN_UPDATE_CAMPAIGN_STATUS_FAIL
} from '../constants/index'

export const listAdminCampaigns = () => async (dispatch, getState) => {
    try {
        dispatch({ type: ADMIN_CAMPAIGN_LIST_REQUEST });

        // login reducer
        const {
            userLoginReducer: { userInfo },
        } = getState()

        const config = {
            headers: {
                "Content-Type": "multipart/form-data",
                Authorization: `Bearer ${userInfo.token}`
            }
        }

        const { data } = await axios.get('http://127.0.0.1:8000/admindashboard/campaigns/', config);

        dispatch({ type: ADMIN_CAMPAIGN_LIST_SUCCESS, payload: data });
    } catch (error) {
        dispatch({
            type: ADMIN_CAMPAIGN_LIST_FAIL,
            payload: error.response && error.response.data.message
                ? error.response.data.message
                : error.message,
        });
    }
};

export const updateCampaignStatus = (campaignId, status, campaign_type, fname, lname, email) => async (dispatch, getState) => {
    try {
        dispatch({ type: ADMIN_UPDATE_CAMPAIGN_STATUS_REQUEST });

           // login reducer
           const {
            userLoginReducer: { userInfo },
        } = getState()

        const config = {
            headers: {
                "Content-Type": "multipart/form-data",
                Authorization: `Bearer ${userInfo.token}`
            }
        }

        await axios.post(`http://127.0.0.1:8000/admindashboard/campaigns/${campaignId}/update-status/`, { status, campaign_type, fname, lname, email }, {}, config);

        dispatch({ type: ADMIN_UPDATE_CAMPAIGN_STATUS_SUCCESS });
    } catch (error) {
        dispatch({
            type: ADMIN_UPDATE_CAMPAIGN_STATUS_FAIL,
            payload: error.response && error.response.data.message
                ? error.response.data.message
                : error.message,
        });
    }
};
