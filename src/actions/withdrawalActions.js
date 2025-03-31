// actions/withdrawalActions.js

import axios from 'axios';
import {
    WITHDRAW_REQUEST,
    WITHDRAW_SUCCESS,
    WITHDRAW_FAIL,
    WITHDRAW_RESET,

    GET_WITHDRAWALS_REQUEST,
    GET_WITHDRAWALS_SUCCESS,
    GET_WITHDRAWALS_FAIL,

    GET_PATRON_CAMPAIGN_WITHDRAWALS_REQUEST,
    GET_PATRON_CAMPAIGN_WITHDRAWALS_SUCCESS,
    GET_PATRON_CAMPAIGN_WITHDRAWALS_FAIL,
} from '../constants';

export const createWithdrawal = (withdrawalData) => async (dispatch, getState) => {
    try {
        dispatch({ type: WITHDRAW_REQUEST });

        const {
            userLoginReducer: { userInfo },
        } = getState();

        const config = {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${userInfo.token}`
            }
        };

        const { data } = await axios.post('http://127.0.0.1:8000/withdrawal/withdraw-donations/', withdrawalData, config);

        dispatch({
            type: WITHDRAW_SUCCESS,
            payload: data,
        });

        // Optionally reset withdrawal state after success
        dispatch({ type: WITHDRAW_RESET });
    } catch (error) {
        dispatch({
            type: WITHDRAW_FAIL,
            payload: error.response && error.response.data.detail ? error.response.data.detail : error.message,
        });

        // Optionally reset withdrawal state after failure
        dispatch({ type: WITHDRAW_RESET });
    }
};



export const getWithdrawals = (campaignId) => async (dispatch) => {
    try {
        dispatch({ type: GET_WITHDRAWALS_REQUEST });


        // No need to get user info if user is not logged in
        const config = {
            headers: {
                'Content-Type': 'application/json',
            },
        };

        const { data } = await axios.get(`http://127.0.0.1:8000/api/${campaignId}/withdrawals`, config);

        dispatch({
            type: GET_WITHDRAWALS_SUCCESS,
            payload: data
        });
    } catch (error) {
        dispatch({
            type: GET_WITHDRAWALS_FAIL,
            payload: error.response && error.response.data.detail
                ? error.response.data.detail
                : error.message
        });
    }
};

export const getPatronTeamMemberWithdrawals = (campaignId) => async (dispatch) => {
    try {
        dispatch({ type: GET_PATRON_CAMPAIGN_WITHDRAWALS_REQUEST });


        // No need to get user info if user is not logged in
        const config = {
            headers: {
                'Content-Type': 'application/json',
            },
        };

        const { data } = await axios.get(`http://127.0.0.1:8000/patron/${campaignId}/patron-withdrawals`, config);

        dispatch({
            type: GET_PATRON_CAMPAIGN_WITHDRAWALS_SUCCESS,
            payload: data
        });
    } catch (error) {
        dispatch({
            type: GET_PATRON_CAMPAIGN_WITHDRAWALS_FAIL,
            payload: error.response && error.response.data.detail
                ? error.response.data.detail
                : error.message
        });
    }
};