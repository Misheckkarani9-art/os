import React, { useState } from "react";
import "../css/Contact.css";

const ContactUs = () => {
  const [form, setForm] = useState({
    name: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! We will contact you soon.");
    setForm({ name: "" });
  };

  return (
    <div className="contact-page">

      {/* HERO */}
      <div className="contact-hero">
        <h1>Crown & Co Furnitures</h1>
        <p>
          We’re here to help you with orders, inquiries, and custom furniture requests.
        </p>
      </div>

      {/* CONTENT */}
      <div className="contact-container">

        

        {/* INFO */}
        <div className="contact-info">

          <div className="info-card">
            <h3>📍 Location</h3>
            <p>Nairobi, Kenya</p>
          </div>

          <div className="info-card">
            <h3>📞 Phone</h3>
            <p>+254 700 000 000</p>
          </div>

          <div className="info-card">
            <h3>⏰ Working Hours</h3>
            <p>Mon - Sat: 8AM - 6PM</p>
          </div>

        </div>

      </div>

      {/* SOCIAL */}
      <div className="contact-social">
        <h2>Follow Crown & Co</h2>

        <div className="social-links">
          <a href="#">Facebook</a>
          <a href="#">Instagram</a>
          <a href="#">WhatsApp</a>
        </div>
      </div>

    </div>
  );
};

export default ContactUs;