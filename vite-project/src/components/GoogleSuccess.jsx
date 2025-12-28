import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";

const GoogleSuccess = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();

  useEffect(() => {
    const token = params.get("token");
    const username = params.get("username");
    const role = params.get("role");
    const email = params.get("email");
    const loginId = params.get("loginId");  

    // ❌ safety check
    if (!token || !loginId) {
      navigate("/login");
      return;
    }

    // ✅ 1. Save token
    localStorage.setItem("token", token);

    // ✅ 2. Save user
    const currentUser = {
      username,
      email,
      role,
      loginId,
    };

    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    // ✅ 3. PROFILE CHECK from DB
    axios
      .get(`https://improve-my-city-frvb.onrender.com/profile/${loginId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        // 👉 profile mil gayi
        localStorage.setItem("hasProfile", "true");

        if (role === "admin") {
          navigate("/admin-home");
        } else {
          navigate("/home");
        }
      })
      .catch(() => {
        // 👉 profile nahi mili
        localStorage.setItem("hasProfile", "false");
        navigate("/create-id");
      });
  }, []);

  return <p>Logging you in with Google...</p>;
};

export default GoogleSuccess;



// import { useEffect } from "react";
// import { useNavigate, useSearchParams } from "react-router-dom";

// const GoogleSuccess = () => {
//   const navigate = useNavigate();
//   const [params] = useSearchParams();

//   useEffect(() => {
//     const token = params.get("token");
//     const name = params.get("name") || params.get("username");
//     const role = params.get("role");
//     const email = params.get("email");
//     const loginId = params.get("loginId");

//     if (!token) {
//       navigate("/login");
//       return;
//     }

//     // ✅ Save token
//     localStorage.setItem("token", token);

//     // ✅ Save user
//     const currentUser = {
//       name,
//       email,
//       role,
//       loginId
//     };

//     localStorage.setItem("currentUser", JSON.stringify(currentUser));




//     // ⏳ default profile false (baad me check karenge)
//     localStorage.setItem("hasProfile", "false");

//     // ✅ Role based redirect
//     if (role === "admin") {
//       navigate("/admin-home");
//     } else {
//       navigate("/home");
//     }
//   }, []);

//   return <p>Signing you in with Google...</p>;
// };

// export default GoogleSuccess;
