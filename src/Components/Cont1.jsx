import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaTruck, FaBoxOpen, FaUndoAlt, FaHeadset } from "react-icons/fa";
import "../assets/Style/cont1.css";

import cardimage1 from '../assets/Image/headimg1.jpg';
import cardimage2 from '../assets/Image/headimg2.jpg';
import cardimage3 from '../assets/Image/headimg3.jpg';
import cardimage4 from '../assets/Image/headimg4.jpg';

function Cont1() {
  // AOS start
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <>
      {/* ---------- SECTION 1 : 4 image cards (2 x 2) ---------- */}
      <section className="decor-section">
        <div className="decor-grid">
          {/* Card 1 - Hall Decor */}
          <div className="decor-card" data-aos="fade-up">
            <img src={cardimage1} alt="Hall Decor" className="decor-img" />
            <div className="decor-content">
              <h2 className="decor-title">Hall Decor</h2>
              <p className="decor-text">
                Make your living hall warm and welcoming with stylish sofas,
                wall art and soft lighting.
              </p>
              <NavLink to="/products" className="decor-btn">
                Shop Now
              </NavLink>
            </div>
          </div>

          {/* Card 2 - Room Decor */}
          <div className="decor-card" data-aos="fade-up" data-aos-delay="150">
            <img src={cardimage2} alt="Room Decor" className="decor-img" />
            <div className="decor-content">
              <h2 className="decor-title">Room Decor</h2>
              <p className="decor-text">
                Turn your bedroom into a calm, cozy space with beds, lamps and
                soft furnishings.
              </p>
              <NavLink to="/products" className="decor-btn">
                Shop Now
              </NavLink>
            </div>
          </div>

          {/* Card 3 - Wall Decor */}
          <div className="decor-card" data-aos="fade-up">
            <img src={cardimage3} alt="Wall Decor" className="decor-img" />
            <div className="decor-content">
              <h2 className="decor-title">Wall Decor</h2>
              <p className="decor-text">
                Give your plain walls a new life with frames, shelves and
                eye-catching wall pieces.
              </p>
              <NavLink to="/products" className="decor-btn">
                Shop Now
              </NavLink>
            </div>
          </div>

          {/* Card 4 - Washroom Decor */}
          <div className="decor-card" data-aos="fade-up" data-aos-delay="150">
            <img src={cardimage4} alt="Washroom Decor" className="decor-img" />
            <div className="decor-content">
              <h2 className="decor-title">Washroom Decor</h2>
              <p className="decor-text">
                Bring a fresh, clean look to your washroom with neat storage
                and simple accessories.
              </p>
              <NavLink to="/products" className="decor-btn">
                Shop Now
              </NavLink>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- SECTION 2 : 4 icons (delivery) ---------- */}
      <section className="feature-section">
        <div className="feature-grid">
          {/* Icon 1 */}
          <div className="feature-item" data-aos="fade-up">
            <div className="feature-icon">
              <FaTruck />
            </div>
            <h3 className="feature-title">Free Delivery</h3>
            <p className="feature-text">
              Free doorstep delivery on all orders above<span style={{ fontFamily:"none"}}> ₹5,000.</span>
            </p>
          </div>

          {/* Icon 2 */}
          <div className="feature-item" data-aos="fade-up" data-aos-delay="150">
            <div className="feature-icon">
              <FaBoxOpen />
            </div>
            <h3 className="feature-title">Safe Packaging</h3>
            <p className="feature-text">
              Every item is packed with care, so it reaches you without a
              scratch.
            </p>
          </div>

          {/* Icon 3 */}
          <div className="feature-item" data-aos="fade-up" data-aos-delay="300">
            <div className="feature-icon">
              <FaUndoAlt />
            </div>
            <h3 className="feature-title">Easy Returns</h3>
            <p className="feature-text">
              Not happy with it? Return or exchange within 7 days.
            </p>
          </div>

          {/* Icon 4 */}
          <div className="feature-item" data-aos="fade-up" data-aos-delay="450">
            <div className="feature-icon">
              <FaHeadset />
            </div>
            <h3 className="feature-title"><span style={{ fontFamily:"none"}}>24/7</span>Support</h3>
            <p className="feature-text">
              Our team is always ready to help with your order and delivery.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Cont1;