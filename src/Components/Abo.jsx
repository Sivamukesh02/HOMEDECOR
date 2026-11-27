import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import "../assets/Style/about.css";

import aboutimg1 from '../assets/Image/hero6.png';
import aboutimg2 from '../assets/Image/hero7.png';
import aboutimg3 from '../assets/Image/saf2.png';

function Abo() {
  // AOS start
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <>
      <div className="about-page">
        {/* Main heading - full width lilac strip */}
        <h1 className="about-heading">About HOMELUX</h1>

        {/* ---------- Row 1 : image left, content right ---------- */}
        <section className="about-row">
          <div className="about-img-box" data-aos="fade-up">
            <img src={aboutimg1} alt="sofa" className="about-img" />
          </div>

          <div className="about-content" data-aos="fade-up" data-aos-delay="150">
            <h2 className="about-title">Who We Are</h2>
            <p className="about-text">
              HOMELUX is a home decor store built on one simple idea: every
              house deserves to feel like a home. From sofas to wall art, we
              bring together pieces that mix comfort with style.
            </p>
            <p className="about-text">
              Our team picks each product with care, so your home looks
              beautiful without spending a fortune.
            </p>
          </div>
        </section>

        {/* ---------- Row 2 : content left, image right ---------- */}
        <section className="about-row">
          <div className="about-content" data-aos="fade-up">
            <h2 className="about-title">What We Offer</h2>
            <p className="about-text">
              Hall decor, room decor, wall decor and washroom decor, all in
              one place. Cushions, lamps, mirrors, vases, wall pieces and a
              lot more to give every corner its own charm.
            </p>
            <p className="about-text">
              We keep our colours calm and our designs simple, so everything
              we sell fits easily into your space.
            </p>
          </div>

          <div className="about-img-box" data-aos="fade-up" data-aos-delay="150">
            <img src={aboutimg2} alt="peacock wall art" className="about-img" />
          </div>
        </section>

        {/* ---------- Row 3 : image left, content right ---------- */}
        <section className="about-row">
          <div className="about-img-box" data-aos="fade-up">
            <img src={aboutimg3} alt="flower stand" className="about-img" />
          </div>

          <div className="about-content" data-aos="fade-up" data-aos-delay="150">
            <h2 className="about-title">Our Promise</h2>
            <p className="about-text">
              Good quality products, safe packaging and quick delivery to
              your doorstep. If something is not right, our easy return and
              friendly support team are always here to help.
            </p>
            <NavLink to="/products" className="about-btn">
              Shop Now
            </NavLink>
          </div>
        </section>
      </div>
    </>
  );
}

export default Abo;