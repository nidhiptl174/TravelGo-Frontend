import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Wishlist.css";

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchWishlist = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const res = await axios.get("http://localhost:5000/api/user/wishlist", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setWishlist(res.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching wishlist", err);
        setLoading(false);
      }
    };

    fetchWishlist();
  }, [navigate]);

  const removeFromWishlist = async (pkgId) => {
    const token = localStorage.getItem("token");
    try {
      await axios.delete(`http://localhost:5000/api/user/wishlist/${pkgId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setWishlist(wishlist.filter((pkg) => pkg._id !== pkgId));
    } catch (err) {
      console.error("Error removing from wishlist", err);
    }
  };

  if (loading) return <div className="wishlist-loading">Loading Wishlist...</div>;

  return (
    <div className="wishlist-page">
      <div className="container">
        <h1 className="wishlist-title">My Saved Packages</h1>
        
        {wishlist.length === 0 ? (
          <div className="empty-wishlist">
            <span className="empty-icon">❤️</span>
            <p>Your wishlist is looking a bit lonely. Let's find some amazing places to save for later!</p>
            <button onClick={() => navigate("/packages")} className="explore-btn">
              Explore Destinations
            </button>
          </div>
        ) : (
          <div className="wishlist-grid">
            {wishlist.map((pkg) => (
              <div key={pkg._id} className="wishlist-card">
                <div 
                  className="wishlist-img-wrapper"
                  onClick={() => navigate(`/packages/${pkg._id}`)}
                >
                  <img src={`http://localhost:5000${pkg.images?.[0]}`} alt={pkg.name} />
                  <div className="wishlist-badge">{pkg.category}</div>
                </div>
                
                <div className="wishlist-content">
                  <h3>{pkg.name}</h3>
                  <p className="wishlist-days">📅 {pkg.days} Days / {pkg.days - 1} Nights</p>
                  <p className="wishlist-price">₹{pkg.price.toLocaleString()}</p>
                  
                  <div className="wishlist-actions">
                    <button 
                      className="view-btn" 
                      onClick={() => navigate(`/packages/${pkg._id}`)}
                    >
                      View Details
                    </button>
                    <button 
                      className="remove-btn" 
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFromWishlist(pkg._id);
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
