// src/components/Notifications.jsx
import { getUserNotifications, markNotificationAsRead } from "./notificationApi";
import { useEffect, useState } from "react";



function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    getUserNotifications(token)
      .then((data) => setNotifications(data))
      .catch((err) => console.log(err));
  }, []);



  const handleRead = async (id) => {
  try {
    await markNotificationAsRead(id, token);

    // 🔥 UI update without refetch
    setNotifications((prev) =>
      prev.map((n) =>
        n._id === id ? { ...n, isRead: true } : n
      )
    );
  } catch (err) {
    console.log("Mark read error", err);
  }
};


console.log("Notifications:", notifications)

  return (
    <div>
      <h2>🔔 Notifications</h2>

      {notifications.length === 0 ? (
        <p>No notifications</p>
      ) : (
        notifications.map((n) => (
  <div
    key={n._id}
    onClick={() => handleRead(n._id)}   // 👈 ADD THIS
    style={{
      padding: "10px",
      borderBottom: "1px solid #ddd",
      background: n.isRead ? "#fff" : "#eef6ff",
      cursor: "pointer",
    }}
  >
    <h4>{n.title}</h4>
    <p>{n.message}</p>
    <small>Status: {n.stage}</small>
  </div>
))

      )}
    </div>
  );
}

export default Notifications;
