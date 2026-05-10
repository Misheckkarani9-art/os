import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/Cart.css";

const Cart = () => {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  /* ================= LOAD CART ================= */
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];

    const updatedCart = storedCart.map((item) => ({
      ...item,
      quantity: item.quantity || 1,
    }));

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  }, []);

  /* ================= UPDATE CART ================= */
  const updateCart = (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  /* ================= REMOVE ITEM ================= */
  const removeItem = (id) => {
    const updated = cart.filter((item) => item.product_id !== id);
    updateCart(updated);
  };

  /* ================= INCREASE QTY ================= */
  const increaseQty = (id) => {
    const updated = cart.map((item) =>
      item.product_id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
    updateCart(updated);
  };

  /* ================= DECREASE QTY ================= */
  const decreaseQty = (id) => {
    const updated = cart.map((item) =>
      item.product_id === id
        ? {
            ...item,
            quantity: item.quantity > 1 ? item.quantity - 1 : 1,
          }
        : item
    );
    updateCart(updated);
  };

  /* ================= SINGLE ITEM PAYMENT ================= */
  const handlePayNow = (item) => {
    navigate("/makepayment", {
      state: {
        type: "single",
        items: [
          {
            id: item.product_id,
            name: item.product_name,
            price: item.product_cost,
            quantity: item.quantity,
            subtotal: item.product_cost * item.quantity,
            product_photo: item.product_photo,
          },
        ],
        total: item.product_cost * item.quantity,
      },
    });
  };

  /* ================= CART CHECKOUT ================= */
  const total = cart.reduce(
    (sum, item) => sum + item.product_cost * item.quantity,
    0
  );

  const handleCheckout = () => {
    navigate("/makepayment", {
      state: {
        type: "cart",
        items: cart.map((item) => ({
          name: item.product_name,
          price: item.product_cost,
          quantity: item.quantity,
          subtotal: item.product_cost * item.quantity,
          product_photo: item.product_photo,
        })),
        total,
      },
    });
  };

  return (
    <div className="cart-page">

      {/* 🔥 BACK BUTTON */}
      <button
        className="cart-back-btn"
        onClick={() => navigate("/")}
      >
        ← Back Home
      </button>

      {/* LEFT SIDE */}
      <div className="cart-left">
        <h2 className="cart-title">🛒 My Cart</h2>

        {cart.length === 0 ? (
          <div className="empty">Your cart is empty</div>
        ) : (
          cart.map((item) => {
            const subtotal = item.product_cost * item.quantity;

            return (
              <div className="cart-item" key={item.product_id}>

                <img
                  src={
                    "https://karanimisheck22.alwaysdata.net/static/images/" +
                    item.product_photo
                  }
                  alt={item.product_name}
                />

                <div className="cart-details">
                  <h3>{item.product_name}</h3>

                  <p className="desc">
                    {item.product_description
                      ? item.product_description.substring(0, 90) + "..."
                      : "No description available"}
                  </p>

                  <p className="price">KSH {item.product_cost}</p>

                  <p className="subtotal">
                    Subtotal: <span>KSH {subtotal}</span>
                  </p>

                  <div className="qty">
                    <button onClick={() => decreaseQty(item.product_id)}>
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => increaseQty(item.product_id)}>
                      +
                    </button>
                  </div>

                  <div className="actions">

                    <button
                      className="pay"
                      onClick={() => handlePayNow(item)}
                    >
                      Pay Now
                    </button>

                    <button
                      className="remove"
                      onClick={() => removeItem(item.product_id)}
                    >
                      Remove
                    </button>

                  </div>
                </div>

              </div>
            );
          })
        )}
      </div>

      {/* RIGHT SIDE SUMMARY */}
      {cart.length > 0 && (
        <div className="cart-right">
          <div className="summary-box">
            <h3>Order Summary</h3>

            <div className="summary-row">
              <span>Items</span>
              <span>{cart.length}</span>
            </div>

            <div className="summary-row">
              <span>Total Quantity</span>
              <span>
                {cart.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            </div>

            <div className="summary-row">
              <span>Total</span>
              <span className="total">KSH {total}</span>
            </div>

            <button
              className="checkout-btn"
              onClick={handleCheckout}
            >
              Pay Now (All Items) - KSH {total}
            </button>

          </div>
        </div>
      )}

    </div>
  );
};

export default Cart;