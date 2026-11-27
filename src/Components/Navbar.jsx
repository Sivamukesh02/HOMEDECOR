import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import "../assets/Style/navbar.css";

function Navbar() {
  // AOS start pannrom (once = oru thadava mattum animate aagum)
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <>
      <nav className="navbar">
        {/* Logo / Heading */}
        <h1 className="navbar-logo" data-aos="fade-down">
          HOMELUX
        </h1>

        {/* Links */}
        <ul className="navbar-links" data-aos="fade-down" data-aos-delay="150">
          <li>
            <NavLink to="/" className="nav-link">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/products" className="nav-link">
              Products
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className="nav-link">
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className="nav-link">
              Contact
            </NavLink>
          </li>
        </ul>

        {/* Login button */}
        <NavLink
          to="/login"
          className="login-btn"
          data-aos="fade-down"
          data-aos-delay="300"
        >
          Login
        </NavLink>
      </nav>
    </>
  );
}

export default Navbar;