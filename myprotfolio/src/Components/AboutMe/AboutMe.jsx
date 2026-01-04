import React from 'react'
import AboutImage from '../../assets/about.png'
import cv from '../../assets/Chetan cv 2025.pdf'
import './AboutMe.css'


const AboutMe = () => {
  return (
    <section>
      <div className='flex gap-5 wrapper p-block-9 border-btm'>
        <div className='about-image'>
          <img src={AboutImage} />

        </div>
        <div className='about-content'>
          {/* <span className='sub-text overlay-text'datatype='About me'></span> */}
          <h2><span className='green-text'>Chetan</span></h2>
          <p className='para'>Passionate front-end developer with expertise in HTML, CSS, JavaScript, and React, dedicated to building responsive, user-centric web applications. I thrive on transforming com.</p>
          <div className='flex gap-2 m-block-3'>
            <div>
              <h6>3+</h6>
              <p>porject completed</p>
            </div>

            
          </div>
          <a href={cv} download="my cv " className="btn" >download cv</a>
        </div>
      </div>
    </section>


  )
}

export default AboutMe;
