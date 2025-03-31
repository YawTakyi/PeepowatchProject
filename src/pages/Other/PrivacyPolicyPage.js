// PrivacyPolicyPage.js
import React from 'react';
import Footer from '../../components/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';

const PrivacyPolicyPage = () => {
  return (
    <div className="h-min-screen pt-[130px] md:pt-[118px] lg:pt-[160px] xl:pt-[178px] px-[33px] mb-[119px] md:mb-[182px] lg:mb-[141px] xl:mb-[153px] md:px-[44px] lg:px-[67px] xl:px-[122px]" >

<div className='relative mb-[33px] h-[151px] xl:h-[226px] bg-gradient-to-r from-[#BDFFF3] to-[#33BBC5] flex justify-center items-center'>
  <p className='text-mxl font-bold lg:text-huge absolute inset-0 top-[28px] left-[32px] md:top-[37px] md:left-[47px]'>Privacy Policy</p>
</div>

      <div className='mt-[17px]'>
        <h1 className='font-boldmt-[16px] mb-[10px] text-xl font-bold'>Introduction</h1>
        <p className='font-normal text-sm'>This Privacy Policy explains how Peepowatch collects, uses, and shares your personal
          information when you use our platform. We are committed to protecting your privacy and
          ensuring that your personal data is handled securely and responsibly.</p>
      </div>
      <div className='mt-[19px]'>
        <h1 className='font-boldmt-[16px] mb-[10px] text-xl font-bold'>Information We Collect</h1>
        <ol className="list-decimal pl-4 font-normal text-sm">
          <li className="ml-4">
            Account Information: When you sign up for Peepowatch, we collect information such as your name,
            email address, and phone number.
          </li>
          <li className="ml-4">
            Campaign Information: When creating a campaign or a patron campaign, we collect details about
            the campaign and the team members involved.
          </li>
          <li className="ml-4">
            Transaction Data: We collect information about donations, withdrawals, and the API interactions for
            processing payments.
          </li>
          <li className="ml-4">
            Usage Data: We may collect information on how you use Peepowatch, including IP address, browser
            type, and access times.
          </li>
        </ol>
      </div>
      <div className='mt-[19px]'>
        <h1 className='font-boldmt-[16px] mb-[10px] text-xl font-bold'>How We Use Your Information</h1>
        <ol className="list-decimal pl-4 font-normal text-sm">
          <li className="ml-4">To create and manage your account and campaigns.</li>
          <li className="ml-4">To process donations and withdrawals securely via API integration.</li>
          <li className="ml-4">To publicly display live donations and withdrawals for transparency.</li>
          <li className="ml-4">To communicate with you about your campaigns, team members, and system updates.</li>
          <li className="ml-4">To improve our platform and services.</li>
        </ol>
      </div>
      <div className='mt-[19px]'>
        <h1 className='font-boldmt-[16px] mb-[10px] text-xl font-bold'>Sharing Your Informaiton</h1>
        <ol className="list-decimal pl-4 font-normal text-sm">
          <li className="ml-4">
            Public Information: Donation and withdrawal
            details are displayed publicly for
            transparency purposes.
          </li>
          <li className="ml-4">
            Third-Party Processors: We use third-party
            payment processors via API to handle
            donations and withdrawals. We do not store
            any payment information directly.
          </li>
          <li className="ml-4">
            Legal Requirements: We may share your
            information to comply with legal obligations
            or respond to lawful requests by public
            authorities.
          </li>
        </ol>
      </div>
      <div className='mt-[17px]'>
        <h1 className='font-boldmt-[16px] mb-[10px] text-xl font-bold'>Data Security</h1>
        <p className='font-normal text-sm'>We implement appropriate technical and
          organizational measures to protect your
          personal data from unauthorized access, use,
          or disclosure. However, no system is entirely
          secure, and we cannot guarantee the absolute
          security of your information.</p>
      </div>
      <div className='mt-[17px]'>
        <h1 className='font-boldmt-[16px] mb-[10px] text-xl font-bold'>Data Retention</h1>
        <p className='font-normal text-sm'>We retain your personal information for as
          long as necessary to provide our services or
          comply with legal obligations. Donation and
          withdrawal data will be permanently displayed
          publicly for transparency purposes.</p>
      </div>
      <div className='mt-[19px]'>
        <h1 className='font-boldmt-[16px] mb-[10px] text-xl font-bold'>Your Right</h1>
        <ol className="list-decimal pl-4 font-normal text-sm">
          <li className="ml-4">
            You have the right to access, update, or
            delete your personal data.
          </li>
          <li className="ml-4">
            You can opt out of certain data uses, such
            as receiving marketing communications.
          </li>
          <li className="ml-4">
            If you are a team member invited to a
            campaign, you may choose to accept or
            decline the invitation to join.
          </li>
        </ol>
      </div>

      <div className='mt-[17px]'>
        <h1 className='font-boldmt-[16px] mb-[10px] text-xl font-bold'>Data Security</h1>
        <p className='font-normal text-sm'>We implement appropriate technical and
          organizational measures to protect your
          personal data from unauthorized access, use,
          or disclosure. However, no system is entirely
          secure, and we cannot guarantee the absolute
          security of your information.</p>
      </div>
      <div className='mt-[17px]'>
        <h1 className='font-boldmt-[16px] mb-[10px] text-xl font-bold'>Changes to the Privacy and Policy</h1>
        <p className='font-normal text-sm'>We may update this Privacy Policy from time
          to time. We will notify users of significant
          changes, but it is your responsibility to review
          the policy periodically.</p>
      </div>
      <div className='mt-[17px]'>
        <h1 className='font-boldmt-[16px] mb-[10px] text-xl font-bold'>Contact Information</h1>
        <p className='font-normal text-sm'>If you have any questions or concerns about
          this Privacy Policy, please contact us at
          <span className='font-bold'> support@peepowatch.com.</span></p>
      </div>


    </div>
  );
}

export default PrivacyPolicyPage;
