// 📁 App.jsx ke top pe ye imports rahe
import './App.css';
import { Routes, Route, useNavigate, Navigate } from 'react-router-dom';
import { useEffect } from 'react';

import Signup from './components/Signup.jsx';
import Login from './components/Login.jsx';
import Home from './Routes/Home.jsx';
import MapComponent from './Routes/MapComponent.jsx';
import Navbar from './components/Navbar.jsx';
import IssueForm from './Routes/IssueForm.jsx';
import CreateId from './Routes/CreateId.jsx';
import AdminHome from './Routes/AdminHome.jsx';
import ForgotPassword from './Routes/ForgotPassword.jsx';
import ResetPassword from './Routes/ResetPassword.jsx';

// ✅ New guards
import ProtectedRoute from "./Routes/ProtectedRoute.jsx";
import AdminRoute from "./Routes/AdminRoute.jsx";
import GoogleSuccess from './components/GoogleSuccess.jsx';
import Notifications from './Routes/Notifications.jsx';
import Footer from './components/Footer.jsx';
import About from './components/About.jsx';

function AppWrapper() {
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (currentUser) {
      // ✅ Login hai → role check karo
      if (currentUser.role === "admin") {
        navigate("/admin-home", { replace: true });
      } else {
        navigate("/home", { replace: true });
      }
    } else {
      // ❌ Login nahi → login page par bhejo
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  return null; // 🔁 sirf redirect ke liye
}



function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* 🌟 Default Route → AppWrapper role ke hisab se redirect karega */}
        <Route path="/" element={<AppWrapper />} />

        {/* ❗ Public Routes */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

<Route path="/google-success" element={<GoogleSuccess />} />




        {/* ✅ Protected: Login required (user + admin dono) */}
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/map"
          element={
            <ProtectedRoute>
              <MapComponent />
            </ProtectedRoute>
          }
        />

        <Route
          path="/create-issue"
          element={
            <ProtectedRoute>
              <IssueForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/create-id"
          element={
            <ProtectedRoute>
              <CreateId />
            </ProtectedRoute>
          }
        />




<Route path="/notifications" element={
            <ProtectedRoute>
              <Notifications />
            </ProtectedRoute>
          } />


        {/* 🛡️ Admin-only route */}
        <Route
          path="/admin-home"
          element={
            <AdminRoute>
              <AdminHome />
            </AdminRoute>
          }
        />



<Route
  path="/about"
  element={
    <ProtectedRoute>
      <About />
    </ProtectedRoute>
  }
/>



        {/* ❌ Agar koi random route likh de */}
        <Route path="*" element={<Navigate to="/" replace />} />
      
      
    
      
      </Routes>
<Footer/>


    </>
  );
}

export default App;

