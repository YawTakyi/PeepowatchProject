import React from 'react';
import NavBar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { Link } from 'react-router-dom';
import money from '../../images/money.png'
import transparency from '../../images/transparency.png'
import security from '../../images/security.png'
import support from '../../images/support.png'
import collab from '../../images/collabo.png'
import vision from '../../images/vision.png'
import mission from '../../images/mission.png'


const AboutUsPage = () => {
  return (
    <div className="h-min-screen pt-[130px] md:pt-[118px] lg:pt-[160px] xl:pt-[178px] px-[33px] mb-[73px] md:mb-[182px] lg:mb-[141px] xl:mb-[153px] md:px-[44px] lg:px-[67px] xl:px-[122px]" >

      <div className='flex flex-col '>
        <p className='text-mxl font-bold lg:text-huge mb-[15px] xl:mb-[40px]'>About Peepowatch</p>
        <div className='font-normal text-sm space-y-[42px] xl:space-y-[24px] '>
          <p className=''>At Peepowatch, we believe in the power of
            community and transparency. Founded with
            the goal of revolutionizing crowdfunding in
            Ghana, Peepowatch is more than just a
            platform for raising money — its a space
            where trust, accountability, and transparency
            are the pillars of every campaign.</p>

          <p className='font-normal text-sm'>Whether you’re raising funds for personal
            causes, non-profits, or community projects,
            peepowatch ensures that every donation and
            withdrawal is publicly displayed in real-time,
            allowing donors to see exactly how their
            contributions are being used. We believe that
            trust is earned when actions are visible, and
            that’s why we make sure every financial
            transaction on our platform is open for
            everyone to see. peepowatch was created to
            fill a need in Ghana and beyond, where
            crowdfunding can often lack transparency.
            By offering features like live donations and
            withdrawal tracking, and the ability to add
            team members with withdrawal privileges,
            we aim to make fundraising more secure
            and credible.</p>
        </div>
        <div className=' relative mt-[43px] xl:mt-[67px] mb-[43px] h-[151px] xl:h-[226px] bg-gradient-to-r  from-[#BDFFF3] to-[#33BBC5] '>
          <img className='absolute  right-[21px] md:right-[25px]   bottom-0 w-[240px] h-[127px]  md:w-[305px] md:h-[161px]  md:w-[405px] md:h-[200px]' src={money} alt='money' />

        </div>
        <div className='mt-[43px] flex flex-col gap-[43px] md:flex-row md:gap-[103px] xl:gap-[217px]'>

          <div>
            <img src={vision} alt="" className='w-[89px] h-[79px] md:w-[86px] md:h-[81px] lg:w-[100px] lg:h-[94px]' />
            <h1 className='mt-[16px] mb-[10px] text-xl font-bold'>Our Vision</h1>
            <p className='md:w-[296px]'>To become the leading crowdfunding
              platform in Africa by building a community
              of trust where transparency is not just a
              feature, but a way of life.
            </p>
          </div>
          <div>
            <img src={mission} alt="" className='w-[89px] h-[79px]  md:w-[81px] md:h-[81px] lg:w-[91px] lg:h-[91px]' />
            <h1 className='mt-[16px] mb-[10px] text-xl font-bold'>Our Mission</h1>
            <p className='md:w-[307px]'>To empower individuals, organizations, and
              communities by providing a transparent,
              secure, and accountable platform for raising
              funds. We strive to ensure that every
              donation is used effectively and every donor
              can see the impact of their contribution.
            </p>
          </div>
        </div>

        <div>
          <h1 className='mt-[123px] xl:mt-[110px] mb-[10px] text-xl font-bold'>Why Choose Peepowatch</h1>
          <p>At Peepowatch, we believe that every cause
            deserves the chance to succeed, and we’re
            committed to building a platform that not only
            helps you raise funds but also strengthens the
            trust between donors and campaign creators.
            Join us on this journey to make crowdfunding
            transparent, trustworthy, and effective for all.
          </p>
        </div>
        <div className='lg:flex flex-row gap-[15px] xl:gap-[46px]'>
          <div className='md:flex md:flex-row md:gap-[103px] lg:gap-[15px] xl:gap-[70px]'>
            <div className='mt-[56px]'>
              <img src={transparency} alt="" className='w-[227px] h-[115px]  md:h-[118px] lg:w-[209px] lg:h-[109px]'/>
              <h1 className='mt-[16px] mb-[10px] text-lg font-bold'>Transparency</h1>
              <p>All donations and withdrawals are
                displayed publicly in real-time,
                ensuring complete accountability
                for every campaign.
              </p>
            </div>
            <div className='mt-[56px]'>
              <img src={security} alt=""  className='w-[221px] h-[123px] lg:w-[219] lg:h-[117px]'/>
              <h1 className='mt-[16px] mb-[10px] text-lg font-bold'>Security</h1>
              <p>We use secure, third-party payment
                processors to handle all transactions,
                protecting both campaign
                creators and donors.
              </p>
            </div>
          </div>
          <div className='md:flex md:flex-row md:gap-[103px] lg:gap-[15px] xl:gap-[49px]'>

            <div className='mt-[56px]'>
              <img src={collab} alt="" className='w-[206px] h-[123px] lg:w-[210px] lg:h-[125px]'/>
              <h1 className='mt-[16px] mb-[10px] text-lg font-bold'>Team Collaboration</h1>
              <p>We use secure, third-party payment
                processors to handle all transactions,
                protecting both campaign
                creators and donors.
              </p>
            </div>
            <div className='mt-[56px]'>
              <img src={support} alt="" className='w-[170px] h-[127px]'/>
              <h1 className='mt-[16px] mb-[10px] text-lg font-bold'>Support for every cause</h1>
              <p>Whether you’re raising funds for
                personal needs, a community project,
                or a non-profit, Peepowatch provides
                the tools and support to ensure
                your campaign’s success.
              </p>
            </div>
          </div>
        </div>

        <div className='mt-[63px] xl:mt-[124px]'>
          <h1 className='text-xl font-bold'>Contact Us</h1>
          <p>Have questions or need help with your
            campaign? Reach out to us at</p>
          <button className='mt-[16px] text-white text-sm bg-peepgreen h-[40px] px-[22px] rounded-[5px]'>support@peepowatch.com</button>
        </div>
      </div>



    </div>
  );
}

export default AboutUsPage;
