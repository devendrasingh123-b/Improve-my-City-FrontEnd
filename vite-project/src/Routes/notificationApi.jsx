// src/api/notificationApi.js
import axios from "axios";

 const getUserNotifications = async (token) => {

    // let token = localStorage.getItem("token");

  const res = await axios.get(
    `https://improve-my-city-frvb.onrender.com/notifications`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.data;
};



 const markNotificationAsRead = async (id, token) => {
  const res = await fetch(
    `https://improve-my-city-frvb.onrender.com/notifications/${id}/read`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return res.json();
};


export { getUserNotifications, markNotificationAsRead };