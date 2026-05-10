import React, { useState, useEffect } from "react";
import axios from "axios";
import Loader from "./Loader";
import "../css/GetProduct.css";
import Navbar from "./Navbar";
import { useNavigate } from "react-router-dom";

const FurnitureProducts = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState({});
  const navigate = useNavigate();

  const img_url =
    "https://karanimisheck22.alwaysdata.net/static/images/";

  /* ================= FETCH ================= */
  const fetchProducts = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        "https://karanimisheck22.alwaysdata.net/api/get_products"
      );

      setProducts(response.data);
      setFilteredProducts(response.data);
      setLoading(false);
    } catch (err) {
      setError("Failed to load products");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  /* ================= SEARCH ================= */
  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearch(value);

    const filtered = products.filter(
      (product) =>
        product.product_name.toLowerCase().includes(value) ||
        product.product_category.toLowerCase().includes(value)
    );

    setFilteredProducts(filtered);
  };

  /* ================= ADD TO CART ================= */
  const handleAddToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const exists = cart.find(
      (item) => item.product_id === product.product_id
    );

    if (exists) {
      alert("Product already in cart");
      return;
    }

    cart.push({ ...product, quantity: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Added to cart successfully!");
  };

  /* ================= PAY NOW ================= */
  const handlePayNow = (product) => {
    navigate("/makepayment", {
      state: {
        type: "single",
        items: [
          {
            product_photo: product.product_photo,
            name: product.product_name,
            price: product.product_cost,
            quantity: 1,
            subtotal: product.product_cost,
          },
        ],
        total: product.product_cost,
      },
    });
  };

  /* ================= DESCRIPTION TOGGLE ================= */
  const toggleDescription = (id) => {
    setExpanded((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  /* ================= GROUP ================= */
  const groupedProducts = filteredProducts.reduce((acc, product) => {
    const category = product.product_category || "Furniture";

    if (!acc[category]) acc[category] = [];
    acc[category].push(product);

    return acc;
  }, {});

  return (
    <div className="furniture-container">

      <Navbar />

      {/* ================= HERO (NO BUTTON NOW) ================= */}
      <div className="hero-section">
        <div className="hero-overlay">
          <div className="hero-content">
            <h1>Crown $ Co Furniture Collection</h1>
            <p>
              Discover premium sofas, beds, decor, dining sets, and modern home furniture.
            </p>
          </div>
        </div>
      </div>

      <h2 className="furniture-title">
        Modern Furniture Store
      </h2>

      {/* SEARCH */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search sofas, beds, decor..."
          value={search}
          onChange={handleSearch}
        />
      </div>

      {/* LOADING */}
      {loading && <Loader />}
      {error && <h4 className="error">{error}</h4>}

      {/* ================= PRODUCTS ================= */}
      {Object.keys(groupedProducts).map((category) => (
        <div className="category-section" key={category}>

          <h2 className="category-title">
            {category}
          </h2>

          <div className="products-grid three">

            {groupedProducts[category].map((product) => {
              const isExpanded = expanded[product.product_id];

              return (
                <div className="product-card" key={product.product_id}>

                  {/* IMAGE */}
                  <img
                    src={img_url + product.product_photo}
                    alt={product.product_name}
                    className="product-img"
                  />

                  <div className="product-info">

                    <h5 className="product-title">
                      {product.product_name}
                    </h5>

                    {/* DESCRIPTION */}
                    <div className="description-box">
                      <p
                        className={`product-desc ${
                          isExpanded ? "expanded" : ""
                        }`}
                      >
                        {isExpanded
                          ? product.product_description
                          : product.product_description?.slice(0, 100) +
                            "..."}
                      </p>

                      <button
                        className="see-more-btn"
                        onClick={() =>
                          toggleDescription(product.product_id)
                        }
                      >
                        {isExpanded ? "See Less" : "See More"}
                      </button>
                    </div>

                    <div className="product-category">
                      {product.product_category}
                    </div>

                    <h4 className="product-price">
                      KSH {product.product_cost}
                    </h4>

                    {/* ================= ACTION BUTTONS ================= */}
                    <div className="action-buttons">

                      <button
                        className="cart-btn"
                        onClick={() => handleAddToCart(product)}
                      >
                        Add to Cart
                      </button>

                      <button
                        className="pay-btn"
                        onClick={() => handlePayNow(product)}
                      >
                        Pay Now
                      </button>

                    </div>

                  </div>

                </div>
              );
            })}

          </div>
        </div>
      ))}

      {/* NO RESULTS */}
      {filteredProducts.length === 0 && !loading && (
        <p className="no-results">
          No products found
        </p>
      )}

    </div>
  );
};

export default FurnitureProducts;