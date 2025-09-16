import React, { useEffect, useState } from "react";
import api from "../utils/api";
import { clearToken } from "../utils/auth";
import Loader from "../components/Loader";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true);
      try {
        const res = await api.get("/test"); // Fetch user info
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

  return (
    <div className="container">
      <h2>Welcome, {user?.username || "User"}!</h2>
      <p>This is your dashboard.</p>
      <button onClick={() => navigate("/profile")} style={{ margin: "10px" }}>
        Go to Profile
      </button>
      <button
        onClick={handleLogout}
        style={{ margin: "10px", background: "#f44336", color: "#fff" }}
      >
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
