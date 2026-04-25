import React from 'react'
import logo from '../assets/Logo.svg'
import { FaTwitter } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";

const Footer = () => {
    return (
        <div className='footer-section-wrapper' id='footer'>
            <div className="footer-section-one">
                <div className="footer-logo">
                    <img src={logo} alt="" />
                </div>
                <div className="footer-icons">
                    <FaTwitter />
                    <FaLinkedin />
                    <FaYoutube />
                    <FaFacebook />
                </div>
            </div>
            <div className="footer-section-two">
                <div className="footer-section-col">
                    <span>Qualtiy</span>
                    <span>Help</span>
                    <span>Share</span>
                    <span>carrers</span>
                    <span>Testimonials</span>
                    <span>Work</span>
                </div>
                <div className="footer-section-col">
                    <span>244-5333-7783</span>
                    <span>hello@food.com</span>
                    <span>press@food.com</span>
                    <span>contact@food.com</span>
                </div>
                <div className="footer-section-col">
                    <span>Terms & conditions</span>
                    <span>Privacy Policy</span>
                </div>
            </div>
        </div>
    )
}

export default Footer
