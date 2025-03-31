// actions/patronActions.js

import axios from 'axios';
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

    USER_INVITATION_REGISTER_REQUEST,
    USER_INVITATION_REGISTER_SUCCESS,
    USER_INVITATION_REGISTER_FAIL,

    PATRON_CAMPAIGN_STATS_REQUEST,
    PATRON_CAMPAIGN_STATS_SUCCESS,
    PATRON_CAMPAIGN_STATS_FAIL,

} from '../constants/index'

export const createPatronCampaign = (patronData) => async (dispatch, getState) => {
    try {
        dispatch({ type: PATRON_CREATE_REQUEST });

            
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

        const { data } = await axios.post('http://127.0.0.1:8000/patron/create-patron-campaign/', patronData, config);

        dispatch({ type: PATRON_CREATE_SUCCESS, payload: data });

        // Initiate payment
        const paymentResponse = await axios.post(`http://127.0.0.1:8000/patron/initiate-payment/${data.id}/`, patronData, config);

        if (paymentResponse.data.status) {
            window.location.href = paymentResponse.data.data.authorization_url;
        }
    } catch (error) {
        dispatch({
            type: PATRON_CREATE_FAIL,
            payload: error.response && error.response.data.detail ? error.response.data.detail : error.message,
        });
    }
};


export const getPatronCampaignsList = () => async (dispatch) => {
    try {
        dispatch({ type: PATRON_CAMPAIGN_LIST_REQUEST });

        const { data } = await axios.get('http://127.0.0.1:8000/patron/patron-campaigns/');

        dispatch({
            type: PATRON_CAMPAIGN_LIST_SUCCESS,
            payload: data,
        });
    } catch (error) {
        dispatch({
            type: PATRON_CAMPAIGN_LIST_FAIL,
            payload: error.response && error.response.data.detail
                ? error.response.data.detail
                : error.message,
        });
    }
};


export const getPatronCampaignDetails = (id) => async (dispatch) => {
    try {
        dispatch({ type: PATRON_CAMPAIGN_DETAILS_REQUEST });

        const { data } = await axios.get(`http://127.0.0.1:8000/patron/patron-campaigns/${id}/`);

        dispatch({
            type: PATRON_CAMPAIGN_DETAILS_SUCCESS,
            payload: data,
        });
    } catch (error) {
        dispatch({
            type: PATRON_CAMPAIGN_DETAILS_FAIL,
            payload: error.response && error.response.data.detail
                ? error.response.data.detail
                : error.message,
        });
    }
};

export const updatePatronCampaign= (id, patronCampaign) => async (dispatch, getState) => {

    try {
        dispatch({
            type: PATRON_CAMPAIGN_UPDATE_REQUEST
        })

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

        // api call
        const { data } = await axios.put(
            `http://127.0.0.1:8000/patron/patron-campaign-update/${id}/`,
            patronCampaign,
            config
        )
   
        dispatch({
            type: PATRON_CAMPAIGN_UPDATE_SUCCESS,
            payload: data
        })

    } catch (error) {
        dispatch({
            type: PATRON_CAMPAIGN_UPDATE_FAIL,
            payload: error.response && error.response.data.detail ? error.response.data.detail : error.message
        })
    }
}


export const registerWithPatronInvitation = (patronInvitationData) => async (dispatch, getState) => {
    try {
        dispatch({ type: USER_INVITATION_REGISTER_REQUEST });

        const config = {
            headers: {
                'Content-Type': 'application/json'
            }
        };

        const { data } = await axios.post('http://127.0.0.1:8000/staff/invitation-register/', 
            patronInvitationData,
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

export const getPatronCampaignStats = (campaignId) => async (dispatch, getState) => {
    try {
        dispatch({ type: PATRON_CAMPAIGN_STATS_REQUEST });

       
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

        const { data } = await axios.get(`http://127.0.0.1:8000/patron/${campaignId}/patron-stats/`, config);

        dispatch({
            type: PATRON_CAMPAIGN_STATS_SUCCESS,
            payload: data,
        });
    } catch (error) {
        dispatch({
            type: PATRON_CAMPAIGN_STATS_FAIL,
            payload: error.response && error.response.data.detail ? error.response.data.detail : error.message,
        });
    }
};