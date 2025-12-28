// 📁 src/Routes/Home.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../AllCss/Home.css";

const Home = () => {
  const navigate = useNavigate();
  const [issues, setIssues] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showUserModal, setShowUserModal] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    const username = params.get("username");
    const email = params.get("email");
    const role = params.get("role");

    if (token) {
      localStorage.setItem("token", token);
      const currentUser = { username, email, role };
      localStorage.setItem("currentUser", JSON.stringify(currentUser));
      navigate("/home", { replace: true });
    }

    const fetchIssues = async () => {
      try {
        const res = await axios.get("https://improve-my-city-frvb.onrender.com/issue");
        setIssues(res.data);
      } catch (error) {
        console.error("❌ Error fetching issues:", error);
      }
    };

    fetchIssues();
  }, [navigate]);

  const toggleDetails = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const fetchUserDetails = async (userId) => {
    try {

      console.log(userId)
      const res = await axios.get(`https://improve-my-city-frvb.onrender.com/profile/${userId}`);
      setSelectedUser(res.data);
      setShowUserModal(true);
    } catch (error) {
      console.error("❌ Error fetching user:", error);
    }
  };


// Fetch profile by id OR accept populated object directly
// const fetchUserDetails = async (userOrId) => {
//   try {
//     // Agar populated object pass hua hai (name/photo already present) — directly use it
//     if (userOrId && typeof userOrId === "object" && (userOrId.name || userOrId.email)) {
//       setSelectedUser(userOrId);
//       setShowUserModal(true);
//       return;
//     }

//     // Otherwise assume it's an id (string)
//     const userId = userOrId;
//     if (!userId) return;

//     const token = localStorage.getItem("token");
//     const headers = token ? { Authorization: `Bearer ${token}` } : {};

//     const res = await axios.get(`https://improve-my-city-frvb.onrender.com/profile/${userId}`, { headers });

//     // support different response shapes
//     const user = res.data?.user || res.data || null;
//     if (!user) {
//       console.warn("Profile route returned no user:", res.data);
//       return;
//     }

//     setSelectedUser(user);
//     setShowUserModal(true);
//   } catch (error) {
//     console.error("❌ Error fetching user:", error);
//   }
// };




  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <div className="home-container">
      <h2 className="home-title">🧾 All Reported Issues</h2>

      <div className="issues-list">
        {issues.length === 0 ? (
          <p className="no-issues">No issues found yet.</p>
        ) : (
          issues.map((issue) => (
            <div className="issue-card" key={issue._id}>
              <div className="issue-header">
                <h3>{issue.title}</h3>
                <span className={`status ${issue.stage?.toLowerCase()}`}>
                  {issue.stage || "Pending"}
                </span>
              </div>

              <p className="issue-date">🕒 {formatDate(issue.createdAt)}</p>

              <button
                className="more-btn"
                onClick={() => toggleDetails(issue._id)}
              >
                {expandedId === issue._id ? "Hide Details" : "More"}
              </button>


{expandedId === issue._id && (
  <div className="issue-details">
    <p><b>Description:</b> {issue.description}</p>
    <p><b>Category:</b> {issue.category}</p>
    <p><b>Address:</b> {issue.address}</p>

    {issue.image && (
      <img src={issue.image} alt="Issue" className="issue-image" />
    )}

    <div style={{ marginTop: 8 }}>
      <button className="user-btn" onClick={() => fetchUserDetails(issue.user)}>
        Who Created This?
      </button>

      {/* If handledBy exists, show a button for admin who handled */}
      {issue.handledBy && (
        <button
          className="user-btn"
          style={{ marginLeft: 8 }}
          onClick={() => fetchUserDetails(issue.handledBy)}
        >
          Who Managed This?
        </button>
      )}
    </div>
  </div>
)}


              {/* {expandedId === issue._id && (
                <div className="issue-details">
                  <p><b>Description:</b> {issue.description}</p>
                  <p><b>Category:</b> {issue.category}</p>
                  <p><b>Address:</b> {issue.address}</p>

                  {issue.image && (
                    <img
                      src={issue.image}
                      alt="Issue"
                      className="issue-image"
                    />
                  )}

                  <button
                    className="user-btn"
                    onClick={() => fetchUserDetails(issue.user)}
                  >
                    Who Created This?
                  </button>
                </div>
              )} */}
            </div>
          ))
        )}
      </div>

      {/* ✅ User Info Modal */}
      {showUserModal && selectedUser && (
        <div className="modal-overlay" onClick={() => setShowUserModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowUserModal(false)}>✖</button>

            <div className="user-photo">
              <img src={selectedUser.photo} alt={selectedUser.name} />
            </div>

            <h3 className="user-name">{selectedUser.name}</h3>

            <div className="user-info">
              <p><b>📧 Email:</b> {selectedUser.email}</p>
              <p><b>🧑 Gender:</b> {selectedUser.gender}</p>
              <p><b>🎂 Age:</b> {selectedUser.age}</p>
              <p><b>🏙️ City:</b> {selectedUser.city}</p>
              <p><b>💬 Bio:</b> {selectedUser.bio}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;






