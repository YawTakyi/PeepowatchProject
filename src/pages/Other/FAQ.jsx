import React, { useState } from 'react';

export default function FAQ() {
    return (
        
        <div className='  pt-[106px] px-[29px] md:px-[44px] lg:px-[67px]  xl:px-[102px] lg:pt-[114px]  xl:pt-[124px] pb-[113px]'>

                <div
                    className="w-full relative h-[151px] md:h-[226px] bg-gradient-to-r from-[#BDFFF3] to-[#33BBC5] flex items-center justify-start">
                    <h1 className="px-[20px] absolute inset-0  pt-[23px] md:px-[47px] md:pb-[67px] text-mxl md:text-xb lg:text-huge font-bold text-left">
                        Frequently Asked <br /> Questions
                    </h1>
                </div>
                <div className="py-[50px] md:py-[52px] grid grid-cols-1 md:grid-cols-2 gap-x-[22px]  gap-y-[18px] lg:gap-x-[20px] xl:gap-x-[43px]  lg:gap-y-[25px]">
                    {/* Left Column */}
                    <div>
                        <Accordion title="What is Peepowatch?"
                            content="Peepowatch is a crowdfunding platform in Ghana that allows users to create campaigns,
receive live donations, and publicly display withdrawals to ensure accountability and
transparency. Users can also set up patron campaigns with a one-time lump sum of money,
which is also displayed live."/>
                        <Accordion title="How do withdrawals work?"
                            content="As a campaign creator, you or any team member with withdrawal privileges can withdraw funds.
Every withdrawal will be displayed publicly with the amount withdrawn, the date, and the reason
for the withdrawal."/>
                        <Accordion title="How do I create a campaign?"
                            content="To create a campaign, you need to sign up for a Peepowatch account. Once logged in, you can
click the &quot;Create Campaign&quot; button and follow the instructions to set up your campaign,
including adding team members if needed."/>
                        <Accordion title="Do I need to log in to view donations and withdrawals?"
                            content="No, you don’t need to log in to view live donations and withdrawals. These are publicly
accessible to promote transparency. However, you do need to sign up or log in to create
campaigns, donate, withdraw funds, or manage campaigns."/>
                        <Accordion title="What is a Patron Campaign?"
                            content="A Patron Campaign allows users or organizations to set up a one-time lump sum donation.
Unlike regular campaigns, there are no live donations for patron campaigns, but any
withdrawals will be displayed publicly to ensure transparency."/>
                        <Accordion title="How do I invite a team member?"
                            content="Once you've created a campaign, you can invite team members by sending them an invitation
via email. The invited member must sign up or log in to Peepowatch before they can join your
campaign and perform any actions."/>
                        <Accordion title="Can I add team members to my campaign?"
                            content="Yes, as a campaign creator, you can add team members to help manage your campaign. You
can also give team members withdrawal privileges, which allow them to withdraw funds from the
campaign."/>
                        <Accordion title="How are donations and withdrawals processed?"
                            content="All donations and withdrawals are processed via an API connected to third-party payment
processors. Peepowatch does not store any payment information directly. The transactions are
handled securely through these external processors."/>
                    </div>

                    {/* Right Column */}
                    <div>
                        <Accordion title="Are donations and withdrawals public?"
                            content="Yes, Peepowatch displays all donations and withdrawals live to ensure accountability and
transparency. This feature is built into the platform so that everyone can see how funds are
managed and used."/>
                        <Accordion title="Can I cancel or refund a donation?"
                            content="Donations made to campaigns are typically non-refundable unless required by law or
specifically stated by Peepowatch. If you have concerns about a donation, please contact us at
support@peepowatch.com."/>
                        <Accordion title="Is there a fee for using Peepowatch?"
                            content="Peepowatch may charge a small processing fee for donations made through the platform.
These fees help cover operational costs, but the exact fee will be detailed during the donation
process."/>
                        <Accordion title="How do I know my funds are secure?"
                            content="Peepowatch uses secure third-party payment processors for all transactions, ensuring that
donations and withdrawals are handled safely. We also display every transaction publicly to
provide full transparency on how funds are being managed."/>
                        <Accordion title="How do I edit or delete my campaign?"
                            content="You can edit your campaign by logging into your account and navigating to your campaign
dashboard. If you want to delete your campaign, please contact support@peepowatch.com for
assistance."/>
                        <Accordion title="What happens if I forget my password?"
                            content="If you forget your password, you can click the &quot;Forgot Password&quot; link on the login page, and we
will send you instructions to reset your password."/>
                        <Accordion title="Can I use Peepowatch outside of Ghana?"
                            content="Peepowatch is primarily targeted at users in Ghana, but we have plans to expand our services
to other African countries and globally. Stay tuned for updates!"/>
                    </div>
                </div>

                <div>
                    <p className='font-bold text-xl mb-[4px]'>Not Satisfied?</p>
                    <p className=' text-sm mb-[28px]'>Have questions or need help with your 
                    campaign? Reach out to us at</p>
                    <button className='flex items-center text-sm  px-[22px] font-bold text-white bg-peepgreen h-[40px] rounded-[5px]'>support@peepowatch.com</button>
                </div>
            </div>

       
    );
}

function Accordion({ title, content }) {
    const [isOpen, setIsOpen] = useState(false);

    const toggleAccordion = () => {
        setIsOpen(!isOpen);
    };

    return (
        <div className="border border-peepmediumgray rounded-[10px] text-sm  mb-[25px]">
            <button
                type="button"
                className="flex justify-between rounded items-center w-full  px-[20px] py-[16px] lg:py-[20px] text-left font-bold "
                onClick={toggleAccordion}
            >
                <span className="font-bold ">{title}</span>
                <svg
                    className={`w-5 h-5 text-peepinput transform shrink-0 ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                </svg>
            </button>
            {isOpen && (
                <div className="p-[20px]">
                    <p className="">{content}</p>
                </div>
            )}
        </div>
    );
}
