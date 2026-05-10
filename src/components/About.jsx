import React from "react";
import "../css/About.css";

const About = () => {
  return (
    <div className="about-wrapper">

      {/* HERO SECTION */}
      <section className="hero-section">
        <h1>Crown & Co Furnitures</h1>

        <p>
          Where royal elegance meets modern comfort. Crown & Co Furnitures
          creates premium furniture that transforms your home into a space of
          luxury, class, and timeless beauty.
        </p>
      </section>

      {/* INFO CARDS */}
      <section className="info-section">

        <div className="info-card">
          <h2>Our Vision</h2>
          <p>
            To be a leading luxury furniture brand known for redefining modern
            living spaces with elegance, innovation, and royal craftsmanship.
          </p>
        </div>

        <div className="info-card">
          <h2>Our Mission</h2>
          <p>
            To design and deliver high-quality, durable, and stylish furniture
            that brings comfort, beauty, and prestige into every home.
          </p>
        </div>

        <div className="info-card">
          <h2>Craftsmanship</h2>
          <p>
            Every piece is carefully designed using premium materials and
            expert craftsmanship to ensure long-lasting luxury and perfection.
          </p>
        </div>

      </section>

      {/* BOTTOM SECTION */}
      <section className="bottom-section">
        <h2>Why Choose Crown & Co?</h2>

        <p>
          We blend royal aesthetics, modern design, and superior quality to
          create furniture that reflects elegance, comfort, and your unique
          lifestyle.
        </p>
      </section>

    </div>
  );
};

export default About;