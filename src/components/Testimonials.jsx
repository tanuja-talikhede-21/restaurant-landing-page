import React from 'react'
import profileImage from '../assets/john-doe-image.png'
import { AiFillStar } from "react-icons/ai";

const Testimonials = () => {
    return (
        <div className="work-section-container" id='testimonial'>
            <div className="work-section-top">
                <p className="primary-subheading">Testimonial</p>
                <h1 className="primary-heading">What they are saying</h1>
                <p className="primary-text">
                    Lorem ipsum dolor sit amet consectetur. Non tincidunt magna non et elit. Dolor turpis molestie dui magnis facilisis at fringilla quam.
                </p>
            </div>
            <div className="testimonials-section-bottom">
                <img src={profileImage} alt="" />
                <p>
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Iure, dolorem? Aliquid nihil iusto itaque ipsum laboriosam.
                </p>
                <div className="testimonials-star">
                    <AiFillStar />
                    <AiFillStar />
                    <AiFillStar />
                    <AiFillStar />
                    <AiFillStar />
                </div>
                <h2>John Doe</h2>
            </div>
        </div>
    )
}

export default Testimonials
