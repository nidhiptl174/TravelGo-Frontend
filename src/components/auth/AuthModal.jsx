import React from "react";
import { useNavigate } from "react-router-dom";
import { FaUserCircle, FaLock, FaTimes } from "react-icons/fa";

const AuthModal = ({ isOpen, onClose }) => {
    const navigate = useNavigate();

    if (!isOpen) return null;

    const handleLogin = () => {
        onClose();
        navigate("/login");
    };

    const handleRegister = () => {
        onClose();
        navigate("/register");
    };

    return (
        <div className="auth-modal-overlay">
            <div className="auth-modal-card">
                <button className="auth-modal-close" onClick={onClose}>
                    <FaTimes />
                </button>

                <div className="auth-modal-icon">
                    <div className="icon-pulse">
                        <FaLock />
                    </div>
                </div>

                <h2>Sign In Required</h2>
                <p>Please sign in to your TravelGo account to proceed with your booking and enjoy exclusive deals.</p>

                <div className="auth-modal-actions">
                    <button className="auth-btn login" onClick={handleLogin}>
                        Sign In
                    </button>
                    <button className="auth-btn register" onClick={handleRegister}>
                        Create Account
                    </button>
                </div>

                <div className="auth-modal-footer">
                    By continuing, you agree to our <span>Terms of Service</span> and <span>Privacy Policy</span>.
                </div>
            </div>

            <style>{`
        .auth-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(10, 20, 45, 0.85);
          backdrop-filter: blur(8px);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 10000;
          animation: modalFadeIn 0.3s ease;
        }

        .auth-modal-card {
          background: #ffffff;
          width: 90%;
          max-width: 450px;
          border-radius: 24px;
          padding: 40px;
          text-align: center;
          position: relative;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.4);
          transform: translateY(0);
          animation: modalSlideUp 0.4s cubic-bezier(0.23, 1, 0.32, 1);
        }

        .auth-modal-close {
          position: absolute;
          top: 20px;
          right: 20px;
          background: none;
          border: none;
          font-size: 20px;
          color: #94a3b8;
          cursor: pointer;
          transition: 0.3s;
        }

        .auth-modal-close:hover {
          color: #1a3a6b;
          transform: rotate(90deg);
        }

        .auth-modal-icon {
          display: flex;
          justify-content: center;
          margin-bottom: 25px;
        }

        .icon-pulse {
          width: 80px;
          height: 80px;
          background: rgba(56, 217, 245, 0.1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 32px;
          color: #38d9f5;
          position: relative;
        }

        .icon-pulse::after {
          content: "";
          position: absolute;
          width: 100%;
          height: 100%;
          border: 2px solid #38d9f5;
          border-radius: 50%;
          animation: pulseRing 1.5s infinite;
        }

        .auth-modal-card h2 {
          font-size: 24px;
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 12px;
        }

        .auth-modal-card p {
          color: #64748b;
          font-size: 15px;
          line-height: 1.6;
          margin-bottom: 30px;
        }

        .auth-modal-actions {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .auth-btn {
          width: 100%;
          padding: 14px;
          border-radius: 12px;
          font-weight: 700;
          font-size: 15px;
          cursor: pointer;
          transition: 0.3s;
          border: none;
        }

        .auth-btn.login {
          background: linear-gradient(135deg, #1e3a8a, #2563eb);
          color: white;
          box-shadow: 0 4px 15px rgba(37, 99, 235, 0.3);
        }

        .auth-btn.login:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(37, 99, 235, 0.4);
        }

        .auth-btn.register {
          background: #f1f5f9;
          color: #1e3a8a;
        }

        .auth-btn.register:hover {
          background: #e2e8f0;
        }

        .auth-modal-footer {
          margin-top: 25px;
          font-size: 12px;
          color: #94a3b8;
        }

        .auth-modal-footer span {
          color: #38d9f5;
          cursor: pointer;
          font-weight: 600;
        }

        @keyframes modalFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes modalSlideUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes pulseRing {
          0% { transform: scale(0.8); opacity: 0.5; }
          100% { transform: scale(1.3); opacity: 0; }
        }
      `}</style>
        </div>
    );
};

export default AuthModal;
