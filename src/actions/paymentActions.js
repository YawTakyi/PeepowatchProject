import {
    MAKE_PAYMENT_CAMPAIGN_REQUEST,
    MAKE_PAYMENT_CAMPAIGN_SUCCESS,
    MAKE_PAYMENT_CAMPAIGN_FAIL,
} from '../constants/index';

import axios from 'axios';

// Action to make a payment for a campaign
export const makePaymentCampaign = (id, formData) => async (dispatch, getState) => {
    try {
        // Dispatch request action
        dispatch({ type: MAKE_PAYMENT_CAMPAIGN_REQUEST });

        // Get user authentication token from state if available
        const {
            userLoginReducer: { userInfo },
        } = getState();

        // Set request headers with authentication token if available
        const config = {};
        if (userInfo && userInfo.token) {
            config.headers = {
                'Content-Type': 'multipart/form-data',
                Authorization: `Bearer ${userInfo.token}`,
            };
        }

        // Make API call to initiate payment for the campaign
        const { data } = await axios.post(`http://127.0.0.1:8000/payments/initiate-payment/${id}/`, formData, config);

        // Dispatch success action with payment data
        dispatch({
            type: MAKE_PAYMENT_CAMPAIGN_SUCCESS,
            payload: data,
        });

        // Redirect to the Paystack payment page using the authorization_url from the response
        if (data.data && data.data.authorization_url) {
            window.location.href = data.data.authorization_url;
        }
    } catch (error) {
        // Dispatch failure action with error message
        dispatch({
            type: MAKE_PAYMENT_CAMPAIGN_FAIL,
            payload: error.response && error.response.data.detail ? error.response.data.detail : error.message,
        });
    }
};


