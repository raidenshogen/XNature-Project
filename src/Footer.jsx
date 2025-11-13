import React from 'react';
import './Footer.css'
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      {/* Map Section */}
      <div className="footer-section">
        <h3>Our Location</h3>
        <iframe
          title="Location Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.756945489771!2d-73.99185292404245!3d40.74116897139144!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a3f81d54b3%3A0x3f7d0e0c8b7c8e4b!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1699892468687!5m2!1sen!2sus"
          width="100%"
          height="200"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      {/* Summary of Sections */}
      <div className="footer-section">
        <h3>Quick Links</h3>
        <ul className="footer-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">Nature Lanzzdscape</a></li>
          <li><a href="#services">About Us</a></li>
          <li><a href="#portfolio">Portfolio</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </div>

      {/* Copyright Notice */}
      <div className="footer-copyright">
        <p>&copy; {currentYear} YourWebsiteName. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;