import React, { useEffect, useRef } from 'react';
import { FacebookShareButton, WhatsappShareButton, TwitterShareButton } from 'react-share';
import { FaLink } from 'react-icons/fa';
import Twitter from "../../assets/twitter.png";
import Facebook from "../../assets/facebook.png";
import Whatsapp from "../../assets/whatsapp.png";
import copy from '../../images/copy.svg'

const ShareButton = ({ platform, url, title, image, bgColor }) => (
    <div className="relative w-[50px] h-[50px] lg:w-[70px] lg:h-[70px] rounded-full flex items-center justify-center">
        <div className={`${bgColor} w-full h-full rounded-full absolute top-0 left-0 z-0`}></div>
        {platform === 'Facebook' && (
            <FacebookShareButton url={url} quote={title} className="z-10">
                <img src={image} alt={platform} className="w-[22px] h-[22px] lg:w-[32px] lg:h-[32px]" />
            </FacebookShareButton>
        )}
        {platform === 'Whatsapp' && (
            <WhatsappShareButton url={url} title={title} className="z-10">
                <img src={image} alt={platform} className="w-[22px] h-[22px] lg:w-[32px] lg:h-[32px]" />
            </WhatsappShareButton>
        )}
        {platform === 'Twitter' && (
            <TwitterShareButton url={url} title={title} className="z-10">
                <img src={image} alt={platform} className="w-[22px] h-[22px] lg:w-[32px] lg:h-[32px]" />
            </TwitterShareButton>
        )}
    </div>
);

const ShareCampaignModal = ({ show, handleClose, campaignLink, campaignName }) => {
    const modalRef = useRef(null);

    const handleCopyLink = () => {
        navigator.clipboard.writeText(campaignLink)
            .then(() => alert('Campaign link copied to clipboard!'))
            .catch((err) => console.error('Failed to copy text:', err));
    };

    const handleClickOutside = (e) => {
        if (modalRef.current && !modalRef.current.contains(e.target)) {
            handleClose();
        }
    };

    useEffect(() => {
        if (show) {
            document.addEventListener('mousedown', handleClickOutside);
        } else {
            document.removeEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [show]);

    if (!show) return null;

    return (
        <div className="fixed  inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <div
                ref={modalRef}
                className="bg-white rounded-lg w-full max-w-[90%] md:max-w-[500px]  h-fit py-[24px] px-[31px] md:px-[45px] relative"
            >
                <div className="flex justify-between items-center mb-[17px]">
                    <p className="font-bold text-sm lg:text-lg">Share</p>
                    <button
                        onClick={handleClose}
                        className="ml-4 text-peepinput hover:text-gray-700 bg-peepgray p-2 w-[30px] h-[30px] rounded-full hover:bg-gray-300 focus:outline-none flex items-center justify-center"
                    >
                        <svg className="h-[12px] w-[12px]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>
                    </button>
                </div>
                <div className="flex justify-center mb-[31px] gap-[26px] font-normal text-base lg:text-sm text-peepinput">
                    <div className="flex flex-col items-center gap-[6px]">
                        <ShareButton platform="Facebook" url={campaignLink} title={campaignName} image={Facebook} bgColor="bg-[#E4ECF9]" />
                        <span className="">Facebook</span>
                    </div>
                    <div className="flex flex-col items-center gap-[6px]">
                        <ShareButton platform="Whatsapp" url={campaignLink} title={campaignName} image={Whatsapp} bgColor="bg-[#E9F6E1]" />
                        <span className="">Whatsapp</span>
                    </div>
                    <div className="flex flex-col items-center gap-[6px]">
                        <ShareButton platform="Twitter" url={campaignLink} title={campaignName} image={Twitter} bgColor="bg-[#F6F4F4]" />
                        <span className="">X</span>
                    </div>
                </div>

                <div className="">
                    <div className="flex items-center mb-[15px]">
                        <p className="font-bold lg:text-sm">Page Link</p>
                    </div>
                    <div className="relative">
                        <input
                            type="text"
                            value={campaignLink}
                            readOnly
                            className="w-full pl-[11px] pr-9 h-[40px] rounded text-[#AAAAAA] text-base bg-peepgray overflow-hidden text-ellipsis whitespace-nowrap"
                        />
                        <button
                            onClick={handleCopyLink}
                            className="absolute inset-y-0 right-[8px] flex items-center text-peepinput hover:text-gray-700 focus:outline-none"
                        >
                            <img src={copy}  alt={copy} />
                        </button>
                    </div>
                </div>
            </div>

            
            
        </div>

    );
};

export default ShareCampaignModal;
