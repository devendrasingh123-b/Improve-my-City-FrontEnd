import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaHome,
  FaIdCard,
  FaClipboardList,
  FaSignOutAlt,
  FaBell,
} from "react-icons/fa";
import "../AllCss/Navbar.css";


const Navbar = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const token = localStorage.getItem("token");
  const hasProfile = localStorage.getItem("hasProfile") === "true";

  /* 🔔 Fetch Notifications */
  useEffect(() => {
    if (!token) return;

    fetch("https://improve-my-city-frvb.onrender.com/notifications", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setUnreadCount(data.filter((n) => !n.isRead).length);
        }
      })
      .catch(() => {});
  }, [token]);

  /* ❌ Outside click close */
  useEffect(() => {
    const closeMenu = (e) => {
      if (!e.target.closest(".navbar")) {
        setMenuOpen(false);
      }
    };

    if (menuOpen) {
      document.addEventListener("click", closeMenu);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("click", closeMenu);
      document.body.style.overflow = "auto";
    };
  }, [menuOpen]);

  



  const goToHome = () => {
    navigate(currentUser?.role === "admin" ? "/admin-home" : "/home");
    setMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };



// this is for dark light systme

const [dark, setDark] = useState(
  localStorage.getItem("theme") === "dark"
);

useEffect(() => {
  if (dark) {
    document.body.classList.add("dark");
    localStorage.setItem("theme", "dark");
  } else {
    document.body.classList.remove("dark");
    localStorage.setItem("theme", "light");
  }
}, [dark]);


  

  return (
    <>
      <nav className="navbar">
        {/* Logo */}
        <div className="nav-logo" onClick={goToHome}>
          <h2 className="logo-text">ImproveMyCity</h2>
        </div>

        {/* Hamburger */}
        <div
          className={`menu-icon ${menuOpen ? "open" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            setMenuOpen((p) => !p);
          }}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Links */}
        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li onClick={goToHome}>
            <FaHome className="nav-icon" /> Home
          </li>

          {/* <li
            onClick={() => {
              if (!hasProfile) navigate("/create-id");
              setMenuOpen(false);
            }}
          >
            <FaIdCard className="nav-icon" />
            {hasProfile ? "ID Created" : "Create ID"}
          </li> */}

          <li
  className={`id-link ${hasProfile ? "disabled" : ""}`}
  onClick={() => {
    if (hasProfile) return;
    navigate("/create-id");
    setMenuOpen(false);
  }}
>
  <FaIdCard className="nav-icon" />
  {hasProfile ? "ID Created" : "Create ID"}
</li>


          {currentUser?.role === "user" && (
            <li
              onClick={() => {
                if (!token) navigate("/login");
                else if (!hasProfile) navigate("/create-id");
                else navigate("/create-issue");
                setMenuOpen(false);
              }}
            >
              <FaClipboardList className="nav-icon" /> Create Issue
            </li>
          )}

          {currentUser?.role === "user" && (
            <li
              className="notification-item"
              onClick={() => {
                navigate("/notifications");
                setMenuOpen(false);
              }}
            >
              <span className="bell-wrapper">
                <FaBell className="nav-icon" />
                {unreadCount > 0 && (
                  <span className="notification-count">
                    {unreadCount}
                  </span>
                )}
              </span>
              Notifications
            </li>
          )}


          <button
  onClick={() => setDark(!dark)}
  style={{
    marginLeft: "10px",
    padding: "6px 10px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer"
  }}
>
  {dark ? "🌙" : "☀️"}
</button>


          <li onClick={handleLogout}>
            <FaSignOutAlt className="nav-icon" /> Logout
          </li>
        </ul>
      </nav>

      {/* Background Overlay */}
      {/* {menuOpen && <div className="nav-overlay"></div>}
       */}

{menuOpen && (
  <div className="nav-overlay mobile-only"></div>
)}


    </>
  );
};

export default Navbar;
