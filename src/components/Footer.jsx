import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <hr className="footer-divider" />
      <div className="footer-grid">

        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#studio">Studio</a></li>
            <li><a href="#services">Service</a></li>
            <li><a href="#blog">Blog</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Terms &amp; Policies</h4>
          <ul>
            <li><a href="/privacy-policy">Privacy Policy</a></li>
            <li><a href="/terms">Terms &amp; Conditions</a></li>
            <li><a href="/explore">Explore</a></li>
            <li><a href="/accessibility">Accesibility</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Follow Us</h4>
          <ul>
            <li><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a></li>
            <li><a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a href="https://youtube.com" target="_blank" rel="noreferrer">Youtube</a></li>
            <li><a href="https://twitter.com" target="_blank" rel="noreferrer">Twitter</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Terms &amp; Policies</h4>
          <address>
            <p>1498w Fluton ste, STE<br/>2D Chicago, IL 63867.</p>
            <p>(123) 456789000</p>
            <p>info@elementum.com</p>
          </address>
        </div>

      </div>
      <p className="footer-copy">©2023 Elementum. All rights reserved</p>
    </footer>
  );
};

export default Footer;