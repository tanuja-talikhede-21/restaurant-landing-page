import React from 'react'
import backgroundImage from '../assets/about-background.png'
import dishImage from '../assets/about-background-image.png'
import { FaPlayCircle } from "react-icons/fa";
const About = () => {
    return (
        <div className="about-section-container" id='about'>
            <div className="about-background-image-container">
                <img src={backgroundImage} alt="" />
            </div>
            <div className="about-section-image-container">
                <img src={dishImage} alt="" />
            </div>
            <div className="about-section-text-cotainers">
                <p className="primary-subheading">About</p>
                <h1 className="primary-heading">
                    Food Is An Important Part Of A Balanced Diet
                </h1>
                <p className="primary-text">
                    Lorem ipsum dolor sit amet consectetur. Non tincidunt magna non et elit. Dolor turpis molestie dui magnis facilisis at fringilla quam.
                </p>
                <p className="primary-text">
                    Non tincidunt magna non et elit. Dolor turpis molestie dui magnis facilisis at fringilla quam.
                </p>
                <div className="about-buttons-container">
                    <button className='secondary-button'>Learn More</button>
                    <button className='watch-video'>
                        <FaPlayCircle /> Watch Video
                    </button>
                </div>
            </div>
        </div>
    )
}

export default About
