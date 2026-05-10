import React, { useState, useEffect } from "react";
import "../css/Home.css";

const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);
  const [profileImg, setProfileImg] = useState("/images/default-profile.jpg");

  // 🔥 CART COUNT STATE
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const savedImg = localStorage.getItem("navbarProfileImg");
    if (savedImg) setProfileImg(savedImg);

    // initial cart load
    updateCartCount();

    // listen for cart updates from other components
    window.addEventListener("storage", updateCartCount);

    return () => {
      window.removeEventListener("storage", updateCartCount);
    };
  }, []);

  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartCount(cart.length);
  };

  return (
    <header>
      <nav className="navbar">

        {/* Logo */}
        <div className="logo">
          <img src="/image/logo.png" alt="LuxuryFurn Logo" />
         
        </div>

        {/* Nav Links */}
        <ul className={`nav-links ${mobileMenu ? "active" : ""}`}>
          <li><a href="/"><img src="/image/home.png" />Home</a></li>
          <li><a href="/about"><img src="/image/help.png" />About</a></li>
          <li><a href="/contact"><img src="/image/contact1.png" />Contact</a></li>
          <li><a href="/explore"><img src="/image/explore.png" />Explore</a></li>

          {/* CART WITH BADGE */}
          <li>
            <a href="/cart" className="cart-link">
              <img src="/image/cart.png" />Cart
              {cartCount > 0 && (
                <span className="cart-badge">{cartCount}</span>
              )}
            </a>
          </li>

          {/* PROFILE */}
          <li
            className="dropdown-parent"
            onClick={() => setOpenProfile(!openProfile)}
          >
            <img src={profileImg} alt="Profile" className="profile-img" />
            ▾

            {openProfile && (
              <div className="dropdown">
                <a href="/profile">My Profile</a>
                <a href="/settings">Settings</a>
                <a href="/signin">Sign In</a>
                <a href="/signup">Sign Up</a>
              </div>
            )}
          </li>
        </ul>

        {/* Mobile Toggle */}
        <div className="menu-toggle" onClick={() => setMobileMenu(!mobileMenu)}>
          ☰
        </div>

      </nav>
    </header>
  );
};

export default Navbar;