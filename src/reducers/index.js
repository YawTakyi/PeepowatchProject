import { combineReducers } from "redux";

import {
    withdrawalCreateReducer,
    withdrawalsReducer,
    withdrawalsPatronReducer,
  
  } from "./withdrawalReducers";
  
  
  import {
    adminUpdateCampaignStatusReducer,
    adminCampaignListReducer,  
  } from "./adminReducers";


import {
    patronCreateReducer,
    patronCampaignsListReducer,
    patronCampaignDetailsReducer,
    updatePatronCampaignReducer,
    patronCampaignStatsReducer,
  
  } from "./patronReducers";

import {
    addTeamMemberReducer,
    getStaffDetailsReducer,
    teamMemberUpdateReducer,
    teamMemberRemoveReducer,
    getPatronTeamMemberDetailsReducer,
} from "./staffReducers";


import {
    donateCampaignReducer,
    userDonationsReducer,

} from "./donateReducers";

import {
    campaignsListReducer,
    campaignDetailsReducer,
    createCampaignReducer,
    updateCampaignReducer,
    deleteCampaignReducer,
    sendMessageToOrganizerReducer,
    campaignStatsReducer,
} from "./campaignReducers";


import {

    makePaymentCampaignReducer,
} from "./paymentReducers";

import {
    userLoginReducer,
    userRegisterReducer,
    userDetailsReducer,
    userDetailsUpdateReducer,
    deleteUserAccountReducer,
    checkTokenValidationReducer,
    otpVerifyReducer,
    otpSendReducer,
    passwordResetReducer,
    passwordConfirmResetReducer,
    userInvitationRegisterReducer,
    otpVerifyInvitationRegisterReducer,
    otpSendInvitationRegisterReducer,
    checkInvitationTokenReducer,
    userProfileReducer,
    userAcceptInvitationReducer,
    checkResetPasswordTokenReducer,
    checkSessionReducer,
    

} from "./userReducers";

const allReducers = combineReducers({
    campaignsListReducer,
    campaignDetailsReducer,
    createCampaignReducer,
    updateCampaignReducer,
    deleteCampaignReducer,
    donateCampaignReducer,
    makePaymentCampaignReducer,
    userLoginReducer,
    userRegisterReducer,
    otpVerifyReducer,
    otpSendReducer,    
    passwordResetReducer,
    passwordConfirmResetReducer,
    checkTokenValidationReducer,
    userDetailsReducer,
    userDetailsUpdateReducer,
    deleteUserAccountReducer,
    addTeamMemberReducer,
    getStaffDetailsReducer,
    sendMessageToOrganizerReducer,
    userInvitationRegisterReducer,
    otpSendInvitationRegisterReducer,
    otpVerifyInvitationRegisterReducer,
    checkInvitationTokenReducer,
    userProfileReducer,
    userDonationsReducer,
    userAcceptInvitationReducer,
    checkResetPasswordTokenReducer,
    checkSessionReducer,
    teamMemberUpdateReducer,
    teamMemberRemoveReducer,
    withdrawalCreateReducer,
    campaignDetailsReducer,
    campaignStatsReducer,
    withdrawalsReducer,
    patronCreateReducer,
    patronCampaignsListReducer,
    patronCampaignDetailsReducer,
    updatePatronCampaignReducer,
    patronCampaignStatsReducer,
    getPatronTeamMemberDetailsReducer,
    withdrawalsPatronReducer,
    adminCampaignListReducer,
    adminUpdateCampaignStatusReducer,
})


export default allReducers