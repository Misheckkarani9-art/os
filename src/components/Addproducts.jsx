import React, { useState } from "react";
import axios from "axios";
import Loader from "./Loader";
import "../css/Addproduct.css";

const Addproducts = () => {
  const [form, setForm] = useState({
    product_name: "",
    product_description: "",
    product_cost: "",
    product_category: "",
  });

  const [product_photo, setProductPhoto] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const formdata = new FormData();

      Object.keys(form).forEach((key) => {
        formdata.append(key, form[key]);
      });

      if (product_photo) {
        formdata.append("product_photo", product_photo);
      }

      const response = await axios.post(
        "https://karanimisheck22.alwaysdata.net/api/add_product",
        formdata
      );

      setSuccess(response.data.message || "Product added successfully!");

      setForm({
        product_name: "",
        product_description: "",
        product_cost: "",
        product_category: "",
      });

      setProductPhoto(null);

      setTimeout(() => setSuccess(""), 4000);
    } catch (err) {
      setError("Failed to add product");
      setTimeout(() => setError(""), 4000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-page">
      <div className="add-card">

        <h2 className="title">Add New Product</h2>
        <p className="subtitle">Fill in product details below</p>

        {loading && <Loader />}
        {success && <div className="success">{success}</div>}
        {error && <div className="error">{error}</div>}

        <form onSubmit={handleSubmit} className="form">

          <input
            type="text"
            name="product_name"
            placeholder="Product Name"
            value={form.product_name}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="product_category"
            placeholder="Category (e.g Sofas, Beds)"
            value={form.product_category}
            onChange={handleChange}
            required
          />

          <textarea
            name="product_description"
            placeholder="Product Description"
            value={form.product_description}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="product_cost"
            placeholder="Product Price (KSH)"
            value={form.product_cost}
            onChange={handleChange}
            required
          />

          <div className="file-box">
            <label>Upload Product Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setProductPhoto(e.target.files[0])}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Adding Product..." : "Add Product"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Addproducts;