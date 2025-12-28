import React, { useEffect, useState } from "react";
import axios from "axios";
import "../AllCss/AdminHome.css";
import AdminAnalytics from "./AdminAnalytics";

const AdminHome = () => {
  const [issues, setIssues] = useState([]);
  const [expandedId, setExpandedId] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showUserModal, setShowUserModal] = useState(false);



  // =============================================
  //  📊 NEW STATES FOR FILTERS & SORTING & COUNT
  // =============================================
  const [filterStage, setFilterStage] = useState("All");
  const [filterCategory, setFilterCategory] = useState("All");
  const [sortBy, setSortBy] = useState("latest");
  // =============================================



  // Logged in Admin ID
  const currentAdmin = JSON.parse(localStorage.getItem("currentUser"));
  let currentAdminId = currentAdmin.loginId;



  // Fetch Issues From Backend
  useEffect(() => {
    const fetchIssues = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("https://improve-my-city-frvb.onrender.com/issue", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setIssues(res.data);
      } catch (error) {
        console.error("❌ Error fetching issues:", error);
      }
    };
    fetchIssues();
  }, []);



  // =============================================
  //  📊 ANALYTICS VALUES
  // =============================================
  const totalIssues = issues.length;
  const pendingCount = issues.filter(i => i.stage === "Pending").length;
  const inProgressCount = issues.filter(i => i.stage === "In Progress").length;
  const resolvedCount = issues.filter(i => i.stage === "Resolved" || i.stage === "Completed").length;

  const categoryOptions = Array.from(new Set(issues.map(i => i.category).filter(Boolean)));
  console.log(categoryOptions)
  // =============================================



  // Show & Hide Details
  const toggleDetails = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };



  // Fetching Profile Data For Modal
  const fetchUserDetails = async (userId) => {
    try {
      const res = await axios.get(`https://improve-my-city-frvb.onrender.com/profile/${userId}`);
      setSelectedUser(res.data);
      setShowUserModal(true);
    } catch (error) {
      console.error("❌ Error fetching user details:", error);
    }
  };

const hasProfile = localStorage.getItem("hasProfile")


 

  // Update Status + Admin Restriction
  const updateStatus = async (issue, newStatus) => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Login Expired! Please Login Again.");
        return;
      }

      if (issue.handledBy && issue.handledBy !== currentAdminId) {
        alert("This issue is already assigned to another admin.");
        return;
      }

 if (!hasProfile) {
    alert("Please create your profile first");
    return; // ⛔ stop here
  }

      const res = await axios.put(
        `https://improve-my-city-frvb.onrender.com/issue/issues/${issue._id}`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const updatedIssue = res.data.issue || { ...issue, stage: newStatus };
      setIssues(prev => prev.map(it => (it._id === issue._id ? updatedIssue : it)));
    } catch (error) {
      console.error("❌ Status Update Failed:", error);
      alert("Something went wrong!");
    }
  };



  // Date Format
  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };



  // =============================================
  //  📌 FILTER AND SORT FUNCTION
  // =============================================
  const getFilteredIssues = () => {
    let data = [...issues];

    if (filterStage !== "All") {
      data = data.filter(i => i.stage === filterStage);
    }
    if (filterCategory !== "All") {
      data = data.filter(i => i.category === filterCategory);
    }

    if (sortBy === "latest") {
      data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortBy === "oldest") {
      data.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    }

    return data;
  };
  // =============================================



  return (
    <div className="admin-container">

      <h2 className="admin-title">⚙️ Admin Control Panel</h2>

{/* Analytics Section */}
<div className="analytics-section">
  <h3>📊 Analytics</h3>
  
  <AdminAnalytics issues={issues} />
</div>


      {/* ================= 📊 Analytics Section ================ */}
      <div className="admin-stats">
        <div className="stat-card total"><p>Total</p><h3>{totalIssues}</h3></div>
        <div className="stat-card pending"><p>Pending</p><h3>{pendingCount}</h3></div>
        <div className="stat-card inprogress"><p>In Progress</p><h3>{inProgressCount}</h3></div>
        <div className="stat-card resolved"><p>Resolved</p><h3>{resolvedCount}</h3></div>
      </div>



      {/* ================= 🔍 Filters Section ================ */}
      <div className="admin-filters">
        <select value={filterStage} onChange={(e) => setFilterStage(e.target.value)}>
          <option value="All">All Stages</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Resolved">Resolved</option>
          
        </select>

        <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
          <option value="All">All Categories</option>
          {categoryOptions.map(cat => (
            <option key={cat}>{cat}</option>
          ))}
        </select>

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="latest">Latest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>



      {/* ================= Issue List (Same Your Code) ================ */}
      <div className="issues-list">
        {getFilteredIssues().length === 0 ? (
          <p className="no-issues">No Issues Found.</p>
        ) : (
          getFilteredIssues().map((issue) => {
            const isLocked = issue.handledBy && issue.handledBy !== currentAdminId;

            return (
              <div className="issue-card" key={issue._id}>

                <div className="issue-header">
                  <h3>{issue.title}</h3>
                  <span className={`status ${issue.stage?.toLowerCase()}`}>
                    {issue.stage || "Pending"}
                  </span>
                </div>

                <p className="issue-date">🕒 {formatDate(issue.createdAt)}</p>

                {issue.handledBy && (
                  <p className="issue-handled-by"><b>Handled By:</b> {issue.handledBy}</p>
                )}

                <div className="status-control">
                  <label>Status:</label>
                  <select
                    value={issue.stage || "Pending"}
                    disabled={isLocked}
                    onChange={(e) => updateStatus(issue, e.target.value)}>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Completed</option>
                  </select>
                </div>

                <button className="more-btn" onClick={() => toggleDetails(issue._id)}>
                  {expandedId === issue._id ? "Hide Details" : "More"}
                </button>

                {expandedId === issue._id && (
                  <div className="issue-details">
                    <p><b>Description:</b> {issue.description}</p>
                    <p><b>Category:</b> {issue.category}</p>
                    <p><b>Address:</b> {issue.address}</p>

                    {issue.image && <img src={issue.image} className="issue-image" alt="issue" />}

                    <button className="user-btn" onClick={() => fetchUserDetails(issue.user)}>
                      Who Created This?
                    </button>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>



      {/* ================= User Modal (Same Your Code) ================ */}
      {showUserModal && selectedUser && (
        <div className="modal-overlay" onClick={() => setShowUserModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setShowUserModal(false)}>✖</button>
            <img src={selectedUser.photo} alt="" className="user-photo" />
            <h3>{selectedUser.name}</h3>
            <p><b>Email:</b> {selectedUser.email}</p>
            <p><b>Gender:</b> {selectedUser.gender}</p>
            <p><b>Age:</b> {selectedUser.age}</p>
            <p><b>City:</b> {selectedUser.city}</p>
            <p><b>Bio:</b> {selectedUser.bio}</p>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminHome;
