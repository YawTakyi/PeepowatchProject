import React from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../pages/Account/LogIn/assets/logo1.png';

const Footer = () => {
  const navigate = useNavigate();

  return (
    // <footer className="footer-container py-4 bg-dark text-light">
    //   <Container>
    //     <Row className="justify-content-center">
    //       <Col xs={12} sm={6} md={4} lg={3} className="mb-3 mb-sm-0">
    //         <h5 className="footer-link" onClick={() => navigate('/about')}>About Us</h5>
    //       </Col>
    //       <Col xs={12} sm={6} md={4} lg={3} className="mb-3 mb-sm-0">
    //         <h5 className="footer-link" onClick={() => navigate('/contact')}>Contact Support</h5>
    //       </Col>
    //       <Col xs={12} sm={6} md={4} lg={3} className="mb-3 mb-sm-0">
    //         <h5 className="footer-link" onClick={() => navigate('/privacypolicy')}>Privacy Policy</h5>
    //       </Col>
    //       <Col xs={12} sm={6} md={4} lg={3}>
    //         <h5 className="footer-link" onClick={() => navigate('/terms')}>Terms of Use</h5>
    //       </Col>
    //     </Row>
    //     <Row className="justify-content-center">
    //       <Col xs={12}>
    //         <h5 className="footer-info text-center">© 2024 Peepowatch. All rights reserved.</h5>
    //       </Col>
    //     </Row>
    //   </Container>
    // </footer>

   
    <footer className="  px-[29px] md:px-[44px]  lg:px-[66px] py-[35px] xl:px-[122px] lg:py-[41px] bg-peeplightgray ">
    <div className=" flex flex-col">
        <a href="/" className="inline-block">   
        <img src={Logo} alt="logo" className="h-[25px] w-[111px] mb-[30px] cursor-pointer" />
        </a>
        <nav className="flex flex-col md:flex-row gap-[12px] md:gap-[28px] font-bold text-xs md:text-base cursor-pointer">
            <h5 className="footer-link" onClick={() => navigate('/about')}>About</h5>
            <h5 className="footer-link" onClick={() => navigate('/contact')}>Contact</h5>
            <h5 className="footer-link" onClick={() => navigate('/faqs')}>FAQs</h5>
            {/* <h5 className="footer-link" onClick={() => navigate('/')}>Help Center</h5> */}
        </nav>
    </div>
    <div className=" mt-[48px] md:mt-[35px] lg:mt-[45px]">
        <div className="flex flex-col md:flex-row text-peepinput justify-between gap-[48px] ">
            <p className=" hidden md:block md:text-base font-normal">© 2024 Peepowatch. All rights reserved</p>
            <nav className="flex flex-col md:flex-row gap-[10px] md:gap-[34px] text-xs  md:text-base font-normal cursor-pointer ">
                <h5 className="" onClick={() => navigate('/terms')}>Terms</h5>
                <h5 className="" onClick={() => navigate('/privacy-policy')}>Privacy</h5>
                {/* <h5 className="footer-link" onClick={() => navigate('/')}>Cookies</h5> */}
            </nav>
        </div>
        <div className="mt-[74px] text-center md:hidden ">
            <p className=" text-xs text-peepinput ">© 2024 All rights reserved. Peepowatch</p>
        </div>
    </div>
</footer>
  );
}

export default Footer;
