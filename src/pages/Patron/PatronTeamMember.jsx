import React, { useState, useEffect, useRef } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { useDispatch, useSelector } from 'react-redux';
import { addTeamMember } from '../../actions/staffActions';
import { checkTokenValidation, logout } from '../../actions/userActions'
import ConfirmationModal from '../ConfirmationModal';
import Logo from "../Account/LogIn/assets/logo1.png";



const PatronTeamMemberModal = ({ show, handleClose, patronCampaign }) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [role, setRole] = useState("");
  const [temporaryPassword, setTemporaryPassword] = useState("");
  const [allowWithdrawal, setAllowWithdrawal] = useState(false); // State for the checkbox
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);


  const modalRef = useRef(null);

  const dispatch = useDispatch(); // Initialize useDispatch hook

  // Login reducer
  const userLoginReducerState = useSelector(state => state.userLoginReducer);
  const { userInfo: loginUserInfo } = userLoginReducerState;

  const addTeamMemberReducer = useSelector(state => state.addTeamMemberReducer);
  const { success:addSucces } = addTeamMemberReducer;



  const handleCheckboxChange = (e) => {
    setAllowWithdrawal(e.target.checked);
  };
  // console.log('loginUserInfo', loginUserInfo)
  const handleSubmit = async () => {
    try {
      // Check if the user is logged in and has a valid token
      if (!loginUserInfo || !loginUserInfo.token) {
        // If not logged in or token is invalid, dispatch logout action
        dispatch(logout());
        return; // Exit function
      }
  
      const data = {
        user: loginUserInfo.id,
        patronCampaignCreatorEmail: loginUserInfo.email,
        email: email,
        role: role,
        patronCampaign: patronCampaign,
        is_withdrawal: allowWithdrawal // Add allow_withdrawal field to the data object
      };

      
  
      // Dispatch an action to add staff with the provided data
      dispatch(addTeamMember(data));

      if(addSucces){
        alert(`An invitation has been sent to ${firstName}.`);

      }

      // Clear the form fields

      setEmail("");
      setRole("");
      setAllowWithdrawal(false)
    
      // Close the modal after successful submission
      handleClose();
    } catch (error) {
      console.error("Error adding Team Member:", error);
    }
  };
  

  return (
    <>
    {/* <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Add a team member to this Campaign</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
        <Form.Group controlId='allowWithdrawal'>
        <Form.Check
            type='checkbox'
            label={
                <div>
                    <span style={{ fontWeight: 'bold' }}>Allow Withdrawal privileges</span>
                    <small style={{ marginLeft: '5px', color: '#6c757d' }}> (Team member will have the ability to withdraw campaign funds.)</small>
                </div>
            }
            name='allowWithdrawal'
            checked={allowWithdrawal}
            onChange={handleCheckboxChange}
        />
    </Form.Group>
          <Form.Group controlId="email">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </Form.Group>
          <Form.Group controlId="role">
            <Form.Label>Role</Form.Label>
            <Form.Control
              type="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
        <Button variant="primary" onClick={handleSubmit}>
          Send invitation to this team member
        </Button>
      </Modal.Footer>
    </Modal> */}

     {/* Confirmation Modal */}
     <ConfirmationModal
        show={showConfirmationModal}
        handleClose={() => setShowConfirmationModal(false)}
        message="An invitation has been sent"
      />



      {/* new */}
      <div className={`fixed  inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50  ${show ? 'block' : 'hidden'}`}>
        <div ref={modalRef} className=" bg-white rounded-lg w-full max-w-[90%] sm:max-w-[386px] lg:max-w-[502px]  h-fit pt-[19px] lg:pt-[34px] pb-[51px] lg:pb-[77px] px-[31px]  relative">
          <div className="flex justify-end ">
            <button
              onClick={handleClose}
              className="mb-[16px] text-peepinput hover:text-gray-700 bg-peepgray p-2 w-[30px] h-[30px] rounded-full hover:bg-gray-300 focus:outline-none flex items-center justify-center"
            >
              <svg className="h-[29px] w-[29px] lg:h-[20px] lg:w-[20px]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
          <div className="flex justify-center mb-[11px] lg:mb-[34px]">
            <img src={Logo} alt="logo" className="align-items-center h-[21px] w-[93px]  lg:h-[29px] lg:w-[129px]" />
          </div>

          <h3 className="text-sm lg:text-lg font-normal text-center ">Add a team member to this campaign</h3>
          <div className="mt-[25px]   flex flex-col">
            <div className="flex flex-row mb-[18px] lg:mb-[30px] ">
              <label htmlFor="allowWithdrawal" className="font-bold text-[#33BBC5] justify-center items-center">
                <input
                  type="checkbox"
                  id="allowWithdrawal"
                  checked={allowWithdrawal}
                  onChange={handleCheckboxChange}
                  className="mr-[10px] w-[15px] h-[15px] bg-[#E5E5E5] appearance-none border border-gray-300 rounded-[3px] checked:bg-[#33BBC5] checked:border-transparent relative checked:before:content-['✔'] checked:before:text-white checked:before:absolute checked:before:left-[4px] checked:before:top-[0px] checked:before:text-[14px]"
                />
              </label>
              <div className="flex flex-col">
                <p className="font-bold text-sm text-peepgreen">Allow Withdrawal privileges </p>
                <p className="text-base text-peepinput ">
                  (Team member will have the ability to withdraw campaign funds.)
                </p>
              </div>

            </div>

            <div className="flex flex-col text-base">
              <input
                type="email"
                placeholder="Enter member email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className=" block w-full rounded-[5px] border-peepmedgray border h-[35px] px-[14px] placeholder:text-peepinput focus:border-peepgreen focus:ring-peepgreen"
              />

              <div className="mt-[10px] lg:mt-[13px] text-base ">
                <input
                  type="text"
                  placeholder="Enter member role"
                  id="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  required
                  className=" block w-full rounded-[5px] border-peepmedgray border h-[35px] px-[14px] placeholder:text-peepinput focus:border-peepgreen focus:ring-peepgreen"
                />
              </div>
            </div>
          </div>
          <div className=" flex flex-col mt-[39px] lg:mt-[41px]  sm:flex-row  gap-[11px] lg:gap-[13px]">
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className=" whitespace-nowrap w-full justify-center h-[30px] lg:h-[40px] px-[34px]  lg:px-[45px] border-none text-sm font-bold rounded-md text-white bg-peepgreen focus:outline-none focus:ring-2"
            >
              {isSubmitting ? 'Sending...' : 'Send invite'}
            </button>
            <button
              type="button"
              onClick={handleClose}
              className=" whitespace-nowrap w-full justify-center h-[30px] lg:h-[40px]  px-[34px] lg:px-[45px] font-bold border border-peepmedgray rounded-md text-sm   focus:outline-none focus:ring-2 "
            >
              Cancel
            </button>

          </div>
        </div>
      </div>
    </>
  );
};

export default PatronTeamMemberModal;
