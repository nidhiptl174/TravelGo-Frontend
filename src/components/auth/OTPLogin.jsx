import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const OTPLogin = () => {
  const navigate = useNavigate();
  const inputRefs = useRef([]);

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [timer, setTimer] = useState(120);

  // 🔐 Prevent refresh issue
  useEffect(() => {
    const email = localStorage.getItem("otpEmail");

    if (!email) {
      navigate("/login");
    }
  }, [navigate]);

  // ⏳ Timer Countdown
  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          navigate("/login");
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [navigate]);

  // Handle OTP input
  const handleChange = (value, index) => {
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  // Backspace focus
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  // ✅ Verify OTP with Backend
  const handleVerify = async (e) => {
    e.preventDefault();
    setError("");

    const enteredOtp = otp.join("");
    const email = localStorage.getItem("otpEmail");

    if (enteredOtp.length !== 6) {
      setError("Please enter complete OTP");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/verify-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          otp: enteredOtp,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Invalid OTP");
        return;
      }

      // ✅ Store token & role
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      localStorage.setItem("currentUser", JSON.stringify({ name: data.name, role: data.role }));

      // Redirect based on role
      localStorage.removeItem("otpEmail");
      if (data.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }

    } catch (err) {
      setError("Server error. Try again.");
    }
  };

  return (
    <div className="otp-wrapper">
      <div className="otp-card">
        <h2>Verify OTP</h2>
        <p>Enter the 6-digit OTP sent to your email</p>

        {error && <div className="error">{error}</div>}

        <form onSubmit={handleVerify}>
          <div className="otp-inputs">
            {otp.map((digit, index) => (
              <input
                key={index}
                type="text"
                maxLength="1"
                value={digit}
                ref={(el) => (inputRefs.current[index] = el)}
                onChange={(e) => handleChange(e.target.value, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
              />
            ))}
          </div>

          <button type="submit">VERIFY & CONTINUE</button>
        </form>

        <div className="timer">
          Expires in: {Math.floor(timer / 60)}:
          {timer % 60 < 10 ? "0" : ""}
          {timer % 60}
        </div>
      </div>

      <style>{`
        .otp-wrapper {
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #e3ecff, #fdfbfb);
        }

        .otp-card {
          background: white;
          padding: 40px;
          border-radius: 20px;
          box-shadow: 0 20px 50px rgba(0,0,0,0.1);
          text-align: center;
          width: 400px;
        }

        .otp-card h2 {
          font-size: 26px;
          color: #2469d7;
        }

        .otp-card p {
          font-size: 14px;
          color: #6c757d;
          margin-bottom: 20px;
        }

        .otp-inputs {
          display: flex;
          justify-content: space-between;
          margin: 20px 0;
        }

        .otp-inputs input {
          width: 45px;
          height: 55px;
          font-size: 22px;
          text-align: center;
          border-radius: 10px;
          border: 1px solid #ccc;
          outline: none;
          transition: 0.3s;
        }

        .otp-inputs input:focus {
          border-color: #0095ff;
          box-shadow: 0 0 8px rgba(0,149,255,0.4);
        }

        button {
          width: 100%;
          padding: 12px;
          border: none;
          border-radius: 10px;
          background: linear-gradient(135deg, #1330ec, #0095ff);
          color: white;
          font-weight: 600;
          cursor: pointer;
          transition: 0.3s;
        }

        button:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 25px rgba(0,149,255,0.4);
        }

        .error {
          color: red;
          margin-top: 10px;
        }

        .timer {
          margin-top: 15px;
          font-size: 14px;
          color: #555;
        }
      `}</style>
    </div>
  );
};

export default OTPLogin;