import React, { useEffect, useState } from "react";
import { IoSunnyOutline, IoMoon } from "react-icons/io5";
import { FaBars } from "react-icons/fa";
import { FaXmark } from "react-icons/fa6";
import "./Navbar.css";

function Navbar() {
    // 1. Name match kiya: isMenuActive -> setIsMenuActive
    const [isMenuActive, setIsMenuActive] = useState(false);
    const [theme, setTheme] = useState("dark");

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
    }, [theme]);

    const toggleTheme = (e) => {
        e.preventDefault(); // Page jump nahi hoga
        setTheme(prev => (prev === "dark" ? 'light' : "dark"));
    }

    const toggleMenu = (e) => {
        e.preventDefault();
        setIsMenuActive(!isMenuActive); 
    }

    return (
        <header>
            <nav className="flex between wrapper navbar">
                <a href="/" className="logo">
                    <span>c</span>chetan.
                </a>
                
                {/* Desktop Menu */}
                <ul className="flex gap-2 desktop-menu">
                    <li><a href="#home" className="link">Home</a></li>
                    <li><a href="#services" className="link">Services</a></li>
                    <li><a href="#about" className="link">About</a></li>
                    <li><a href="#projects" className="link">Project</a></li> {/* Spelling Fixed */}
                    <li><a href="#contact" className="link">Contact me</a></li>
                </ul>

                <div className="flex gap-2 nav-action">
                    {/* Button use karna behtar hai */}
                    <button className="icon-container border-inverse" onClick={toggleTheme}>
                        {theme === "dark" ? <IoSunnyOutline /> : <IoMoon />}
                    </button>
                    
                    <a href="#contact" className="btn">let's talk</a>
                    
                    <button className="hamburger" onClick={toggleMenu}>
                        {isMenuActive ? <FaXmark /> : <FaBars />}
                    </button>
                </div>

                {/* Mobile Menu - null ki jagah empty string "" */}
                <ul className={`mobile-menu ${isMenuActive ? "mobile-menu-action" : ""}`}>
                    <li><a href="#home" className="link" onClick={() => setIsMenuActive(false)}>home</a></li>
                    <li><a href="#services" className="link" onClick={() => setIsMenuActive(false)}>services</a></li>
                    <li><a href="#about" className="link" onClick={() => setIsMenuActive(false)}>about</a></li>
                    <li><a href="#projects" className="link" onClick={() => setIsMenuActive(false)}>project</a></li>
                    <li><a href="#contact" className="link" onClick={() => setIsMenuActive(false)}>Contact me</a></li>
                </ul>
            </nav>
        </header>
    );
}

export default Navbar;