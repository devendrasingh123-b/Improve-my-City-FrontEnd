import { useNavigate } from "react-router-dom";
import "../AllCss/Footer.css"

function Footer() {
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  // ❌ Login nahi → footer bhi nahi
  if (!currentUser) return null;

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <footer className="footer">
      <div className="footer-links">
        {currentUser.role === "admin" ? (
          <>
            <span onClick={() => navigate("/admin-home")}>Home</span>
            <span onClick={() => navigate("/create-id")}>ID</span>
            <span onClick={logout}>Logout</span>
          </>
        ) : (
          <>
            <span onClick={() => navigate("/home")}>Home</span>
            <span onClick={() => navigate("/create-issue")}>Create Issue</span>
            <span onClick={() => navigate("/notifications")}>Notifications</span>
            <span onClick={() => navigate("/about")}>About</span>
            <span onClick={() => navigate("/map")}>Map (Google)</span>
            
            
            <span onClick={logout}>Logout</span>
          </>
        )}
      </div>

      <p className="footer-credit">Made by Devendra ❤️</p>
    </footer>
  );
}

export default Footer;
