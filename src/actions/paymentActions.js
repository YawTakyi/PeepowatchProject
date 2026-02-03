import {
    MAKE_PAYMENT_CAMPAIGN_REQUEST,
    MAKE_PAYMENT_CAMPAIGN_SUCCESS,
    MAKE_PAYMENT_CAMPAIGN_FAIL,
} from '../constants/index';

import axios from 'axios';

import {
    CHECK_PAYMENT_STATUS_REQUEST,
    CHECK_PAYMENT_STATUS_SUCCESS,
    CHECK_PAYMENT_STATUS_FAIL,
} from '../constants';

// Action to make a payment for a campaign using NanoPay
export const makePaymentCampaign = (id, formData) => async (dispatch, getState) => {
    try {
        dispatch({ type: MAKE_PAYMENT_CAMPAIGN_REQUEST });

        const {
            userLoginReducer: { userInfo },
        } = getState();

        const config = {};
        if (userInfo && userInfo.token) {
            config.headers = {
                'Content-Type': 'multipart/form-data',
                Authorization: `Bearer ${userInfo.token}`,
            };
        }

        // Call your Django API to initiate PaySwitch payment
        const { data } = await axios.post(
            `http://127.0.0.1:8000/payments/initiate-payment/${id}/`,
            formData,
            config
        );

        dispatch({
            type: MAKE_PAYMENT_CAMPAIGN_SUCCESS,
            payload: data,
        });

        // UI will handle displaying status messages (modal/polling)
        // Keep a console log for debugging
        console.log('Payment initiation response', data);
    } catch (error) {
        dispatch({
            type: MAKE_PAYMENT_CAMPAIGN_FAIL,
            payload:
                error.response && error.response.data.detail
                    ? error.response.data.detail
                    : error.message,
        });
    }
};

// Action to check payment status using a payment reference
export const checkPaymentStatus = (reference) => async (dispatch, getState) => {
    try {
        dispatch({ type: CHECK_PAYMENT_STATUS_REQUEST });

        const {
            userLoginReducer: { userInfo },
        } = getState();

        const config = {};
        if (userInfo && userInfo.token) {
            config.headers = {
                Authorization: `Bearer ${userInfo.token}`,
            };
        }

        // NOTE: update endpoint if your API exposes a different path
        const { data } = await axios.get(
            `http://127.0.0.1:8000/payments/payment-status/${reference}/`,
            config
        );

        dispatch({ type: CHECK_PAYMENT_STATUS_SUCCESS, payload: data });
    } catch (error) {
        dispatch({
            type: CHECK_PAYMENT_STATUS_FAIL,
            payload:
                error.response && error.response.data.detail
                    ? error.response.data.detail
                    : error.message,
        });
    }
};

// Start polling payment status; returns a cancel function when dispatched
export const startPaymentPolling = (reference, intervalMs = 5000) => (dispatch) => {
    if (!reference) return () => {};
    // perform an immediate check so we can pick up final states without waiting
    try {
        dispatch(checkPaymentStatus(reference));
    } catch (e) {
        // ignore
    }

    const timer = setInterval(() => {
        dispatch(checkPaymentStatus(reference));
    }, intervalMs);

    // Return cancel function so caller can clear polling
    return () => clearInterval(timer);
};
