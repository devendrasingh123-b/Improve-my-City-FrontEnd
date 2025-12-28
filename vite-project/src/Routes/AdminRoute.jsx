// ✅ Sirf admin role ko allow karega
import React from "react";
import { Navigate } from "react-router-dom";

const AdminRoute = ({ children }) => {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  if (!currentUser) {
    // ❌ Login hi nahi hai
    return <Navigate to="/login" replace />;
  }

  if (currentUser.role !== "admin") {
    // ❌ Admin nahi hai, user ko home par bhej do
    return <Navigate to="/home" replace />;
  }

  // ✅ Admin hai → admin page dikhado
  return children;
};

export default AdminRoute;
