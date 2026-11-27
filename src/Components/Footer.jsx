import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaPinterestP,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";
import "../assets/Style/footer.css";
import img2 from '../assets/Image/hero2.png';

function Footer() {
  // AOS start
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <>
      <footer className="footer">
        <div className="footer-top">
          {/* Column 1 - Brand */}
          <div className="footer-col" data-aos="fade-up">
            <h2 className="footer-logo">HOMELUX</h2>
            <p className="footer-text">
              Beautiful furniture and decor pieces, picked to bring comfort
              and style into every room.
            </p>

            {/* Social icons */}
            <div className="footer-social">
              <a href="#" className="social-icon">
                <FaFacebookF />
              </a>
              <a href="#" className="social-icon">
                <FaInstagram />
              </a>
              <a href="#" className="social-icon">
                <FaTwitter />
              </a>
              <a href="#" className="social-icon">
                <FaPinterestP />
              </a>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div className="footer-col" data-aos="fade-up" data-aos-delay="150">
            <h3 className="footer-heading">Quick Links</h3>
            <ul className="footer-list">
              <li>
                <NavLink to="/" className="footer-link">
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/products" className="footer-link">
                  Products
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className="footer-link">
                  About
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className="footer-link">
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Column 3 - Services */}
          <div className="footer-col" data-aos="fade-up" data-aos-delay="300">
            <h3 className="footer-heading">Services</h3>
            <ul className="footer-list">
              <li>
                <span className="footer-link">Interior Design</span>
              </li>
              <li>
                <span className="footer-link">Home Delivery</span>
              </li>
              <li>
                <span className="footer-link">Furniture Assembly</span>
              </li>
              <li>
                <span className="footer-link">Free Consultation</span>
              </li>
              <li>
                <span className="footer-link">Return & Exchange</span>
              </li>
            </ul>
          </div>

          {/* Column 4 - Contact */}
          <div className="footer-col" data-aos="fade-up" data-aos-delay="450">
            <h3 className="footer-heading">Contact Us</h3>
            <ul className="footer-list">
              <li className="footer-contact">
                <FaMapMarkerAlt className="contact-icon" />
                <span>12, Main Street, Madurai</span>
              </li>
              <li className="footer-contact">
                <FaPhoneAlt className="contact-icon" />
                <span>+91 98765 43210</span>
              </li>
              <li className="footer-contact">
                <FaEnvelope className="contact-icon" />
                <span>hello@homelux.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom line */}
        <div className="footer-bottom">
          <p>© 2026 HOMELUX. All rights reserved.</p>
        </div>

        {/* Navy vase - footer right bottom la */}
        <img src={img2} alt="navy vase" className="footer-vase" />
      </footer>
    </>
  );
}

export default Footer;