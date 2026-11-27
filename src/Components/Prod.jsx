import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import "../assets/Style/prod.css";

import decorimg1 from '../assets/Image/dec1.jpg';
import decorimg2 from '../assets/Image/dec2.jpg';
import decorimg3 from '../assets/Image/dec3.jpg';
import decorimg4 from '../assets/Image/dec4.jpg';

import halldecor1 from '../assets/Image/halldec1.jpg';
import halldecor2 from '../assets/Image/halldec2.jpg';
import halldecor3 from '../assets/Image/halldec3.jpg';
import halldecor4 from '../assets/Image/halldec4.jpg';
import halldecor5 from '../assets/Image/halldec5.jpg';
import halldecor6 from '../assets/Image/halldec6.jpg';

import roomdecor1 from '../assets/Image/roomdec1.jpg';
import roomdecor2 from '../assets/Image/roomdec2.jpg';
import roomdecor3 from '../assets/Image/roomdec3.jpg';
import roomdecor4 from '../assets/Image/roomdec4.webp';
import roomdecor5 from '../assets/Image/roomdec5.jpg';
import roomdecor6 from '../assets/Image/roomdec6.jpg';

import walldecor1 from '../assets/Image/walldec1.jpg';
import walldecor2 from '../assets/Image/walldec2.jpg';
import walldecor3 from '../assets/Image/walldec3.jpg';
import walldecor4 from '../assets/Image/walldec4.jpg';
import walldecor5 from '../assets/Image/walldec5.jpg';
import walldecor6 from '../assets/Image/walldec6.jpg';

/* ---------- Product list (name, rate, slogan maathikalam) ---------- */

// Washroom decor - 4 items
const washroomItems = [
  { img: decorimg1, name: "Soap Dispenser Set", rate: "₹899", slogan: "Clean look for every wash." },
  { img: decorimg2, name: "Bathroom Shelf", rate: "₹1,499", slogan: "Neat storage, fresh style." },
  { img: decorimg3, name: "wash soap bottle", rate: "₹1,199", slogan: "Keep your towels in place." },
  { img: decorimg4, name: "Hall dining Set", rate: "₹1,799", slogan: "Complete your washroom." },
];

// Hall decor - 6 items
const hallItems = [
  { img: halldecor1, name: "wall lighing", rate: "₹1,299", slogan: "Soft comfort for your hall." },
  { img: halldecor2, name: "Designer Hall", rate: "₹1,999", slogan: "Time to look stylish." },
  { img: halldecor3, name: "Bottle", rate: "₹1,499", slogan: "Adds charm to every corner." },
  { img: halldecor4, name: "Decor Lamp", rate: "₹3,499", slogan: "Warm light for your evenings." },
  { img: halldecor5, name: "Flower Lamb", rate: "₹5,999", slogan: "The heart of your hall." },
  { img: halldecor6, name: "Butha Statue", rate: "₹2,499", slogan: "Art that fills the room." },
];

// Room decor - 6 items
const roomItems = [
  { img: roomdecor1, name: "Bedside Lamp", rate: "₹1,299", slogan: "Soft glow for sleepy nights." },
  { img: roomdecor2, name: "Bed table Set", rate: "₹1,599", slogan: "Make your bed cozy." },
  { img: roomdecor3, name: "wall sticker Metel", rate: "₹2,299", slogan: "Style your windows." },
  { img: roomdecor4, name: "Metel Mirror", rate: "₹2,999", slogan: "Make your room look bigger." },
  { img: roomdecor5, name: "Bag wall Set", rate: "₹999", slogan: "Keep your memories close." },
  { img: roomdecor6, name: "Room wall Design", rate: "₹1,799", slogan: "Bring a little green inside." },
];

// Wall decor - 6 items
const wallItems = [
  { img: walldecor1, name: "Wall Wood", rate: "₹2,199", slogan: "Display what you love." },
  { img: walldecor2, name: "Frame Painting", rate: "₹2,799", slogan: "Colour for plain walls." },
  { img: walldecor3, name: "Map Wall Wood", rate: "₹1,199", slogan: "Handmade boho charm." },
  { img: walldecor4, name: "Wood Wall Art", rate: "₹3,299", slogan: "Shine on your wall." },
  { img: walldecor5, name: "Tree Wall Art", rate: "₹2,499", slogan: "Bright and beautiful." },
  { img: walldecor6, name: "Wall Wood Light", rate: "₹1,699", slogan: "A classic for every wall." },
];

/* ---------- Oru card (ella section kum idhe card) ---------- */
function ProdCard({ item, index }) {
  return (
    <div
      className="prod-card"
      data-aos="fade-up"
      data-aos-delay={(index % 3) * 150}
    >
      <div className="prod-img-box">
        <img src={item.img} alt={item.name} className="prod-img" />
      </div>
      <div className="prod-info">
        <h3 className="prod-name">{item.name}</h3>
        <p className="prod-rate">{item.rate}</p>
        <p className="prod-slogan">{item.slogan}</p>
        <button className="prod-btn">Add to Cart</button>
      </div>
    </div>
  );
}

function Prod() {
  // AOS start
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <>
      <div className="prod-page">
        {/* ---------- Washroom Decor ---------- */}
        <section className="prod-section">
          <h2 className="prod-heading">Washroom Decor Items</h2>
          <div className="prod-grid prod-grid-4">
            {washroomItems.map((item, index) => (
              <ProdCard key={item.name} item={item} index={index} />
            ))}
          </div>
        </section>

        {/* ---------- Hall Decor ---------- */}
        <section className="prod-section">
          <h2 className="prod-heading">Hall Decor Items</h2>
          <div className="prod-grid prod-grid-3">
            {hallItems.map((item, index) => (
              <ProdCard key={item.name} item={item} index={index} />
            ))}
          </div>
        </section>

        {/* ---------- Room Decor ---------- */}
        <section className="prod-section">
          <h2 className="prod-heading">Room Decor Items</h2>
          <div className="prod-grid prod-grid-3">
            {roomItems.map((item, index) => (
              <ProdCard key={item.name} item={item} index={index} />
            ))}
          </div>
        </section>

        {/* ---------- Wall Decor ---------- */}
        <section className="prod-section">
          <h2 className="prod-heading">Wall Decor Items</h2>
          <div className="prod-grid prod-grid-3">
            {wallItems.map((item, index) => (
              <ProdCard key={item.name} item={item} index={index} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

export default Prod;