import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaStar, FaRegStar, FaQuoteLeft } from "react-icons/fa";
import "../assets/Style/cont2.css";

import decorimg1 from '../assets/Image/dec1.jpg';
import decorimg2 from '../assets/Image/dec2.jpg';
import decorimg3 from '../assets/Image/dec3.jpg';
import decorimg4 from '../assets/Image/dec4.jpg';


function Cont2() {
  // AOS start
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <>
      {/* ---------- SECTION 1 : Decor items (4 cards oru line la) ---------- */}
      <section className="items-section">
        <h2 className="section-title" data-aos="fade-up">
          Decor Items
        </h2>

        <div className="items-grid">
          {/* Card 1 */}
          <div className="item-card" data-aos="fade-up">
            <div className="item-img-box">
              <img src={decorimg1} alt="Ceramic Vase" className="item-img" />
            </div>
            <div className="item-info">
              <h3 className="item-name">Ceramic Vase</h3>
              <p className="item-rate"><span style={{ fontFamily:"none"}}>₹1,499</span></p>
              <p className="item-slogan">Adds charm to every corner.</p>
              <button className="item-btn">Add to Cart</button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="item-card" data-aos="fade-up" data-aos-delay="150">
            <div className="item-img-box">
              <img src={decorimg2} alt="Wall Mirror" className="item-img" />
            </div>
            <div className="item-info">
              <h3 className="item-name">Wall Mirror</h3>
              <p className="item-rate"><span style={{ fontFamily:"none"}}>₹2,999</span></p>
              <p className="item-slogan">Make your room look bigger.</p>
              <button className="item-btn">Add to Cart</button>
            </div>
          </div>

          {/* Card 3 */}
          <div className="item-card" data-aos="fade-up" data-aos-delay="300">
            <div className="item-img-box">
              <img src={decorimg3} alt="Table Lamp" className="item-img" />
            </div>
            <div className="item-info">
              <h3 className="item-name">Table Lamp</h3>
              <p className="item-rate"><span style={{ fontFamily:"none"}}>₹1,899</span></p>
              <p className="item-slogan">Warm light for cozy evenings.</p>
              <button className="item-btn">Add to Cart</button>
            </div>
          </div>

          {/* Card 4 */}
          <div className="item-card" data-aos="fade-up" data-aos-delay="450">
            <div className="item-img-box">
              <img src={decorimg4} alt="Photo Frame Set" className="item-img" />
            </div>
            <div className="item-info">
              <h3 className="item-name">Photo Frame Set</h3>
              <p className="item-rate"><span style={{ fontFamily:"none"}}>₹999</span></p>
              <p className="item-slogan">Keep your memories close.</p>
              <button className="item-btn">Add to Cart</button>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- SECTION 2 : Reviews (3 cards) ---------- */}
      <section className="review-section">
        <h2 className="section-title" data-aos="fade-up">
          What Our Customers Say
        </h2>

        <div className="review-grid">
          {/* Review 1 */}
          <div className="review-card" data-aos="fade-up">
            <FaQuoteLeft className="review-quote" />
            <p className="review-text">
              Loved the sofa and the lamp! The delivery was quick and
              everything was packed really well. HOMELUX made my hall look
              brand new.
            </p>
            <div className="review-stars">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
            <div className="review-user">
              <div className="review-avatar">P</div>
              <div>
                <h4 className="review-name">Priya S.</h4>
                <p className="review-place">Madurai</p>
              </div>
            </div>
          </div>

          {/* Review 2 */}
          <div className="review-card" data-aos="fade-up" data-aos-delay="150">
            <FaQuoteLeft className="review-quote" />
            <p className="review-text">
              Good quality decor items at a fair price. The wall shelf looks
              even better than the photos. Will definitely order again.
            </p>
            <div className="review-stars">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
            <div className="review-user">
              <div className="review-avatar">A</div>
              <div>
                <h4 className="review-name">Arun K.</h4>
                <p className="review-place">Chennai</p>
              </div>
            </div>
          </div>

          {/* Review 3 */}
          <div className="review-card" data-aos="fade-up" data-aos-delay="300">
            <FaQuoteLeft className="review-quote" />
            <p className="review-text">
              Very friendly support team. They helped me pick the right
              colours for my bedroom. Delivery took one day extra, but the
              products are great.
            </p>
            <div className="review-stars">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaRegStar />
            </div>
            <div className="review-user">
              <div className="review-avatar">M</div>
              <div>
                <h4 className="review-name">Meena R.</h4>
                <p className="review-place">Coimbatore</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Cont2;