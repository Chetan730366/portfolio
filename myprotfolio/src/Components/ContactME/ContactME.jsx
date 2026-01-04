

import React from "react";
import './ContactME.css';
import { FaFacebookF, FaXTwitter, FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa6";

const ContactME = () => {
    return (
        <section>
            <div className="wrapper p-block-9">
                <div className="text-center">
                    {/* <span className="sub-text overlay-text middle" datatype="Contact Me">Contact Me</span> */}
                    <h2>
                        let's Talk for<span className="green-text"> your<br />Next Project</span>
                    </h2>
                </div>
                <div className="flex gap-5 mt-5 streatch">
                    <form >
                        <div className="flex gap-2">
                            <div className="input-container">
                                <label htmlFor="name">Your Name*</label>
                                <input type="text" name="name" id="name" required autoComplete="off" placeholder="Ex: jons do" className="input-field" />
                            </div>
                            <div className="input-container">
                                <label htmlFor="Email">Email*</label>
                                <input type="text" name="Email" id="Email" required autoComplete="off" placeholder="Ex:jondo@gmail.com" className="input-field"></input>
                            </div>
                        </div>
                        <div className="flex gap-2 mt-1">
                            <div className="input-container">
                                <label htmlFor="Phone">Phone*</label>
                                <input type="tel" name="Phone" id="Phone" required autoComplete="off" placeholder="Enter phone Number" className="input-field" />
                            </div>
                            <div className="input-container">
                                <label htmlFor="country">Country*</label><br />
                                <select name="country" id="country" defaultValue="select" className="input-field select">
                                    <option disabled value="select">select</option>
                                    <option value="Canda">canda</option>
                                    <option value="UAE">UAE</option>
                                    <option value="Australia">Australia</option>
                                    <option value="India">India</option>
                                    <option value="Germany">Germany</option>
                                </select>

                            </div>
                        </div>
                        <div className="flex gap-2 mt-1">
                            <div className="input-container">
                                <label htmlFor="want ">budget Range(USD)*</label><br />
                                <select name="want" id="want" defaultValue="select" className="input-field select">
                                    <option disabled value="select">select</option>
                                    <option value="Canda">$100-$500</option>
                                    <option value="UAE">$500-$1000</option>
                                    <option value="Australia">$1000+</option>

                                </select>
                            </div>
                            <div className="input-container">
                                <label htmlFor="want "> I 'm insterded*</label><br />
                                <select name="want" id="want" defaultValue="select" className="input-field select">
                                    <option disabled value="select">select</option>
                                    <option value="Canda">Web Design</option>
                                    <option value="UAE">UI/UX Design</option>
                                    <option value="Australia">wordpress</option>
                                </select>
                            </div>
                        </div>
                        <div className="mt-1">
                            <label htmlFor="message ">Your Message*</label>
                            <textarea type="message" name="message" id="message" required autoComplete="off" placeholder="Enter your message" className="input-field" rows={9} ></textarea>
                        </div>
                        <div className="mt-1">
                            <a href="#" className="btn">sent message</a>
                        </div>
                    </form>
                    <div className="info">
                        <div className="detail gap-4">
                            <div>
                                <h6>Address</h6>
                                <p>Lajpat nagar-1<br />New Delhi</p>
                            </div>
                            <div>
                                <h6>Contact</h6>
                                <p>Phone:7303662463<br />Email:chetan@gmail.com</p>
                            </div>
                            <div>
                                <h6>Time</h6>
                                <p>monday-saturday:10.00 - 07:00<br />
                                    saturday-sunday:10-07 - off</p>
                            </div>
                        </div>
                        <div className="bg-header rounded-b">
                            <h5>stay connected</h5>
                            <div className="flex gap-1 mt-2">
                                <a href="https://www.facebook.com/profile.php?id=100010088502101" className="icon-container black-inverse">
                                    <FaFacebookF />
                                </a>
                                <a href="https://x.com/chetan730366" className="icon-container black-inverse">
                                    <FaXTwitter />

                                </a>
                                <a href="https://www.instagram.com/chetan_webdevelop?igsh=MWQ5Yzl5ZHVrc2xoeg==" className="icon-container black-inverse">
                                    <FaInstagram />
                                </a>
                                <a href="https://www.linkedin.com/in/chetan-kumar-402804229?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" className="icon-container black-inverse">
                                    <FaLinkedin />
                                </a>
                                <a href="https://github.com/Chetan730366/Chetan730366.git" className="icon-container black-inverse">
                                    <FaGithub />
                                </a>

                            </div>
                        </div>

                    </div>
                </div>

            </div>



        </section >
    )
}
export default ContactME;