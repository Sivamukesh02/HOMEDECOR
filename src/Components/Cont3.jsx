import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import "../assets/Style/cont3.css";

import design1 from '../assets/Image/flowerstand.png';
import design2 from '../assets/Image/peacock2.png';
import design3 from '../assets/Image/sof.png';
import design4 from '../assets/Image/wallbag.png';
import design5 from '../assets/Image/wallbird.png';
import design6 from '../assets/Image/wallflower.png';
import img2 from '../assets/Image/hero1.png';

function Cont3() {
  // AOS start
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <>
      {/* ---------- SECTION 1 : Wall design scene ---------- */}
      <h1 className="Wall-Sec">Wall Styling</h1>
      <section className="wall-section">
        {/* Left top - mela irundhu thongum bag */}
        <img
          src={design4}
          alt="hanging wall shelf"
          className="wall-img wall-bag"
          data-aos="fade-down"
        />

        {/* Bag pakkathula wall birds */}
        <img
          src={design5}
          alt="wall birds"
          className="wall-img wall-bird"
          data-aos="fade-down"
          data-aos-delay="150"
        />

        {/* Right top - mela irundhu thongum flower basket */}
        <img
          src={design6}
          alt="hanging flower basket"
          className="wall-img wall-flower"
          data-aos="fade-down"
          data-aos-delay="300"
        />

        {/* Center - peacock (sofa mela) */}
        <div className="wall-peacock-box">
          <img
            src={design2}
            alt="peacock wall art"
            className="wall-peacock-img"
            data-aos="fade-up"
            data-aos-delay="200"
          />
        </div>

        {/* Left bottom - flower stand */}
        <img
          src={design1}
          alt="flower stand"
          className="wall-img wall-stand-left"
          data-aos="fade-up"
          data-aos-delay="300"
        />

        {/* Right bottom - flower stand */}
        <img
          src={design1}
          alt="flower stand"
          className="wall-img wall-stand-right"
          data-aos="fade-up"
          data-aos-delay="300"
        />

        {/* Center bottom - sofa (tharai la) */}
        <div className="wall-sofa-box">
          <img
            src={design3}
            alt="sofa"
            className="wall-sofa-img"
            data-aos="fade-up"
          />
        </div>
      </section>

      {/* ---------- SECTION 2 : Promo box ---------- */}
      <section className="promo-section">
        <div className="promo-box">
          {/* Left side - navy vase */}
          <img
            src={img2}
            alt="navy vase"
            className="promo-vase"
            data-aos="fade-up"
          />

          {/* Content */}
          <div className="promo-content">
            <h2 className="promo-slogan" data-aos="fade-up">
              Give Your Home a Fresh New Look
            </h2>

            <p className="promo-text" data-aos="fade-up" data-aos-delay="150">
              Explore our latest decor collection and bring comfort, colour
              and style into every corner of your home.
            </p>

            <NavLink
              to="/products"
              className="promo-btn"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              Shop Now
            </NavLink>
          </div>
        </div>
      </section>
    </>
  );
}

export default Cont3;