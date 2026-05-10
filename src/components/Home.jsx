import React, { useState, useEffect } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import '../css/Navbar.css'
import { Link } from "react-router-dom";

/* ================= PRODUCT CARD (UNCHANGED) ================= */
const ProductCard = ({ img, title, desc, price }) => {
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState(1800);

  useEffect(() => {
    if (!open) return;

    const interval = setInterval(() => {
      setTime(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [open]);

  const formatTime = () => {
    const m = Math.floor(time / 60);
    const s = time % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <div className="product-card enhanced">
      <img src={img} alt={title} />
      <h4>{title}</h4>
      <p>{desc}</p>

      <button className="view-btn" onClick={() => setOpen(!open)}>
        {open ? "Hide Details ▲" : "View Details ▼"}
      </button>

      <div className={`slide-details ${open ? "open" : ""}`}>
        <p><strong>Price:</strong> KSh {price}</p>
        <p>High quality furniture designed for comfort and modern living.</p>

        <div className="timer">
          ⏳ Offer ends in: {formatTime()}
        </div>
      </div>
    </div>
  );
};

/* ================= VIDEO ADS ================= */
const videoAds = [
  "/videos/ad1.mp4",
  "/videos/ad2.mp4",
  "/videos/ad3.mp4",
];

/* ================= MAIN COMPONENT ================= */
const Mycarousel = () => {
  return (
    <div className="container-fluid mt-4 px-4">

      {/* HERO */}
      <div className="hero-mini">
        <h2>🔥 Shop Luxury Furniture Deals</h2>
        <p>Best prices on sofas, beds, dining sets & home decor</p>

        <div className="hero-actions">
          <Link to="/getproducts" className="hero-btn">Shop Now</Link>
          <Link to="/explore" className="hero-btn outline">Explore Deals</Link>
        </div>
      </div>

      {/* ================= MAIN LAYOUT ================= */}
      <div className="row align-items-stretch furniture-layout">

        {/* LEFT SIDE → VIDEO ADS */}
        <div className="col-md-2 d-none d-md-flex flex-column gap-3">
          {videoAds.map((video, i) => (
            <video
              key={i}
              src={video}
              className="ad-video"
              autoPlay
              muted
              loop
            />
          ))}
        </div>

        {/* CENTER CAROUSEL (UNCHANGED) */}
        <div className="col-md-8">
          <div id="carouselExample" className="carousel slide furniture-carousel" data-bs-ride="carousel">

            <div className="carousel-indicators">
              <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="0" className="active"></button>
              <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="1"></button>
              <button type="button" data-bs-target="#carouselExample" data-bs-slide-to="2"></button>
            </div>

            <div className="carousel-inner">

              <div className="carousel-item active">
                <img src="images/living1.jpg" className="d-block w-100" alt="sofa" />
                <div className="carousel-caption">
                  <h4>Luxury Sofa Collection</h4>
                  <p>Up to 40% OFF premium designs</p>
                </div>
              </div>

              <div className="carousel-item">
                <img src="images/bedroom2.jpg" className="d-block w-100" alt="bedroom" />
                <div className="carousel-caption">
                  <h4>Elegant Bedroom Sets</h4>
                  <p>Sleep in comfort & style</p>
                </div>
              </div>

              <div className="carousel-item">
                <img src="images/decor1.jpg" className="d-block w-100" alt="decor" />
                <div className="carousel-caption">
                  <h4>Modern Home Decor</h4>
                  <p>Fresh designs weekly</p>
                </div>
              </div>

            </div>

            <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
              <span className="carousel-control-prev-icon"></span>
            </button>

            <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
              <span className="carousel-control-next-icon"></span>
            </button>

          </div>
        </div>

        {/* RIGHT SIDE → VIDEO ADS */}
        <div className="col-md-2 d-none d-md-flex flex-column gap-3">
          {videoAds.map((video, i) => (
            <video
              key={i}
              src={video}
              className="ad-video"
              autoPlay
              muted
              loop
            />
          ))}
        </div>

      </div>

      {/* REST OF YOUR SECTIONS (UNCHANGED) */}
      {/* categories, products, etc... */}
        {/* ================= CATEGORIES ================= */}
      <section className="feature-categories">
        <h3>Shop Categories</h3>
        <div className="category-grid">
          <div className="cat-card">🛋️ Sofas</div>
          <div className="cat-card">🛏️ Beds</div>
          <div className="cat-card">🍽️ Dining</div>
          <div className="cat-card">🪑 Chairs</div>
          <div className="cat-card">💡 Lighting</div>
          <div className="cat-card">🪴 Decor</div>
          <div className="cat-card">🏠 Living</div>
          <div className="cat-card">🔥 Deals</div>
        </div>
      </section>

      {/* ================= TRENDING ================= */}
      <section className="product-section">
        <h3>🔥 Trending Now</h3>
        <div className="product-grid">

          <ProductCard
            img="images/sofa1.jpg"
            title="Velvet Sofa"
            desc="Premium comfort design"
            price="45,000"
          />

          <ProductCard
            img="images/bedroom1.jpg"
            title="Luxury Bed"
            desc="Best seller this week"
            price="60,000"
          />

          <ProductCard
            img="images/table1.jpg"
            title="Dining Set"
            desc="Modern glass finish"
            price="35,000"
          />

          <ProductCard
            img="images/chair1.jpg"
            title="Office Chair"
            desc="Ergonomic support"
            price="15,000"
          />

        </div>
      </section>

      {/* ================= NEW ARRIVALS ================= */}
      <section className="product-section">
        <h3>🆕 New Arrivals</h3>
        <div className="product-grid">

          <ProductCard
            img="images/new1.jpg"
            title="Modern Couch"
            desc="Fresh design"
            price="40,000"
          />

          <ProductCard
            img="images/new2.jpg"
            title="Wardrobe"
            desc="Stylish storage"
            price="55,000"
          />

          <ProductCard
            img="images/new3.jpg"
            title="TV Stand"
            desc="Minimal look"
            price="25,000"
          />

        </div>
      </section>

      {/* ================= PREMIUM ================= */}
      <section className="product-section">
        <h3>💎 Premium Collection</h3>
        <div className="product-grid">

          <ProductCard
            img="images/premium1.jpg"
            title="Leather Sofa"
            desc="Luxury living"
            price="120,000"
          />

          <ProductCard
            img="images/premium2.jpg"
            title="King Bed"
            desc="Ultimate comfort"
            price="150,000"
          />

          <ProductCard
            img="images/premium3.jpg"
            title="Marble Table"
            desc="Elegant dining"
            price="95,000"
          />

        </div>
      </section>

      {/* ================= ROOM IDEAS ================= */}
      <section className="feature-categories">
        <h3>🏠 Room Inspiration</h3>
        <div className="category-grid">
          <div className="cat-card">🛋️ Living Room</div>
          <div className="cat-card">🛏️ Bedroom</div>
          <div className="cat-card">🍽️ Dining</div>
          <div className="cat-card">🏢 Office</div>
        </div>
      </section>

      {/* ================= STYLE ================= */}
      <section className="feature-categories">
        <h3>🎨 Choose Your Style</h3>
        <div className="category-grid">
          <div className="cat-card">Modern</div>
          <div className="cat-card">Minimalist</div>
          <div className="cat-card">Rustic</div>
          <div className="cat-card">Luxury</div>
        </div>
      </section>

      {/* ================= DEAL ================= */}
      <section className="deal-banner">
        <h3>⚡ Flash Deals</h3>
        <p>Limited time offers on premium furniture</p>
      </section>

      {/* ================= TRUST ================= */}
      <section className="trust-strip">
        <div>🔒 Secure Checkout</div>
        <div>🚚 Fast Delivery</div>
        <div>⭐ Trusted Quality</div>
        <div>↩️ Easy Returns</div>
      </section>

    </div>
  

  
  );
};

export default Mycarousel;