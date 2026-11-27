import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import "../assets/Style/hero.css";
import img1 from '../assets/Image/hero1.png';
import img2 from '../assets/Image/hero2.png';
import img3 from '../assets/Image/hero3.png';
import img4 from '../assets/Image/hero4.png';
import img5 from '../assets/Image/hero5.png';
import img6 from '../assets/Image/hero6.png';
import img7 from '../assets/Image/hero7.png';
import img8 from '../assets/Image/stand.png';

function Hero() {
  // AOS start (once = oru thadava mattum animate aagum)
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <>
      <section className="hero">
        {/* ---------- LEFT SIDE ---------- */}

        {/* Palm plant - left bottom, half screen ku veliya */}
        <img
          src={img4}
          alt="palm plant"
          className="hero-img hero4"
          data-aos="fade-up"
        />

        {/* Tall shelf - plant pakkathula */}
        <img
          src={img5}
          alt="tall shelf"
          className="hero-img hero5"
          data-aos="fade-up"
          data-aos-delay="150"
        />

        {/* ---------- CENTER ---------- */}

        <div className="hero-content">
          <h1 className="hero-title" data-aos="fade-up">
            Make Your House Feel Like Home
          </h1>

          <p className="hero-text" data-aos="fade-up" data-aos-delay="150">
            Beautiful furniture and decor pieces, picked to bring comfort
            and style into every room.
          </p>

          <h3 className="hero-slogan" data-aos="fade-up" data-aos-delay="300">
            Where comfort meets style.
          </h3>

          <NavLink
            to="/products"
            className="hero-btn"
            data-aos="fade-up"
            data-aos-delay="450"
          >
            Shop Now
          </NavLink>
        </div>

        {/* Sofa - half hero ku ulla, half keela */}
        <div className="sofa-box">
          <img
            src={img3}
            alt="sofa"
            className="sofa-img"
            data-aos="fade-up"
            data-aos-delay="300"
          />
        </div>

        {/* ---------- RIGHT SIDE ---------- */}

        {/* Wall cubes - navbar ku keela otti */}
        <img
          src={img7}
          alt="wall shelf"
          className="hero-img hero7"
          data-aos="fade-down"
          data-aos-delay="200"
        />

        {/* Sideboard with vases - hero keela otti */}
        <img
          src={img6}
          alt="sideboard"
          className="hero-img hero6"
          data-aos="fade-up"
          data-aos-delay="200"
        />

        {/* Wooden stand - right edge la half screen ku veliya */}
        <img
          src={img8}
          alt="wooden stand"
          className="hero-img hero8"
          data-aos="fade-up"
        />

        {/* Dry flower vases - stand mela */}
        <img
          src={img1}
          alt="dry flower vases"
          className="hero-img hero1"
          data-aos="fade-down"
          data-aos-delay="300"
        />

        {/* Navy vase - keela otti */}
        <img
          src={img2}
          alt="navy vase"
          className="hero-img hero2"
          data-aos="fade-up"
          data-aos-delay="300"
        />
      </section>
    </>
  );
}

export default Hero;