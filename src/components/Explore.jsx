import React from "react";
import "../css/Explore.css";
import Navbar from "./Navbar";

const categories = [
  {
    title: "Living Room",
    info: "Explore our premium living room collection: sofas, coffee tables, armchairs, and decor items designed for comfort and style.",
    background: "/images/living-bg.jpg",
    items: [
      { name: "Luxury Sofa", description: "3-seater elegant sofa.", price: "KSh 120,000", img: "/images/living1.jpg" },
      { name: "Coffee Table", description: "Modern wooden table.", price: "KSh 35,000", img: "/images/living2.jpg" },
      { name: "Armchair", description: "Comfortable cozy chair.", price: "KSh 40,000", img: "/images/living3.jpg" },
      { name: "TV Stand", description: "Sleek storage unit.", price: "KSh 45,000", img: "/images/living4.jpg" },
      { name: "Ottoman", description: "Stylish footrest.", price: "KSh 18,000", img: "/images/living5.jpg" },
      { name: "Bookshelf", description: "Wooden elegant shelf.", price: "KSh 55,000", img: "/images/living6.jpg" },
      { name: "Side Table", description: "Compact accent table.", price: "KSh 15,000", img: "/images/living7.jpg" },
      { name: "Floor Lamp", description: "Ambient lighting.", price: "KSh 12,000", img: "/images/living8.jpg" },
      { name: "Rug", description: "Comfortable floor decor.", price: "KSh 22,000", img: "/images/living9.jpg" },
      { name: "Cushion Set", description: "Decorative cushions.", price: "KSh 6,000", img: "/images/living10.jpg" },
      { name: "Wall Art", description: "Enhance your walls.", price: "KSh 10,000", img: "/images/living11.jpg" },
      { name: "Curtains", description: "Luxury fabric curtains.", price: "KSh 8,000", img: "/images/living12.jpg" },
    ],
    columns: 3,
  },

  {
    title: "Bedroom",
    info: "Comfortable bedroom sets with beds, wardrobes, nightstands, and accessories for a restful sleep and stylish interiors.",
    background: "/images/bedroom-bg.jpg",
    items: [
      { name: "King Bed", description: "Spacious and comfy.", price: "KSh 150,000", img: "/images/bedroom1.jpg" },
      { name: "Wardrobe", description: "Sliding door design.", price: "KSh 80,000", img: "/images/bedroom2.jpg" },
      { name: "Nightstand", description: "Compact bedside table.", price: "KSh 20,000", img: "/images/bedroom3.jpg" },
      { name: "Dresser", description: "Elegant storage dresser.", price: "KSh 60,000", img: "/images/bedroom4.jpg" },
      { name: "Mirror", description: "Decorative wall mirror.", price: "KSh 15,000", img: "/images/bedroom5.jpg" },
      { name: "Bedside Lamp", description: "Soft lighting.", price: "KSh 8,000", img: "/images/bedroom6.jpg" },
      { name: "Rug", description: "Warm floor decor.", price: "KSh 18,000", img: "/images/bedroom7.jpg" },
      { name: "Bench", description: "Stylish seating.", price: "KSh 12,000", img: "/images/bedroom8.jpg" },
      { name: "Bookshelf", description: "Compact shelf.", price: "KSh 25,000", img: "/images/bedroom9.jpg" },
      { name: "Curtains", description: "Luxury fabric.", price: "KSh 10,000", img: "/images/bedroom10.jpg" },
      { name: "Cushion Set", description: "Soft decorative cushions.", price: "KSh 5,000", img: "/images/bedroom11.jpg" },
      { name: "Wall Art", description: "Enhance the bedroom walls.", price: "KSh 12,000", img: "/images/bedroom12.jpg" },
    ],
    columns: 3,
  },

  {
    title: "Kitchen",
    info: "Modern kitchen essentials including cabinets, dining sets, cookware storage, and stylish kitchen furniture for a luxury cooking experience.",
    background: "/images/kitchen-bg.jpg",
    items: [
      { name: "Kitchen Cabinet", description: "Modern storage unit.", price: "KSh 90,000", img: "/images/kitchen1.jpg" },
      { name: "Dining Table", description: "6-seater wooden table.", price: "KSh 70,000", img: "/images/kitchen2.jpg" },
      { name: "Dining Chairs", description: "Comfortable chair set.", price: "KSh 30,000", img: "/images/kitchen3.jpg" },
      { name: "Kitchen Island", description: "Central cooking space.", price: "KSh 120,000", img: "/images/kitchen4.jpg" },
      { name: "Storage Rack", description: "Organized kitchen storage.", price: "KSh 25,000", img: "/images/kitchen5.jpg" },
      { name: "Bar Stools", description: "Modern seating.", price: "KSh 18,000", img: "/images/kitchen6.jpg" },
      { name: "Cutlery Set", description: "Premium utensils.", price: "KSh 8,000", img: "/images/kitchen7.jpg" },
      { name: "Cookware Set", description: "Non-stick pots & pans.", price: "KSh 22,000", img: "/images/kitchen8.jpg" },
      { name: "Dish Rack", description: "Drying and storage rack.", price: "KSh 6,000", img: "/images/kitchen9.jpg" },
      { name: "Kitchen Shelf", description: "Wall-mounted storage.", price: "KSh 15,000", img: "/images/kitchen10.jpg" },
      { name: "Sink Unit", description: "Modern stainless sink.", price: "KSh 40,000", img: "/images/kitchen11.jpg" },
      { name: "Kitchen Lighting", description: "Elegant ceiling lights.", price: "KSh 12,000", img: "/images/kitchen12.jpg" },
    ],
    columns: 3,
  },

  {
    title: "Decor",
    info: "Decorative accents, lighting, and ornaments to give your home the final touch of luxury and style.",
    background: "images/download (2).jpg",
    items: [
      { name: "Wall Art", description: "Enhance your walls.", price: "KSh 12,000", img: "/images/decor1.jpg" },
      { name: "Indoor Plant", description: "Freshen your home.", price: "KSh 6,000", img: "/images/decor2.jpg" },
      { name: "Lamp", description: "Modern lighting solution.", price: "KSh 8,000", img: "/images/decor3.jpg" },
      { name: "Rug", description: "Comfortable floor decor.", price: "KSh 15,000", img: "/images/decor4.jpg" },
      { name: "Vase Set", description: "Elegant centerpiece.", price: "KSh 10,000", img: "/images/decor5.jpg" },
      { name: "Candle Holder", description: "Luxury candles.", price: "KSh 5,000", img: "/images/decor6.jpg" },
      { name: "Mirror", description: "Decorative wall mirror.", price: "KSh 18,000", img: "/images/decor7.jpg" },
      { name: "Clock", description: "Stylish wall clock.", price: "KSh 7,000", img: "/images/decor8.jpg" },
      { name: "Curtains", description: "Beautiful fabric.", price: "KSh 9,000", img: "/images/decor9.jpg" },
      { name: "Cushion Set", description: "Soft accents.", price: "KSh 6,000", img: "/images/decor10.jpg" },
      { name: "Bookshelf Decor", description: "Decorative pieces.", price: "KSh 12,000", img: "/images/decor11.jpg" },
      { name: "Wall Hanging", description: "Artistic design.", price: "KSh 10,000", img: "/images/decor12.jpg" },
    ],
    columns: 3,
  },
];

const ExploreAdvanced = () => {
  return (
    <div className="explore-advanced">

      <Navbar />

      {/* HERO SECTION (NO BUTTONS) */}
      <div className="hero-section">
        <div className="hero-overlay">
          <h1 className="brand-title">CROWN & CO</h1>
          <p className="brand-subtitle">
            Luxury interiors crafted for timeless elegance and modern living.
          </p>
        </div>
      </div>

      {/* CATEGORIES */}
      {categories.map((cat, idx) => (
        <div key={idx} className="category-section fade-in">

          <div className="category-header">
            <h2 className="category-title">{cat.title}</h2>
            <p className="category-desc">{cat.info}</p>
          </div>

          <div
            className="category-cards"
            style={{ gridTemplateColumns: `repeat(${cat.columns}, 1fr)` }}
          >
            {cat.items.map((item, i) => (
              <div className="lux-card" key={i}>

                <div className="img-wrapper">
                  <img src={item.img} alt={item.name} />
                  <div className="shine"></div>
                </div>

                <div className="lux-info">
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <span className="price">{item.price}</span>
                </div>

              </div>
            ))}
          </div>

        </div>
      ))}
    </div>
  );
};

export default ExploreAdvanced;