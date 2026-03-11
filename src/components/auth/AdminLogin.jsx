import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { motion } from "framer-motion";
import {
  FaUserShield,
  FaEye,
  FaEyeSlash,
  FaEnvelope,
  FaLock,
  FaPlaneDeparture,
} from "react-icons/fa";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      setError("Please fill in all fields.");
      return;
    }

    try {
      setLoading(true);

      if (
        formData.email === "admin@gmail.com" &&
        formData.password === "admin@1234"
      ) {
        localStorage.setItem("adminToken", "admin-auth-token");
        localStorage.setItem("adminName", "Nidhi Patel");
        navigate("/admin");
      } else {
        setError("Invalid email or password");
      }
    } catch (err) {
      setError("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        background:
          "linear-gradient(135deg, #00b4db, #0083b0, #4facfe, #43e97b)",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          width: "850px",
          borderRadius: "20px",
          overflow: "hidden",
          boxShadow: "0 25px 60px rgba(0,0,0,0.25)",
          background: "#ffffff",
        }}
        className="row g-0"
      >
        {/* Left Travel Visual Panel */}
        <div
          className="col-md-6 d-flex flex-column justify-content-center align-items-center text-white p-5"
          style={{
            background:
              "linear-gradient(135deg, #2193b0, #6dd5ed)",
          }}
        >
          <FaPlaneDeparture size={50} className="mb-3" />
          <h2 className="fw-bold">TravelGo Admin</h2>
          <p style={{ opacity: 0.9 }}>
            Manage bookings, destinations & travelers
          </p>
        </div>

        {/* Right Login Panel */}
        <div className="col-md-6 p-5">
          <div className="mb-4">
            <h3 className="fw-bold text-dark">Welcome Back 👋</h3>
            <p className="text-muted">Login to your dashboard</p>
          </div>

          {error && (
            <div className="alert alert-danger py-2 text-center small">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Email */}
            <div className="mb-3 position-relative">
              <FaEnvelope
                style={{
                  position: "absolute",
                  top: "14px",
                  left: "12px",
                  color: "#0083b0",
                }}
              />
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Admin Email"
                value={formData.email}
                onChange={handleChange}
                style={{
                  paddingLeft: "40px",
                  borderRadius: "10px",
                }}
              />
            </div>

            {/* Password */}
            <div className="mb-4 position-relative">
              <FaLock
                style={{
                  position: "absolute",
                  top: "14px",
                  left: "12px",
                  color: "#0083b0",
                }}
              />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                className="form-control"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                style={{
                  paddingLeft: "40px",
                  paddingRight: "40px",
                  borderRadius: "10px",
                }}
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  top: "14px",
                  right: "12px",
                  cursor: "pointer",
                  color: "#6c757d",
                }}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="btn w-100 fw-bold"
              style={{
                background: "linear-gradient(135deg, #2193b0, #6dd5ed)",
                border: "none",
                color: "#fff",
                borderRadius: "10px",
                padding: "10px",
              }}
            >
              {loading ? (
                <span className="spinner-border spinner-border-sm"></span>
              ) : (
                "LOGIN"
              )}
            </button>
          </form>

          <div className="mt-4 text-center text-muted small">
            TravelGo Admin Panel • 2026
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;