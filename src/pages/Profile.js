import React, { useEffect, useState } from "react";
import api from "../utils/api";
import { clearToken } from "../utils/auth";
import Loader from "../components/Loader";
import { useNavigate } from "react-router-dom";

function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true);
      try {
        const res = await api.get("/test"); // Your protected endpoint
        setUser(res.data);
      } catch (err) {
        clearToken();
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [navigate]);

  const handleLogout = () => {
    clearToken();
    navigate("/login");
  };

  if (loading) return <Loader />;
  if (!user) return <p>{error || "User data not available"}</p>;

  return (
    <div className="container">
      <h2>Profile</h2>
      <p><strong>Username:</strong> {user.username || "N/A"}</p>
      <p><strong>Email:</strong> {user.email || "N/A"}</p>

      <div style={{ display: "flex", justifyContent: "center", gap: "15px", marginTop: "20px" }}>
        <button
          onClick={() => navigate("/dashboard")}
          style={{
            flex: 1,
            padding: "10px 0",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            background: "#1976d2",
            color: "#fff",
            fontWeight: "bold",
          }}
        >
          Back to Dashboard
        </button>

        <button
          onClick={handleLogout}
          style={{
            flex: 1,
            padding: "10px 0",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            background: "#f44336",
            color: "#fff",
            fontWeight: "bold",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Profile;
