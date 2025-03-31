// donationActions.js

import axios from 'axios';
import {
    DONATE_CAMPAIGN_REQUEST,
    DONATE_CAMPAIGN_SUCCESS,
    DONATE_CAMPAIGN_FAIL,

    USER_DONATIONS_REQUEST,
    USER_DONATIONS_SUCCESS,
    USER_DONATIONS_FAIL,
} from '../constants/index';

// Action to fetch donations for a campaign
// Action to fetch donations for a campaign
export const getDonationDetails = (id) => async (dispatch) => {
    try {
        dispatch({ type: DONATE_CAMPAIGN_REQUEST });

        // No need to get user info if user is not logged in
        const config = {
            headers: {
                'Content-Type': 'application/json',
            },
        };

        // Make API call to fetch donations
        const { data } = await axios.get(`http://127.0.0.1:8000/api/donations/${id}`, config);

        dispatch({
            type: DONATE_CAMPAIGN_SUCCESS,
            payload: data,
        });
    } catch (error) {
        dispatch({
            type: DONATE_CAMPAIGN_FAIL,
            payload:
                error.response && error.response.data.detail
                    ? error.response.data.detail
                    : error.message,
        });
    }
};


export const getUserDonations = () => async (dispatch, getState) => {
    try {
        dispatch({ type: USER_DONATIONS_REQUEST });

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

        const { data } = await axios.get('http://127.0.0.1:8000/api/user-donations/', config);

        dispatch({
            type: USER_DONATIONS_SUCCESS,
            payload: data,
        });
    } catch (error) {
        dispatch({
            type: USER_DONATIONS_FAIL,
            payload:
                error.response && error.response.data.detail
                    ? error.response.data.detail
                    : error.message,
        });
    }
};