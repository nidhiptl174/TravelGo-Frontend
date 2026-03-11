import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      setError("Please fill all fields");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Invalid email or password");
        return;
      }

      // OTP sent successfully
      localStorage.setItem("otpEmail", formData.email);
      navigate("/otplogin");

    } catch (err) {
      setError("Server error. Try again.");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-container">

        <div className="login-left">
          <div className="login-card">
            <h2 className="logo">TravelEase</h2>
            <h1>Welcome Back</h1>
            <p className="subtitle">
              Login to continue your journey
            </p>

            {error && <div className="error-box">{error}</div>}

            <form onSubmit={handleLogin}>
              <div className="input-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="input-group">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="login-btn">
                LOGIN & VERIFY OTP
              </button>
            </form>

            <p className="register-text">
              Don’t have an account?{" "}
              <Link to="/register">Create Account</Link>
            </p>
          </div>
        </div>

        <div className="login-right"></div>

      </div>

      <style>{`
        .login-wrapper {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #e3ecff, #fdfbfb);
        }

        .login-container {
          width: 900px;
          height: 550px;
          display: flex;
          border-radius: 25px;
          overflow: hidden;
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.15);
          background: #ffffff;
        }

        .login-left {
          width: 45%;
          padding: 60px 50px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .login-card {
          width: 100%;
          max-width: 380px;
        }

        .logo {
          font-size: 14px;
          color: #888;
          margin-bottom: 15px;
        }

        .login-card h1 {
          font-size: 28px;
          color: #2469d7;
          margin-bottom: 5px;
        }

        .subtitle {
          font-size: 14px;
          color: #6c757d;
          margin-bottom: 25px;
        }

        .error-box {
          background: #ffe3e3;
          color: #d6336c;
          padding: 10px;
          border-radius: 8px;
          margin-bottom: 15px;
          text-align: center;
        }

        .input-group {
          margin-bottom: 20px;
        }

        .input-group label {
          font-size: 14px;
          font-weight: 600;
          color: #2469d7;
          display: block;
          margin-bottom: 6px;
        }

        .input-group input {
          width: 100%;
          padding: 12px;
          border-radius: 10px;
          border: 1px solid #ddd;
          outline: none;
          transition: 0.3s;
        }

        .input-group input:focus {
          border-color: #43b0ff;
          box-shadow: 0 0 10px rgba(67,176,255,0.3);
        }

        .login-btn {
          width: 100%;
          padding: 14px;
          border: none;
          border-radius: 12px;
          font-weight: 600;
          color: #fff;
          background: linear-gradient(135deg, #1330ec 0%, #0095ff 100%);
          cursor: pointer;
          transition: 0.3s;
        }

        .login-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 25px rgba(0,149,255,0.4);
        }

        .register-text {
          margin-top: 20px;
          font-size: 14px;
          color: #6c757d;
        }

        .register-text a {
          color: #43b0ff;
          font-weight: 600;
          text-decoration: none;
        }

        .register-text a:hover {
          text-decoration: underline;
        }

        .login-right {
          width: 55%;
          background-image: url("https://images.unsplash.com/photo-1501785888041-af3ef285b470");
          background-size: cover;
          background-position: center;
        }
      `}</style>
    </div>
  );
};

export default Login;