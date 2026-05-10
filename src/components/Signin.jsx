import axios from 'axios';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Loader from './Loader';
import "../css/Signin.css";
import Navbar from './Navbar';

const Signin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const data = new FormData();
      data.append("email", email);
      data.append("password", password);

      const response = await axios.post(
        "https://karanimisheck22.alwaysdata.net/api/signin",
        data
      );

      setLoading(false);
      setSuccess(response.data.message);

      if (remember) {
        localStorage.setItem("email", email);
      } else {
        localStorage.removeItem("email");
      }

      setEmail("");
      setPassword("");
      e.target.reset();

      setTimeout(() => setSuccess(""), 5000);

      if (response.data.user) {
        navigate("/");
      } else {
        setError(response.data.message);
      }

    } catch (err) {
      setLoading(false);
      setError(err.message);
    }
  };

  return (
    <div className="signin-page">
     
      <div className="signin-container">
        <div className="signin-card">
          <h1 className="glow-text">Welcome Back</h1>
          <h3 className="signin-subtitle">Sign In to Your Account</h3>

          {loading && <Loader />}
          {success && <div className="success-box">{success}</div>}
          {error && <div className="error-box">{error}</div>}

          <form onSubmit={handleSubmit} className="signin-form">
            <div className="form-group">
              <input
                type="email"
                placeholder=" "
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <label>Email</label>
            </div>

            <div className="form-group">
              <input
                type={showPassword ? "text" : "password"}
                placeholder=" "
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <label>Password</label>
              <span
                className="show-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </span>
            </div>

            <div className="form-check">
              <input
                type="checkbox"
                id="rememberMe"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              <label htmlFor="rememberMe">Remember Me</label>
            </div>

            <button type="submit" className="btn-submit">Sign In</button>
          </form>

          <div className="signup-link">
            Don't have an account? <Link to="/signup">Sign up</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signin;