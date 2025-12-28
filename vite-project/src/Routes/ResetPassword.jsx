// 📁 src/Routes/ResetPassword.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../AllCss/ResetPassword.css";
import { FaLock } from "react-icons/fa";

const ResetPassword = () => {
  const navigate = useNavigate();
  const [token, setToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  // URL se token nikalna
  useEffect(() => {
    const params = new URLSearchParams(window.location.search); 
    const t = params.get("token");

    

    if (!t) {
      setErr("Invalid or missing reset link.");
    }
    setToken(t || "");
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");

    if (!token) {
      setErr("Reset link is invalid or expired.");
      return;
    }

    if (!newPassword.trim()) {
      setErr("Please enter a new password.");
      return;
    }

    if (newPassword.length < 6) {
      setErr("Password should be at least 6 characters long.");
      return;
    }

    if (newPassword !== confirm) {
      setErr("New password and confirm password do not match.");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(
        `https://improve-my-city-frvb.onrender.com/users/reset-password?token=${token}`,
        { newPassword }
      );

      setMsg(res.data?.message || "Password reset successful.");
      setNewPassword("");
      setConfirm("");

      // 2–3 sec baad login pe bhejna
      setTimeout(() => {
        navigate("/login");
      }, 2500);
    } catch (error) {
      console.error("Reset password error:", error);
      const apiMsg = error?.response?.data?.message;
      setErr(apiMsg || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rp-wrapper">
      <div className="rp-card">
        <div className="rp-header">
          <h2>Reset Password</h2>
          <p>
            Enter a new password for your account. Make sure it is something
            strong and only you know.
          </p>
        </div>

        <form className="rp-form" onSubmit={handleSubmit}>
          <label className="rp-label">
            New Password
            <div className="rp-input-wrap">
              <FaLock className="rp-icon" />
              <input
                type="password"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="rp-input"
              />
            </div>
          </label>

          <label className="rp-label">
            Confirm Password
            <div className="rp-input-wrap">
              <FaLock className="rp-icon" />
              <input
                type="password"
                placeholder="Re-enter new password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                className="rp-input"
              />
            </div>
          </label>

          {err && <p className="rp-error">{err}</p>}
          {msg && <p className="rp-success">{msg}</p>}

          <button className="rp-btn" type="submit" disabled={loading || !token}>
            {loading ? "Updating..." : "Update Password"}
          </button>
        </form>

        <button
          className="rp-back-btn"
          type="button"
          onClick={() => navigate("/login")}
        >
          ← Back to Login
        </button>
      </div>
    </div>
  );
};

export default ResetPassword;
