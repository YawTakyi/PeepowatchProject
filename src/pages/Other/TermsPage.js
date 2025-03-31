// TermsAndConditionsPage.js
import React from 'react';
import Footer from '../../components/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';

const TermsPage = () => {
  return (
    <div className="h-min-screen pt-[130px] md:pt-[118px] lg:pt-[160px] xl:pt-[178px] px-[33px] mb-[154px] md:mb-[182px] lg:mb-[141px] xl:mb-[153px] md:px-[44px] lg:px-[67px] xl:px-[122px]" >

      <div className=' relative  mb-[33px] h-[151px] xl:h-[226px] bg-gradient-to-r  from-[#BDFFF3] to-[#33BBC5] '>
        <p className='text-mxl font-bold lg:text-huge absolute inset-0 top-[28px] left-[32px] md:top-[37px] md:left-[47px]'>Terms & Conditions</p>
      </div>
      <div className='mt-[17px]'>
        <h1 className='font-boldmt-[16px] mb-[10px] text-xl font-bold'>Introduction</h1>
        <p className='font-normal text-sm'>Welcome to Peepowatch, a crowdfunding
          platform designed to promote accountability
          and transparency in donations and
          withdrawals for campaigns and patron
          campaigns. By using our services, you agree
          to the following terms and conditions. Please
          read them carefully.</p>
      </div>
      <div className='mt-[19px]'>
        <h1 className='font-boldmt-[16px] mb-[10px] text-xl font-bold'>User accounts and Registration</h1>
        <ol className="list-decimal pl-4 font-normal text-sm">
          <li className="ml-4">
            Users must register an account to create
            campaigns or join as a team member in a
            campaign.
          </li>
          <li className="ml-4">
            By registering, you agree to provide
            accurate, current, and complete
            information during the registration
            process and update it as necessary.
          </li>
          <li className="ml-4">
            You are responsible for safeguarding your
            account credentials. Peepowatch is not
            liable for any unauthorized access to your
            account.
          </li>
        </ol>
      </div>
      <div className='mt-[19px]'>
        <h1 className='font-boldmt-[16px] mb-[10px] text-xl font-bold'>Donations</h1>
        <ol className="list-decimal pl-4 font-normal text-sm">
          <li className="ml-4">
            Donations made to campaigns on
            Peepowatch are final and non-refundable
            unless otherwise stated by Peepowatch or
            required by law.
          </li>
          <li className="ml-4">
            All donations will be collected via an API
            through authorized payment processors.
            Peepowatch does not store payment
            information directly.
          </li>
        </ol>
      </div>
      <div className='mt-[19px]'>
        <h1 className='font-boldmt-[16px] mb-[10px] text-xl font-bold'>Withdrawal</h1>
        <ol className="list-decimal pl-4 font-normal text-sm">
          <li className="ml-4">
            Campaign creators and team members
            with withdrawal privileges can withdraw
            funds.
          </li>
          <li className="ml-4">
            All withdrawals are displayed live with
            details such as the reason for withdrawal,
            date, an amount. These will be publicly
            accessible for transparency and
            accountability.
          </li>
        </ol>
      </div>
      <div className='mt-[19px]'>
        <h1 className='font-boldmt-[16px] mb-[10px] text-xl font-bold'>Patron Campaigns</h1>
        <ol className="list-decimal pl-4 font-normal text-sm">
          <li className="ml-4">
            Patron campaigns allow users or
            organizations to deposit a one-time lump
            sum. No live donations occur for these
            campaigns.
          </li>
          <li className="ml-4">
            The lump sum and any withdrawals will be
            displayed publicly, ensuring the same level
            of transparency.
          </li>
        </ol>
      </div>
      <div className='mt-[19px]'>
        <h1 className='font-boldmt-[16px] mb-[10px] text-xl font-bold'>Team Members</h1>
        <ol className="list-decimal pl-4 font-normal text-sm">
          <li className="ml-4">
            Team members must be invited by the
            campaign creator and sign up or log in to
            manage or withdraw funds.
          </li>
          <li className="ml-4">
            Team members are subject to the same
            rules and responsibilities as campaign
            creators, especially regarding the
            transparency of their actions.
          </li>
        </ol>
      </div>
      <div className='mt-[19px]'>
        <h1 className='font-boldmt-[16px] mb-[10px] text-xl font-bold'>Prohibited Activities</h1>
        <ol className="list-decimal pl-4 font-normal text-sm">
          <li className="ml-4">
            You agree not to use Peepowatch for any
            illegal or unauthorized purpose.
          </li>
          <li className="ml-4">
            Fraudulent activities, such as creating fake
            campaigns, withdrawing funds under false
            pretenses, or misleading donors, are strictly
            prohibited.
          </li>
          <li className="ml-4">
            Violation of any terms may result in
            account suspension or termination.
          </li>
        </ol>
      </div>
      <div className='mt-[17px]'>
        <h1 className='font-boldmt-[16px] mb-[10px] text-xl font-bold'>Limited of Liability</h1>
        <p className='font-normal text-sm'>Peepowatch is a platform for facilitating
          donations and withdrawals. We are not liable for
          the misuse of funds by campaign creators or
          team members. All campaigns and fund
          management are the responsibility of their
          respective owners.</p>
      </div>
      <div className='mt-[17px]'>
        <h1 className='font-boldmt-[16px] mb-[10px] text-xl font-bold'>Amendment to the Terms</h1>
        <p className='font-normal text-sm'>Peepowatch reserves the right to modify
          these terms at any time. Changes will be
          posted on the platform, and continued use of
          the services indicates acceptance of the new
          terms.</p>
      </div>
      <div className='mt-[17px]'>
        <h1 className='font-boldmt-[16px] mb-[10px] text-xl font-bold'>Governing Laws</h1>
        <p className='font-normal text-sm'>These terms are governed by the laws of
          Ghana.</p>
      </div>
    </div>
  );
}

export default TermsPage;
