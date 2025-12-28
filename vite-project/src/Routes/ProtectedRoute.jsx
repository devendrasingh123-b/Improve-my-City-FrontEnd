// ✅ Sirf logged-in user ko allow karega (user + admin dono)
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (!currentUser) {
    // ❌ User login nahi hai
    return <Navigate to="/login" replace />;
  }

  // ✅ Login hai, page show karo
  return children;
};

export default ProtectedRoute;
