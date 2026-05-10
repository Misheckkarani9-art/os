import React from "react";
import "../css/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      {/* ================= MARQUEE ================= */}
      <div className="footer-marquee">
        <div className="marquee-track">
          <span>
            👑 Crown & Co Furnitures • Luxury Living • Modern Designs • Premium Quality • Comfort & Elegance • Affordable Style • 👑 Crown & Co Furnitures •
          </span>
        </div>
      </div>

      {/* ================= MAIN FOOTER ================= */}
      <div className="footer-container">

        {/* ABOUT */}
        <div className="footer-box">
          <h3>Crown & Co Furnitures</h3>
          <p>
            Premium furniture crafted for modern living. We bring elegance,
            comfort, and luxury into every home with high-quality designs.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-box">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/getproducts">Shop</a></li>
            <li><a href="/addproducts">Add Products</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* SUPPORT */}
        <div className="footer-box">
          <h3>Support</h3>
          <ul>
            <li><a href="/contact">Help Center</a></li>
            <li><a href="#">Shipping Info</a></li>
             <li><a href="#">Payments</a></li>
          </ul>
        </div>

        {/* SOCIAL */}
        <div className="footer-box">
          <h3>Follow Us</h3>

          <div className="social-links">
            <a href="#" className="social facebook">Facebook</a>
            <a href="#" className="social instagram">Instagram</a>
            <a href="#" className="social whatsapp">WhatsApp</a>
          </div>
        </div>

      </div>

      {/* ================= BOTTOM ================= */}
      <div className="footer-bottom">
        <p>© 2026 Crown & Co Furnitures. Developed by Misheck Karani.</p>
      </div>

    </footer>
  );
};

export default Footer;