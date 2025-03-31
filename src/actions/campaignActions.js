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

    DELETE_CAMPAIGN_REQUEST,
    DELETE_CAMPAIGN_SUCCESS,
    DELETE_CAMPAIGN_FAIL,

    UPDATE_CAMPAIGN_REQUEST,
    UPDATE_CAMPAIGN_SUCCESS,
    UPDATE_CAMPAIGN_FAIL,

    SEND_MESSAGE_REQUEST,
    SEND_MESSAGE_SUCCESS,
    SEND_MESSAGE_FAIL,

    CAMPAIGN_STATS_REQUEST,
    CAMPAIGN_STATS_SUCCESS,
    CAMPAIGN_STATS_FAIL,

} from '../constants/index'

import axios from 'axios'


// campaigns list
export const getCampaignsList = () => async (dispatch) => {
    try {
        dispatch({
            type: CAMPAIGNS_LIST_REQUEST
        })

        // call api
        const { data } = await axios.get("http://127.0.0.1:8000/api/campaigns/")

        dispatch({
            type: CAMPAIGNS_LIST_SUCCESS,
            payload: data
        })
    } catch (error) {
        dispatch({
            type: CAMPAIGNS_LIST_FAIL,
            payload: error.message
        })
    }
}




// campaign details
export const getCampaignDetails = (id) => async (dispatch) => {
    try {
        dispatch({
            type: CAMPAIGN_DETAILS_REQUEST
        })

        // call api
        const { data } = await axios.get(`http://127.0.0.1:8000/api/campaign/${id}/`)

        dispatch({
            type: CAMPAIGN_DETAILS_SUCCESS,
            payload: data
        })
    } catch (error) {
        dispatch({
            type: CAMPAIGN_DETAILS_FAIL,
            payload: error.message
        })
    }
}


// export const getCampaignDetails = (slug) => async (dispatch) => {
//     try {
//         dispatch({
//             type: CAMPAIGN_DETAILS_REQUEST
//         });

//         // Call the API with the slug parameter
//         const { data } = await axios.get(`http://127.0.0.1:8000/api/campaign/${slug}/`);

//         dispatch({
//             type: CAMPAIGN_DETAILS_SUCCESS,
//             payload: data
//         });
//     } catch (error) {
//         dispatch({
//             type: CAMPAIGN_DETAILS_FAIL,
//             payload: error.message
//         });
//     }
// };





// create campaign
export const createCampaign = (campaign) => async (dispatch, getState) => {

    try {
        dispatch({
            type: CREATE_CAMPAIGN_REQUEST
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
        const { data } = await axios.post(
            "http://127.0.0.1:8000/api/campaign-create/ ", campaign, config
        )

        dispatch({
            type: CREATE_CAMPAIGN_SUCCESS,
            payload: data
        })
    } catch (error) {
        dispatch({
            type: CREATE_CAMPAIGN_FAIL,
            payload: error.response && error.response.data.detail ? error.response.data.detail : error.message
        })
    }
}

// delete campaign
export const deleteCampaign = (id) => async (dispatch, getState) => {
    try {
        dispatch({
            type: DELETE_CAMPAIGN_REQUEST
        })

        // login reducer
        const {
            userLoginReducer: { userInfo },
        } = getState()

        const config = {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${userInfo.token}`
            }
        }

        // api call
        const { data } = await axios.delete(
            `http://127.0.0.1:8000/api/campaign-delete/${id}/`,
            config
        )

        dispatch({
            type: DELETE_CAMPAIGN_SUCCESS,
            payload: data
        })

    } catch (error) {
        dispatch({
            type: DELETE_CAMPAIGN_FAIL,
            payload: error.response && error.response.data.detail ? error.response.data.detail : error.message
        })
    }
}

// // update campaign
export const updateCampaign= (id, campaign) => async (dispatch, getState) => {

    try {
        dispatch({
            type: UPDATE_CAMPAIGN_REQUEST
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
            `http://127.0.0.1:8000/api/campaign-update/${id}/`,
            campaign,
            config
        )

        dispatch({
            type: UPDATE_CAMPAIGN_SUCCESS,
            payload: data
        })

    } catch (error) {
        dispatch({
            type: UPDATE_CAMPAIGN_FAIL,
            payload: error.response && error.response.data.detail ? error.response.data.detail : error.message
        })
    }
}


export const sendMessageToOrganizer = (messageData) => async (dispatch) => {
    try {
      dispatch({ type: SEND_MESSAGE_REQUEST });
  
      const config = {
        headers: {
          'Content-Type': 'application/json',
        },
      };
  
      // Make API call to send message to organizer
      await axios.post(
        'http://127.0.0.1:8000/api/send-message/',
        messageData,
        config
      );
  
      dispatch({ type: SEND_MESSAGE_SUCCESS });
    } catch (error) {
      dispatch({
        type: SEND_MESSAGE_FAIL,
        payload:
          error.response && error.response.data.detail
            ? error.response.data.detail
            : error.message,
      });
    }
  };
  
  export const getCampaignStats = (campaignId) => async (dispatch, getState) => {
    try {
        dispatch({ type: CAMPAIGN_STATS_REQUEST });

       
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

        const { data } = await axios.get(`http://127.0.0.1:8000/api/${campaignId}/stats/`, config);

        dispatch({
            type: CAMPAIGN_STATS_SUCCESS,
            payload: data,
        });
    } catch (error) {
        dispatch({
            type: CAMPAIGN_STATS_FAIL,
            payload: error.response && error.response.data.detail ? error.response.data.detail : error.message,
        });
    }
};