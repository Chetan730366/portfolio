import React from "react";
import HeroImage from '../../assets/hero-image.png'
import cv from '../../assets/chetan cv 2025.pdf'

import './Hero.css'

const Hero = () => {
    return (
        <section>
            <div className="hero-section flex wrapper gap-4">
                <div className="hero-content">
                    <span className="sub-text">hello there ! </span>
                    <h1>
                        <span className="green-text">I'm chetan </span>
                        <br />Front-end developer
                    </h1>
                    <p className="para">
                        I am actively looking for internships, freelance opportunities, or entry-level roles where I can grow as a developer. Let’s connect!</p>
                    <div className='flex gap-2'>
                        <a href="#" className="btn"> view my works </a>
                        <a href={cv} download={"my cv"} className="btn border-btn">download cv</a>
                    </div>


                </div>
                <div className="hero-image">
                    <img src={HeroImage} />
                </div>
            </div>
        </section >
    );
}
export default Hero;