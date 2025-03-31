import {

ADD_STAFF_REQUEST,
ADD_STAFF_SUCCESS,
ADD_STAFF_FAIL,
ADD_STAFF_RESET,

GET_STAFF_REQUEST,
GET_STAFF_SUCCESS,
GET_STAFF_FAIL,

TEAM_MEMBER_UPDATE_REQUEST,
TEAM_MEMBER_UPDATE_SUCCESS,
TEAM_MEMBER_UPDATE_FAIL,

REMOVE_TEAM_MEMBER_REQUEST,
REMOVE_TEAM_MEMBER_SUCCESS,
REMOVE_TEAM_MEMBER_FAIL,

GET_PATRON_TEAM_MEMBER_REQUEST,
GET_PATRON_TEAM_MEMBER_SUCCESS,
GET_PATRON_TEAM_MEMBER_FAIL,

} from '../constants/index'

import axios from 'axios'

export const addTeamMember = (staffData) => async (dispatch, getState) => {
    try {
        dispatch({ type: ADD_STAFF_REQUEST });

        const {
            userLoginReducer: { userInfo },
        } = getState();

        const config = {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${userInfo.token}`,
            },
        };

        const { data } = await axios.post(
            'http://127.0.0.1:8000/staff/add-staff/',
            staffData,
            config
        );

        dispatch({
            type: ADD_STAFF_SUCCESS,
            payload: data,
        });

        // Reset the state after a delay to ensure the success action is processed
        setTimeout(() => {
            dispatch({ type: ADD_STAFF_RESET });
        }, 2000);  // Adjust the delay as needed

    } catch (error) {
        dispatch({
            type: ADD_STAFF_FAIL,
            payload:
                error.response && error.response.data.detail
                    ? error.response.data.detail
                    : error.message,
        });
    }
};

  export const getTeamMemberDetails = (id) => async (dispatch) => {
    try {
        dispatch({ type: GET_STAFF_REQUEST });

        const config = {
            headers: {
                // No need for Authorization header if user is not logged in
            },
        };

        // Make API call to fetch staff details
        const { data } = await axios.get(`http://127.0.0.1:8000/staff/team-members/${id}/`, config);

        dispatch({
            type: GET_STAFF_SUCCESS,
            payload: data,
        });
    } catch (error) {
        dispatch({
            type: GET_STAFF_FAIL,
            payload:
                error.response && error.response.data.detail
                    ? error.response.data.detail
                    : error.message,
        });
    }
};
export const getPatronTeamMemberDetails = (id) => async (dispatch) => {
  try {
      dispatch({ type: GET_PATRON_TEAM_MEMBER_REQUEST });

      const config = {
          headers: {
              // No need for Authorization header if user is not logged in
          },
      };

      // Make API call to fetch staff details
      const { data } = await axios.get(`http://127.0.0.1:8000/staff/patron-team-members/${id}/`, config);

      dispatch({
          type: GET_PATRON_TEAM_MEMBER_SUCCESS,
          payload: data,
      });
  } catch (error) {
      dispatch({
          type: GET_PATRON_TEAM_MEMBER_FAIL,
          payload:
              error.response && error.response.data.detail
                  ? error.response.data.detail
                  : error.message,
      });
  }
};


export const updateTeamMember = (teamMember, campaignId, campaignType) => async (dispatch, getState) => {
  try {
      dispatch({ type: TEAM_MEMBER_UPDATE_REQUEST });

      const {
          userLoginReducer: { userInfo },
      } = getState();

      const config = {
          headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${userInfo.token}`,
          },
      };

      const { data } = await axios.put(
          `http://127.0.0.1:8000/staff/update-team-member/${campaignType}/${campaignId}/${teamMember.user.id}/`,
          teamMember,
          config
      );

      dispatch({ type: TEAM_MEMBER_UPDATE_SUCCESS, payload: data });
  } catch (error) {
      dispatch({
          type: TEAM_MEMBER_UPDATE_FAIL,
          payload: error.response && error.response.data.detail
              ? error.response.data.detail
              : error.message,
      });
  }
};


export const removeTeamMember = (campaignType, campaignId, userId) => async (dispatch, getState) => {
  try {
      dispatch({ type: REMOVE_TEAM_MEMBER_REQUEST });

      const {
          userLoginReducer: { userInfo },
      } = getState();

      const config = {
          headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${userInfo.token}`,
          },
      };

      await axios.delete(`http://127.0.0.1:8000/staff/remove-team-member/${campaignType}/${campaignId}/${userId}/`, config);

      dispatch({ type: REMOVE_TEAM_MEMBER_SUCCESS });
  } catch (error) {
      dispatch({
          type: REMOVE_TEAM_MEMBER_FAIL,
          payload: error.response && error.response.data.detail
              ? error.response.data.detail
              : error.message,
      });
  }
};