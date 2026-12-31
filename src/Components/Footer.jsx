
import React from 'react';
import logo from '../assets/Images/logoswp.png';

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="footer-container">

        {/* Logo and Description */}
        <div className="footer-box">
          <a href="#home">
            <img
              src={logo}
              alt="IZA Resorts Logo"
              className="footer-logo"
            />
          </a>

          <p>
            Welcome to our restaurant! Enjoy delicious food,
            fresh ingredients, and the best dining experience.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-box">
          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact Us</a>
        </div>

        {/* Contact Details */}
        <div className="footer-box">
          <h3>Contact Us</h3>

          <p>Email: info@izaresorts.com</p>
          <p>Phone: +92 300 1234567</p>
          <p>Swat KP Pakistan</p>
        </div>

        {/* Social Links */}
        <div className="footer-box">
          <h3>Follow Us</h3>

          <a href="#" target="_blank" rel="noreferrer">Facebook</a>
          <a href="#" target="_blank" rel="noreferrer">Instagram</a>
          <a href="#" target="_blank" rel="noreferrer">YouTube</a>
          <a href="#" target="_blank" rel="noreferrer">Twitter</a>
        </div>

      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>
          &copy; 2027 IZA Resorts. All Rights &reg; Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
