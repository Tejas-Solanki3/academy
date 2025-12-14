import React from "react";
import '../css/landing.css';
import Logo from '../assets/logo.png';

/* search bar component */


const Navbar = () => {
    return (
        <div className="flex">
        <div className="landing-navbar">
            <div className="landing-nav-links">
                <a href="/about">Explore</a>
                <input type="text" placeholder="Search.."></input>
                <img src={Logo} alt="Logo" className="landing-logo"/>
                <a href="/contact">Contact</a>
                <a href="#login">Login</a>
                <button className="btn-primary">Sign Up</button>
            </div>
        </div>
        </div>

    )
}

export default Navbar;