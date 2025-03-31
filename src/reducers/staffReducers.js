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
    REMOVE_TEAM_MEMBER_RESET,

    GET_PATRON_TEAM_MEMBER_REQUEST,
    GET_PATRON_TEAM_MEMBER_SUCCESS,
    GET_PATRON_TEAM_MEMBER_FAIL,

} from '../constants/index'



export const addTeamMemberReducer = (state = {}, action) => {
    switch (action.type) {
      case ADD_STAFF_REQUEST:
        return {
          ...state,
          loading: true,
        };
      case ADD_STAFF_SUCCESS:
        return {
          ...state,
          loading: false,
          success: true,
          emailsent:true,
          staff: action.payload,
        };
        case ADD_STAFF_FAIL:
          return {
              ...state,
              loading: false,
              success: false,
              error: action.payload,
          };
      case ADD_STAFF_RESET:
          return {};  // Reset the state
      default:
          return state;
    }
  };


  export const getStaffDetailsReducer = (state = { staff: [] }, action) => {
    switch (action.type) {
      case GET_STAFF_REQUEST:
        return {
          ...state,
          loading: true,
        };
      case GET_STAFF_SUCCESS:
        return {
          ...state,
          loading: false,
          success: true,
          staff: action.payload,
        };
      case GET_STAFF_FAIL:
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

  export const getPatronTeamMemberDetailsReducer = (state = { staff: [] }, action) => {
    switch (action.type) {
      case GET_PATRON_TEAM_MEMBER_REQUEST:
        return {
          ...state,
          loading: true,
        };
      case GET_PATRON_TEAM_MEMBER_SUCCESS:
        return {
          ...state,
          loading: false,
          success: true,
          staff: action.payload,
        };
      case GET_PATRON_TEAM_MEMBER_FAIL:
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

  export const teamMemberUpdateReducer = (state = {}, action) => {
    switch (action.type) {
        case TEAM_MEMBER_UPDATE_REQUEST:
            return { loading: true };
        case TEAM_MEMBER_UPDATE_SUCCESS:
            return { loading: false, success: true, teamMember: action.payload };
        case TEAM_MEMBER_UPDATE_FAIL:
            return { loading: false, error: action.payload };
        default:
            return state;
    }
};



export const teamMemberRemoveReducer = (state = {}, action) => {
  switch (action.type) {
      case REMOVE_TEAM_MEMBER_REQUEST:
          return { loading: true };
      case REMOVE_TEAM_MEMBER_SUCCESS:
          return { loading: false, success: true };
      case REMOVE_TEAM_MEMBER_FAIL:
          return { loading: false, error: action.payload };
      case REMOVE_TEAM_MEMBER_RESET:
          return {};
      default:
          return state;
  }
};