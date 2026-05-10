import axios from "axios";
import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Loader from "./Loader";
import "../css/Payment.css";

const MakePaymentUpdated = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [number, setNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const img_url =
    "https://karanimisheck22.alwaysdata.net/static/images/";

  useEffect(() => {
    if (location.state) setData(location.state);
  }, [location.state]);

  const getImage = (item) => {
    if (!item?.product_photo) return "https://via.placeholder.com/400";
    const img = item.product_photo;
    if (img.startsWith("http")) return img;
    if (img.startsWith("/")) return img;
    return img_url + img;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formdata = new FormData();
      formdata.append("phone", number);
      formdata.append("amount", data.total);
      formdata.append("items", JSON.stringify(data.items));
      formdata.append("type", data.type);

      const res = await axios.post(
        "https://karanimisheck22.alwaysdata.net/api/mpesa_payment",
        formdata
      );

      setSuccess(res.data.message);
      setError("");
    } catch (err) {
      setError("Payment failed. Try again.");
      setSuccess("");
    }

    setLoading(false);
  };

  if (!data) {
    return (
      <div className="pay-empty">
        <h2>No payment selected</h2>
        <button onClick={() => navigate("/cart")}>
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="pay-container">

     <div className="pay-box">

  {/* BACK BUTTON */}
  <button
    className="back-btn"
    onClick={() => navigate("/cart")}
  >
    ← Back to Cart
  </button>

  {/* LEFT */}
  <div className="pay-left">

          <h2>Checkout</h2>

          <p className="pay-sub">
            {data.type === "cart"
              ? "Cart Payment"
              : "Single Item Payment"}
          </p>

          <div className="pay-image-box">
            <img
              src={getImage(data.items[0])}
              alt="product"
            />
          </div>

          <h3>
            {data.type === "cart"
              ? `${data.items.length} Items`
              : data.items[0].name}
          </h3>

          <p className="pay-total">
            Total: KSH {data.total}
          </p>

          {/* CART PREVIEW */}
          {data.type === "cart" && (
            <div className="pay-items">
              {data.items.map((item, i) => (
                <div key={i} className="pay-item">
                  <img src={getImage(item)} />
                  <span>{item.name}</span>
                  <b>KSH {item.subtotal}</b>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* RIGHT */}
        <div className="pay-right">

          <h3>M-Pesa Payment</h3>

          {loading && <Loader />}

          {success && (
            <div className="success">{success}</div>
          )}

          {error && (
            <div className="error">{error}</div>
          )}

          <form onSubmit={handleSubmit}>

            <label>Phone Number</label>
            <input
              type="text"
              placeholder="2547XXXXXXXX"
              value={number}
              onChange={(e) =>
                setNumber(e.target.value)
              }
              required
            />

            <button type="submit">
              Pay Now KSH {data.total}
            </button>

          </form>

        </div>

      </div>

    </div>
  );
};

export default MakePaymentUpdated;