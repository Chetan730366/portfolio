import React from 'react'
import './Footer.css'
import { FaFacebookF, FaXTwitter, FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa6";
import { FaPaperPlane } from "react-icons/fa";



const Footer = () => {
    return (
        <>
            <div className="wrapper">
                <div className='flex between border-btm p-block-2 gap-4'>
                    <h2>Let's  <span className='green-text'>Connect</span> there </h2>
                    <a href='#' className='btn self-end'>Hire Me Now</a>
                </div>
                <div className='p-block-7 flex flex-start gap-2'>
                    <div className="footer-wrapper">
                        <a href="#" className="logo">
                            <span>c</span>chetan.
                        </a>
                        <p className='mt-2'>
                            refers to the part of a website or application that the user directly interacts
                        </p>
                        <div>
                            <div className="flex gap-1 mt-2 ">
                                <a href="#" className="icon-container green-inverse">
                                    <FaFacebookF />
                                </a>
                                <a href="#" className="icon-container green-inverse">
                                    <FaXTwitter />

                                </a>
                                <a href="#" className="icon-container green-inverse">
                                    <FaInstagram />
                                </a>
                                <a href="#" className="icon-container green-inverse">
                                    <FaLinkedin />
                                </a>
                                <a href="#" className="icon-container green-inverse">
                                    <FaGithub />
                                </a>

                            </div>
                        </div>
                    </div>

                    <ul className="footer-wrapper ">
                        <li className='mt-2'>
                            <h6>Navigation</h6>
                        </li>
                        <li className='mt-2'>
                            <a href="#" className="link">Home</a>
                        </li>
                        <li className='mt-2'>
                            <a href="#" className="link">Services</a>
                        </li>
                        <li className='mt-2'>
                            <a href="#" className="link">About</a>
                        </li>
                        <li className='mt-2'>
                            <a href="#" className="link">Porject</a>
                        </li>
                        <li className='mt-2'>
                            <a href="#" className="link">Contact me</a>
                        </li>
                    </ul>
                    <ul className="footer-wrapper">
                        <li className='mt-2'>
                            <h6>Contact</h6>
                        </li>
                        <li className='mt-2'>
                            <a href="#" className="link">8800902118</a>
                        </li>
                        <li className='mt-2'>
                            <a href="#" className="link">github.com/Chetan730366/Chetan730366</a>
                        </li>
                        <li className='mt-2'>
                            <a href="#" className="link">Chetan730366@gmail.com</a>
                        </li>
                        <li className='mt-2'>
                            <a href="#" className="link">lajpat nagar-1</a>
                        </li>
                        <li className='mt-1'>
                            <a href="#" className="link"></a>
                        </li>
                    </ul>
                    <div className='footer-warpper'>
                        <h6>
                            Get the latest information
                        </h6>
                        <div className='footer-input mt-2 flex stretch'>
                            <input type='email' autoComplete='off' placeholder='Email Here' className='email-field'  />
                            <button className='input-btn'>
                                <FaPaperPlane />

                            </button>

                        </div>

                    </div>


                </div>
            </div>
            <div className='copyright flex between'>
                <div className="wrapper flex between">
                    <p>copyright &copy;Chetan. All righ Reserved</p>
                    <p>user Teams & Condition|privacy policy</p>

                </div>
            </div>
        </>


    )
}

export default Footer;
