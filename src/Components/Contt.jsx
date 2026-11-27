import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FaUser,
  FaEnvelope,
  FaPhoneAlt,
  FaPen,
  FaRegCommentDots,
  FaPaperPlane,
  FaCheckCircle,
} from "react-icons/fa";
import "../assets/Style/contact.css";

import img1 from '../assets/Image/hero1.png';
import img4 from '../assets/Image/hero4.png';
import img5 from '../assets/Image/hero5.png';

function Contt() {
  // Message anuppiyachu nu kaatta
  const [sent, setSent] = useState(false);

  // AOS start
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  // Form submit
  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
    e.target.reset();

    // 4 second kalichu message maraiyum
    setTimeout(() => {
      setSent(false);
    }, 4000);
  }

  return (
    <>
      <div className="contact-page">
        {/* Main heading - full width lilac strip */}
        <h1 className="contact-heading">Contact Us</h1>

        {/* ---------- SECTION 1 : Decor set + Form ---------- */}
        <section className="contact-section">
          <div className="contact-box">
            {/* Left side - hero4 + hero1 set */}
            <div className="contact-decor" data-aos="fade-up">
              <img src={img4} alt="palm plant" className="contact-palm" />
            </div>

            {/* Right side - Form */}
            <div className="contact-form-area" data-aos="fade-up" data-aos-delay="150">
              <h2 className="contact-title">Get In Touch</h2>
              <p className="contact-sub">
                Have a question about our products or your order? Send us a
                message and we will get back to you soon.
              </p>

              <form className="contact-form" onSubmit={handleSubmit}>
                {/* Name */}
                <div className="contact-field">
                  <FaUser className="field-icon" />
                  <input type="text" placeholder="Your Name" required />
                </div>

                {/* Email */}
                <div className="contact-field">
                  <FaEnvelope className="field-icon" />
                  <input type="email" placeholder="Your Email" required />
                </div>

                {/* Phone */}
                <div className="contact-field">
                  <FaPhoneAlt className="field-icon" />
                  <input type="tel" placeholder="Phone Number" required />
                </div>

                {/* Subject */}
                <div className="contact-field">
                  <FaPen className="field-icon" />
                  <input type="text" placeholder="Subject" required />
                </div>

                {/* Message */}
                <div className="contact-field contact-field-area">
                  <FaRegCommentDots className="field-icon" />
                  <textarea placeholder="Your Message" rows="5" required></textarea>
                </div>

                {/* Button */}
                <button type="submit" className="contact-btn">
                  <FaPaperPlane />
                  <span>Send Message</span>
                </button>

                {/* Success message */}
                {sent && (
                  <p className="contact-success">
                    <FaCheckCircle />
                    <span>Thank you! Your message has been sent.</span>
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>

        {/* ---------- SECTION 2 : Shop Now box ---------- */}
        <section className="cta-section">
          <div className="cta-box">
            <div className="cta-content">
              <h2 className="cta-slogan" data-aos="fade-up">
                Make Every Corner of Your Home Special
              </h2>

              <p className="cta-text" data-aos="fade-up" data-aos-delay="150">
                Find decor pieces that match your style and bring a fresh,
                warm look to your home.
              </p>

              <NavLink
                to="/products"
                className="cta-btn"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                Shop Now
              </NavLink>
            </div>

            {/* Right side image */}
            <img
              src={img1}
              alt="tall shelf"
              className="cta-img"
              data-aos="fade-up"
            />
          </div>
        </section>
      </div>
    </>
  );
}

export default Contt;