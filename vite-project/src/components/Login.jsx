import React, { useState,useEffect } from "react";
import "./Auth.css";
import { FaGoogle } from "react-icons/fa";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  // ================== LOGIN SUBMIT ==================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "https://improve-my-city-frvb.onrender.com/users/login",
        loginData
      );

      console.log("Login Response:", response.data);

      if (response.status === 200) {
        // 🎯 1) Token & user data
        const token = response.data.token;
        const userData = response.data.userdata; // backend se aaya hua user object

        // 🆔 Try to safely get userId / loginId from userdata

        const loginId =
          userData.loginId // backend me jo naam ho uske hisab se

          console.log(loginId)

        // 🎯 2) currentUser jo hum app me use karenge
        const currentUser = {
          ...userData,
          loginId, // ensure ki loginId hamesha ho
        };

        // ✅ Save token & user in localStorage
        localStorage.setItem("token", token);
        localStorage.setItem("currentUser", JSON.stringify(currentUser));

        // 🎯 3) Profile check → hasProfile flag set karna
        try {
          // Yaha assume kar rahe hain tumhara route hai:
          // GET  /profile/:userId
          const profRes = await axios.get(
            `https://improve-my-city-frvb.onrender.com/profile/${loginId}`,
            {
              headers: { Authorization: `Bearer ${token}` },
            }
          );


          console.log(profRes.data)

          if (profRes.data) {
            // profile mili
            localStorage.setItem("hasProfile", "true");
          } else {
            localStorage.setItem("hasProfile", "false");
          }
        } catch (err) {
          // generally 404 / koi error → profile nahi bani
          console.warn(
            "Profile check failed, assuming NO profile. Status:",
            err?.response?.status
          );
          localStorage.setItem("hasProfile", "false");
        }

        // 🎯 4) Role ke hisaab se redirect
        const role = currentUser.role;
        alert("Login successful! Redirecting...");

        if (role === "admin") {
          navigate("/admin-home");
        } else {
          navigate("/home");
        }
      } else {
        alert("Invalid credentials. Please try again.");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Login failed. Please check your email or password.");
    }
  };

  // ================== GOOGLE LOGIN ==================
  const handleGoogleLogin = () => {
    window.location.href = "https://improve-my-city-frvb.onrender.com/users/auth/google";
  };





  // ================== JSX ==================
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Login</h2>

        <form onSubmit={handleSubmit} className="auth-form">
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={loginData.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={loginData.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn primary-btn">
            Login
          </button>
        </form>

        <div className="divider">or</div>

        <div className="oauth-buttons">
          <button className="btn google-btn" onClick={handleGoogleLogin}>
            <FaGoogle className="icon" /> Google
          </button>

          <button
            className="btn link-btn"
            onClick={() => navigate("/forgot-password")}
          >
            Forgot Password?
          </button>
        </div>

        <p className="switch-text">
          Don't have an account? <a href="/signup">Sign Up</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
