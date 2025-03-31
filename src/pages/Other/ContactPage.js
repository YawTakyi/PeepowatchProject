import React from 'react';
import Footer from '../../components/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';

const ContactPage = () => {
  return (
    <div className="h-min-screen pt-[130px] md:pt-[118px] lg:pt-[160px] xl:pt-[178px] px-[33px] mb-[73px] md:mb-[182px] lg:mb-[141px] xl:mb-[153px] md:px-[44px] lg:px-[67px] xl:px-[122px]" >

      <h1>Contact Us</h1>
      <div className="contact-info">
        <div className="contact-item">
          <h2>Email</h2>
          <p><a href="mailto:contact@peepowatch.com">contact@peepowatch.com</a></p>
        </div>
        <div className="contact-item">
          <h2>Phone</h2>
          <p>(123) 456-7890</p>
        </div>
        <div className="contact-item">
          <h2>Address</h2>
          <p>123 Main Street, City, Country</p>
        </div>
      </div>
    
    </div>
  );
}

export default ContactPage;
