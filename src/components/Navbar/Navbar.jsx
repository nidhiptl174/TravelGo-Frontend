import { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  FaUserCircle,
  FaShieldAlt,
  FaQuestionCircle,
  FaSignOutAlt,
  FaChevronDown,
  FaBell,
  FaHeart
} from "react-icons/fa";
import "./Navbar.css";
import axios from "axios";

const Navbar = () => {
  const [openSettings, setOpenSettings] = useState(false);
  const [user, setUser] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotifs, setShowNotifs] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef();

  // Load user from localStorage
  const loadUser = () => {
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setUser(null);
    }
  };

  const location = useLocation();

  useEffect(() => {
    loadUser();

    // Listen for changes in localStorage (important for multiple users)
    window.addEventListener("storage", loadUser);

    return () => {
      window.removeEventListener("storage", loadUser);
    };
  }, [location]);

  // Fetch Notifications
  useEffect(() => {
    if (user?.email) {
      const fetchNotifs = async () => {
        try {
          const res = await axios.get(`http://localhost:5000/api/notifications?email=${user.email}`);
          setNotifications(res.data);
          setUnreadCount(res.data.filter(n => !n.isRead).length);
        } catch (err) {
          console.error("Error fetching notifications:", err);
        }
      };
      fetchNotifs();
      const interval = setInterval(fetchNotifs, 30000); // Polling every 30s
      return () => clearInterval(interval);
    }
  }, [user]);

  const handleMarkRead = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/notifications/${id}/read`);
      setNotifications(prev => prev.map(n => n._id === id ? { ...n, isRead: true } : n));
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (err) {
      console.error("Error marking read:", err);
    }
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenSettings(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" style={{ textDecoration: 'none' }}>
        <h2 className="logo">
          Travel<span>Go</span>
        </h2>
      </Link>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/packages">Packages</Link></li>
        <li><Link to="/hotel">Hotel</Link></li>
        <li><Link to="/train">Train</Link></li>
        <li><Link to="/flight">Flight</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>

      <div className="nav-right">
        {user ? (
          <div className="nav-settings" ref={dropdownRef}>
            <div
              className="settings-btn"
              onClick={() => setOpenSettings(!openSettings)}
            >
              <FaUserCircle />
              <span>{user.name}</span>
              <FaChevronDown className={openSettings ? "rotate" : ""} />
            </div>

            {openSettings && (
              <div className="settings-dropdown">
                <Link to="/profile" className="dropdown-item" onClick={() => setOpenSettings(false)}>
                  <FaUserCircle /> Profile
                </Link>

                <Link to="/wishlist" className="dropdown-item" onClick={() => setOpenSettings(false)}>
                  <FaHeart /> Wishlist
                </Link>

                <div
                  className="dropdown-item"
                  onClick={(e) => { e.stopPropagation(); setShowNotifs(!showNotifs); }}
                  style={{ position: 'relative' }}
                >
                  <FaBell /> Notifications
                  {unreadCount > 0 && <span className="notif-badge">{unreadCount}</span>}
                </div>

                {showNotifs && (
                  <div className="notif-list-drawer">
                    <div className="notif-header">Recent Alerts</div>
                    {notifications.length === 0 ? (
                      <div className="notif-empty">No notifications yet.</div>
                    ) : (
                      notifications.map(n => (
                        <div
                          key={n._id}
                          className={`notif-item ${!n.isRead ? 'unread' : ''}`}
                          onClick={() => handleMarkRead(n._id)}
                        >
                          <div className="notif-title">{n.title}</div>
                          <div className="notif-msg">{n.message}</div>
                          <div className="notif-time">{new Date(n.createdAt).toLocaleDateString()}</div>
                        </div>
                      ))
                    )}
                  </div>
                )}

                <hr />

                <div className="dropdown-item logout" onClick={handleLogout}>
                  <FaSignOutAlt /> Logout
                </div>
              </div>
            )}
          </div>
        ) : (
          <button
            className="login-btn"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        )}
      </div>
    </nav >
  );
};

export default Navbar;