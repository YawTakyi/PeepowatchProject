// import React from 'react';
// import Footer from '../../components/Footer';
// import 'bootstrap/dist/css/bootstrap.min.css';

// const HowItWorksPage = () => {
//   return (
//     <div className="container mt-5">
//       <h1>How It Works</h1>
//       <p>Our crowdfunding platform makes it easy for you to raise funds for your cause or project. Here's how it works:</p>
//       <ol>
//         <li>Set up your campaign by creating a compelling story and setting a fundraising goal.</li>
//         <li>Share your campaign with friends, family, and supporters through social media, email, and other channels.</li>
//         <li>Receive donations from supporters who believe in your cause and want to help you reach your goal.</li>
//         <li>Track the progress of your campaign and communicate with your supporters to keep them updated.</li>
//         <li>Once your campaign reaches its goal or deadline, withdraw the funds and use them to make a positive impact.</li>
//       </ol>
//       <Footer />
//     </div>
//   );
// }

// export default HowItWorksPage;


import React from "react";
import login from '../../images/LOGIN.png'
import createcampaign from '../../images/createcampaign.png'
import livedonations from '../../images/livedonations.png'
import managecampaigns from '../../images/managecampaigns.png'
import withdraw from '../../images/withdraw.png'
import patron from '../../images/patron.png'
import transparency from '../../images/transparency.png'
import invite from '../../images/howinvite.png'
import security from '../../images/security.png'
import securepay from '../../images/securepay.png'
import support from '../../images/support.png'

const HowItWorks = () => {
  const steps = [
    {
      id: 1,
      title: "Sign up / Login",
      description:
        "To get started on Peepowatch, you need to create an account or log in with your email and password. If you already have an account, simply log in.",
      image:login,
    },
    {
      id: 2,
      title: "Create a campaign",
      description:
        "Once logged in, you can create a new campaign by clicking on 'Create Campaign' in the menu. You need to add a title, description, and target amount.",
      image: createcampaign,
    },
    {
      id: 3,
      title: "Receive contributions",
      description:
        "After creating a campaign, you can share the campaign link to receive contributions from supporters to fund your cause.",
      image: livedonations,
    },
    {
      id: 4,
      title: "Manage your campaign",
      description:
        "You can manage contributions, track progress, and add team members to help you run the campaign efficiently.",
      image: managecampaigns,
    },
    {
      id: 5,
      title: "Make withdrawals",
      description:
        "Once the campaign reaches its target, you can withdraw the funds securely and efficiently.",
      image: withdraw,
    },
    {
      id: 6,
      title: "Patron campaigns",
      description:
        "These campaigns allow patrons to contribute a one-time or recurring amount to support a cause.",
      image: patron,
    },
    {
      id: 7,
      title: "Public transparency",
      description:
        "All campaigns and fund usage are publicly viewable, ensuring transparency and trust.",
      image: transparency,
    },
    {
      id: 8,
      title: "Invite team members",
      description:
        "Invite others to help manage your campaign. Team members can share the workload.",
      image: invite,
    },
    {
      id: 9,
      title: "Perform actions after login",
      description:
        "To manage or contribute to campaigns, users must log in, ensuring transparency and secure actions.",
      image: security,
    },
    {
      id: 10,
      title: "Secure transactions",
      description:
        "All donations and information are secured with encryption, ensuring safe and trusted transactions.",
      image: securepay,
    },
    {
      id: 11,
      title: "Support and contact",
      description:
        "For support, you can contact our team via support@peepowatch.com to resolve issues quickly.",
      image: support,
    },
  ];

  return (
    <div className=' pt-[106px] pb-[191px] px-[39px] md:px-[60px] lg:px-[67px]  xl:px-[102px] lg:pt-[114px]  xl:pt-[124px]'>

      <h1 className="text-mxl md:text-huge font-bold text-start mb-[38px] md:mb-[44px]">
        How Peepowatch Works
      </h1>
      <div className="relative flex flex-col items-start border-l-2 border-[#D9D9D9] ">
        {steps.map((step, index) => (
          <div
            key={step.id}
            className="relative mb-10 flex flex-col md:flex-row items-start md:items-center md:gap-8 w-full"
          >
            {/* Step Indicator */}
            <div className="absolute -left-4 top-0 bg-peepgreen text-lg text-white w-[30px] h-[30px] flex items-center justify-center font-bold rounded-full">
              {index + 1}
            </div>

            {/* Step Image */}
            <div className="w-full md:w-1/2">
              <img
                src={step.image}
                alt={`Step ${step.id}`}
                className="w-[140px] h-[104px] lg:h-[151px] object-contain ml-[28px] md:ml-[67px]"
              />
            </div>

            {/* Step Content */}
            <div className="mt-[11px] md:mt-0 md:w-3/4 px-[42px] md:px-[59px]">
              <h2 className="text-sm  font-bold  mb-[13px]">
                {step.title}
              </h2>
              <p className=" text-base md:text-sm font-normal ">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HowItWorks;
