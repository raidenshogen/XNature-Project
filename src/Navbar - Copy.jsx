import React from 'react';
import "./Navbar.css";
import logo from './assets/logo1.png';

function Navbar() {
    const scrollToSection = (sectionId) => {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <>
        <nav className="navbar">
            <div>
                <img className="logo" src={logo} alt="Logo" />
                <h2>X-NATURE</h2>
            </div>
            <ul>
                <li><h4><a href="#" onClick={() => scrollToSection('home')}>Home</a></h4></li>
                <li><h4><a className="nature-btn" href="#" onClick={() => scrollToSection('nature')}>Nature-Landscapes</a></h4></li>
                <li><h4><a href="#" onClick={() => scrollToSection('about')}>About</a></h4></li>
                <li><h4><a href="#" onClick={() => scrollToSection('reserve')}>Reservations</a></h4></li>
                <li><h4 className='contact'><a href="#" onClick={() => scrollToSection('contact')}>Contact Us</a></h4></li>
            </ul>
        </nav>
        </>
    );
}

export default Navbar;