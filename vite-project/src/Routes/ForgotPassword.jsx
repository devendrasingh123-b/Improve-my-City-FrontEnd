// 📁 src/Routes/ForgotPassword.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../AllCss/ForgotPassword.css";
import { FaEnvelope } from "react-icons/fa";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");

    if (!email.trim()) {
      setErr("Please enter your email.");
      return;
    }

    try {
      setIsLoading(true);

      // TODO: yaha baad me API call lagayenge
      // example:
      await axios.post("https://improve-my-city-frvb.onrender.com/users/forgot-password", { email });

      // Abhi ke liye fake success message:
      setTimeout(() => {
        setIsLoading(false);
        setMsg("If this email exists, we have sent an OTP to reset your password.");
      }, 800);
    } catch (error) {
      setIsLoading(false);
      console.error("❌ Forgot password error:", error);
      setErr("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="fp-wrapper">
      <div className="fp-card">
        <div className="fp-header">
          <h2>Forgot Password</h2>
          <p>Enter your email and we will send you an OTP to reset your password.</p>
        </div>

        <form className="fp-form" onSubmit={handleSubmit}>
          <label className="fp-label">
            Email Address
            <div className="fp-input-wrap">
              <FaEnvelope className="fp-icon" />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="fp-input"
              />
            </div>
          </label>

          {err && <p className="fp-error">{err}</p>}
          {msg && <p className="fp-success">{msg}</p>}

          <button className="fp-btn" type="submit" disabled={isLoading}>
            {isLoading ? "Sending OTP..." : "Send OTP"}
          </button>
        </form>

        <button
          className="fp-back-btn"
          type="button"
          onClick={() => navigate("/login")}
        >
          ← Back to Login
        </button>
      </div>
    </div>
  );
};

export default ForgotPassword;
