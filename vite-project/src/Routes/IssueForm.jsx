import React, { useState } from "react";
import "../AllCss/IssueForm.css";
import { toast } from "react-toastify";
import axios from "axios";
import IssueMap from "./IssueMap";
import L from "leaflet";
import { cityBoundaries } from "../utils/cityBoundaries";
import { useNavigate } from "react-router-dom";

const IssueForm = () => {
  const navigate = useNavigate();

  const [marker, setMarker] = useState(null);
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false); // 🔄 loading state

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    image: null,
  });

  const token = localStorage.getItem("token");

  /* =========================
     DELHI BOUNDARY CHECK
     ========================= */
  const isInsideDelhi = (latlng) => {
    const layer = L.geoJSON(cityBoundaries.Delhi);
    return layer.getBounds().contains(latlng);
  };

  /* =========================
     🔍 ADDRESS SEARCH (OSM)
     ========================= */
  const searchLocation = async () => {
    if (!address.trim()) {
      toast.error("Please enter address");
      return;
    }

    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${address}`,
        {
          headers: {
            "User-Agent": "ImproveMyCity/1.0",
          },
        }
      );

      const data = await res.json();

      if (data.length === 0) {
        toast.error("Location not found");
        return;
      }

      const location = {
        lat: parseFloat(data[0].lat),
        lng: parseFloat(data[0].lon),
      };

      if (!isInsideDelhi(location)) {
        toast.error("❌ Location must be inside Delhi only");
        return;
      }

      setMarker(location);
    } catch {
      toast.error("Search failed");
    }
  };

  /* =========================
     INPUT HANDLER
     ========================= */
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  /* =========================
     FORM SUBMIT
     ========================= */

const handleSubmit = async (e) => {
  e.preventDefault();

  // ❌ STRICT VALIDATION
  if (
    !formData.title.trim() ||
    !formData.description.trim() ||
    !formData.category ||
    !marker
  ) {
    alert(
      "❗ Please complete all required fields.\n\n" +
      "• Issue Title\n" +
      "• Description\n" +
      "• Category\n" +
      "• Location on Map"
    );
    return; // ⛔ submit yahin ruk jayega
  }

  try {
    const data = new FormData();
    data.append("title", formData.title);
    data.append("description", formData.description);
    data.append("category", formData.category);
    data.append("address", address);
    data.append(
      "location",
      JSON.stringify({ lat: marker.lat, lng: marker.lng })
    );

    if (formData.image) {
      data.append("image", formData.image);
    }

    // 🔄 LOADING TOAST
    const toastId = toast.loading("⏳ Submitting issue...");

    await axios.post(
      "https://improve-my-city-frvb.onrender.com/issue/issues",
      data,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    toast.update(toastId, {
      render: "✅ Issue submitted successfully",
      type: "success",
      isLoading: false,
      autoClose: 2000,
    });

    alert(
      "✅ Aapka issue successfully create ho gaya hai.\n\n" +
      "📩 Iski updates aapko Email aur Notifications ke madhyam se milti rahengi."
    );

    // 🔄 RESET
    setFormData({
      title: "",
      description: "",
      category: "",
      image: null,
    });
    setAddress("");
    setMarker(null);

    setTimeout(() => {
      navigate("/home");
    }, 2000);

  } catch (err) {
    toast.error("❌ Submission failed. Please try again.");
  }
};


  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   // 🔒 Frontend validation
  //   if (
  //     !formData.title.trim() ||
  //     !formData.description.trim() ||
  //     !formData.category ||
  //     !marker
  //   ) {
  //     toast.error("Please fill all fields and select location");
  //     return;
  //   }

  //   if (!token) {
  //     toast.error("Please login first");
  //     return;
  //   }

  //   try {
  //     setLoading(true); // 🔄 start animation

  //     const data = new FormData();
  //     data.append("title", formData.title);
  //     data.append("description", formData.description);
  //     data.append("category", formData.category);
  //     data.append("address", address);
  //     data.append(
  //       "location",
  //       JSON.stringify({ lat: marker.lat, lng: marker.lng })
  //     );

  //     if (formData.image) {
  //       data.append("image", formData.image);
  //     }

  //     await axios.post(
  //       "https://improve-my-city-frvb.onrender.com/issue/issues",
  //       data,
  //       {
  //         headers: {
  //           Authorization: `Bearer ${token}`,
  //         },
  //       }
  //     );

  //     toast.success("✅ Issue successfully created");

  //     setTimeout(() => {
  //       alert(
  //         "🎉 Aapka issue successfully create ho gaya hai.\n\n" +
  //           "📩 Iski updates aapko Email aur Notifications ke madhyam se milti rahengi."
  //       );
  //       navigate("/home");
  //     }, 1200);

  //     // 🔄 reset form
  //     setFormData({
  //       title: "",
  //       description: "",
  //       category: "",
  //       image: null,
  //     });
  //     setAddress("");
  //     setMarker(null);
  //   } catch {
  //     toast.error("Submission failed");
  //   } finally {
  //     setLoading(false); // 🔄 stop animation
  //   }
  // };

  return (
    <div className="issue-container">
      <h2>📝 Report an Issue</h2>

      <form className="issue-form" onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Issue title"
          value={formData.title}
          onChange={handleChange}
          disabled={loading}
        />

        <textarea
          name="description"
          placeholder="Describe issue"
          value={formData.description}
          onChange={handleChange}
          disabled={loading}
        />

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          disabled={loading}
        >
          <option value="">Select Category</option>
          <option value="road">🚧 Road</option>
          <option value="garbage">🗑️ Garbage</option>
          <option value="electricity">💡 Electricity</option>
          <option value="water">🚰 Water</option>
        </select>

        <input
          type="file"
          name="image"
          onChange={handleChange}
          disabled={loading}
        />

        {/* 🔍 Address Search */}
        <div className="address-box">
          <input
            placeholder="Search address (Delhi only)"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            disabled={loading}
          />
          <button type="button" onClick={searchLocation} disabled={loading}>
            Search
          </button>
        </div>

        {/* 🗺️ Leaflet Map */}
        <IssueMap marker={marker} setMarker={setMarker} />

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? "Creating Issue..." : "Submit Issue 🚀"}
        </button>
      </form>
    </div>
  );
};

export default IssueForm;
