import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ✅ Handle Register (Backend Connected)
  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    const { username, email, password } = formData;

    if (!username || !email || !password) {
      setError("Please fill all fields");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("http://localhost:5000/api/auth/user/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          email,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Registration failed");
        setLoading(false);
        return;
      }

      // ✅ After successful register → redirect to login
      alert("Registration successful! Please login.");
      navigate("/login");

    } catch (err) {
      setError("Server error. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-wrapper">
      <div className="register-container">

        <div className="register-left">
          <div className="register-card">

            <h2 className="logo">TravelGo</h2>
            <h1>Create Account</h1>
            <p className="subtitle">
              Start your journey with us
            </p>

            {error && <div className="error-box">{error}</div>}

            <form onSubmit={handleRegister}>

              <div className="input-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="username"
                  placeholder="Enter your full name"
                  value={formData.username}
                  onChange={handleChange}
                />
              </div>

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
                  placeholder="Create secure password"
                  value={formData.password}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="register-btn">
                {loading ? "Creating..." : "CREATE ACCOUNT"}
              </button>

            </form>

            <p className="login-text">
              Already have an account?{" "}
              <Link to="/login">Login Here</Link>
            </p>

          </div>
        </div>

        <div className="register-right"></div>

      </div>

      <style>{`
        .register-wrapper {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #e3ecff, #fdfbfb);
          padding: 20px;
        }

        .register-container {
          width: 950px;
          height: 580px;
          display: flex;
          border-radius: 25px;
          overflow: hidden;
          box-shadow: 0 30px 60px rgba(0,0,0,0.15);
          background: white;
        }

        .register-left {
          width: 45%;
          padding: 60px 50px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .register-card {
          width: 100%;
          max-width: 380px;
        }

        .logo {
          font-size: 14px;
          color: #888;
          margin-bottom: 15px;
        }

        .register-card h1 {
          font-size: 28px;
          color: #2469d7;
          margin-bottom: 5px;
        }

        .subtitle {
          font-size: 14px;
          color: #6c757d;
          margin-bottom: 25px;
        }

        .input-group {
          margin-bottom: 18px;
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

        .register-btn {
          width: 100%;
          padding: 14px;
          border: none;
          border-radius: 12px;
          font-weight: 600;
          color: white;
          background: linear-gradient(135deg, #1330ec, #0095ff);
          cursor: pointer;
          transition: 0.3s;
        }

        .register-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 25px rgba(0,149,255,0.4);
        }

        .login-text {
          margin-top: 20px;
          font-size: 14px;
          color: #6c757d;
        }

        .login-text a {
          color: #43b0ff;
          font-weight: 600;
          text-decoration: none;
        }

        .login-text a:hover {
          text-decoration: underline;
        }

        .error-box {
          background: #ffe3e3;
          color: #d6336c;
          padding: 10px;
          border-radius: 8px;
          margin-bottom: 15px;
          font-size: 14px;
          text-align: center;
        }

        .register-right {
          width: 55%;
          background-image: url("https://images.unsplash.com/photo-1507525428034-b723cf961d3e");
          background-size: cover;
          background-position: center;
        }

        @media (max-width: 992px) {
          .register-container {
            flex-direction: column;
            height: auto;
          }

          .register-left,
          .register-right {
            width: 100%;
            height: 400px;
          }
        }
      `}</style>
    </div>
  );
};

export default Register;