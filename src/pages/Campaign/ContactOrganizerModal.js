import React, { useState, useRef } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { sendMessageToOrganizer } from "../../actions/campaignActions"; // Import the action to send a message
import Logo from "../Account/LogIn/assets/logo1.png";


const ContactOrganizerModal = ({ show, handleClose, organizerEmail, organizerFirstName, organizerLastName, campaign }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [nameError, setNameError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [messageError, setMessageError] = useState(false);

  const modalRef = useRef(null);


  const dispatch = useDispatch();

  // console.log("organizerEmail", organizerEmail)
  // console.log("organizerFirstName", organizerFirstName)
  // console.log("campaign", campaign)

  const handleSubmit = () => {
    // Check if all required fields are filled
    if (!name || !email || !message) {
      if (!name) setNameError(true);
      if (!email) setEmailError(true);
      if (!message) setMessageError(true);
      return;
    }

    // Construct the message object
    const messageData = {
      name,
      email,
      message,
      organizerEmail,
      campaign // Pass the organizer's email to the action
    };

    // Dispatch the action to send the message
    dispatch(sendMessageToOrganizer(messageData));

    // Clear the form fields
    setName("");
    setEmail("");
    setMessage("");

    // Close the modal after sending the message
    handleClose();
  };

  return (
    <>
      {/* <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Send a message to {organizerFirstName} {organizerLastName}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group controlId="name">
            <Form.Label>Your Name</Form.Label>
            <Form.Control
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setNameError(false);
              }}
            />
            {nameError && <Form.Text className="text-danger">Name is required</Form.Text>}
          </Form.Group>
          <Form.Group controlId="email">
            <Form.Label>Your Email</Form.Label>
            <Form.Control
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setEmailError(false);
              }}
            />
            {emailError && <Form.Text className="text-danger">Email is required</Form.Text>}
          </Form.Group>
          <Form.Group controlId="message">
            <Form.Label>Your Message</Form.Label>
            <Form.Control
              as="textarea"
              rows={5}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setMessageError(false);
              }}
            />
            {messageError && <Form.Text className="text-danger">Message is required</Form.Text>}
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
        <Button variant="primary" onClick={handleSubmit}>
          Send Message
        </Button>
      </Modal.Footer>
    </Modal> */}

      {/* new */}
      <div className={`fixed  inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50  ${show ? 'block' : 'hidden'}`}>
        <div ref={modalRef} className=" bg-white rounded-lg w-full max-w-[90%] sm:max-w-[386px] lg:max-w-[502px]  h-fit pt-[19px] lg:pt-[34px] pb-[51px] lg:pb-[25px] px-[31px]  relative">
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

          <h3 className="text-sm lg:text-lg font-normal text-center ">Send a message to <span className="font-bold">{organizerFirstName} {organizerLastName}</span></h3>
          <div className="mt-[25px]   flex flex-col gap-[10px]">

            <div className="mt-[10px] lg:mt-[13px] text-base ">
              <input
                type="text"
                placeholder="Enter your name"
                id="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setNameError(false);
                }}
                required
                className=" block w-full rounded-[5px] border-peepmedgray border h-[35px] px-[14px] placeholder:text-peepinput focus:border-peepgreen focus:ring-peepgreen"
              />

              {nameError && <Form.Text className="text-danger">Name is required</Form.Text>}

            </div>


            <div className="flex flex-col text-base">
              <input
                type="email"
                placeholder="Enter your email"
                id="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError(false);
                }}
                required
                className=" block w-full rounded-[5px] border-peepmedgray border h-[35px] px-[14px] placeholder:text-peepinput focus:border-peepgreen focus:ring-peepgreen"
              />
              {emailError && <Form.Text className="text-danger">Email is required</Form.Text>}

            </div>

            <div className="flex flex-col text-base">
              <Form.Group controlId='message'>
                <Form.Control
                  as='textarea'
                  placeholder="Type your message"
                  rows={5}
                  id="message"
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setMessageError(false);
                  }}
                  required
                  className=" text-base block w-full rounded-[5px] border-peepmedgray border h-[183px] px-[14px] placeholder:text-peepinput focus:border-peepgreen focus:ring-peepgreen" />
                {messageError && <Form.Text className="text-danger">Message is required</Form.Text>}
              </Form.Group>





            </div>


          </div>
          <div className=" flex flex-col mt-[29px] lg:mt-[41px]  sm:flex-row  gap-[11px] lg:gap-[13px]">
            <button
              type="button"
              onClick={handleSubmit}
              className=" whitespace-nowrap w-full justify-center h-[30px] lg:h-[40px] px-[34px]  lg:px-[45px] border-none text-sm font-bold rounded-md text-white bg-peepgreen focus:outline-none focus:ring-2"
            >
              Send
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

export default ContactOrganizerModal;
