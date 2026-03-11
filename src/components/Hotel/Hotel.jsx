import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Hotel.css";
import AuthModal from "../auth/AuthModal";

const BASE_URL = "http://localhost:5000";

function Hotel() {
  const navigate = useNavigate();

  const [hotels, setHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [hotelType, setHotelType] = useState("All");
  const [maxPrice, setMaxPrice] = useState(50000);
  const [minRating, setMinRating] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAuthModal, setShowAuthModal] = useState(false);

  // 🔥 Fetch Hotels From Backend
  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/hotels");
        setHotels(res.data);
        setFilteredHotels(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch hotels");
      } finally {
        setLoading(false);
      }
    };

    fetchHotels();
  }, []);

  // 🔥 Apply Filters
  useEffect(() => {
    let results = hotels.filter((hotel) => {
      return (
        hotel.name?.toLowerCase().includes(search.toLowerCase()) &&
        (category === "All" || hotel.category === category) &&
        (hotelType === "All" || hotel.type === hotelType) &&
        (hotel.price || 0) <= maxPrice &&
        (hotel.rating || 0) >= minRating
      );
    });

    setFilteredHotels(results);
  }, [search, category, hotelType, maxPrice, minRating, hotels]);

  const handleBookNow = (hotelId) => {
    const user = localStorage.getItem("currentUser");
    if (!user) {
      setShowAuthModal(true);
    } else {
      navigate(`/hotel-detail/${hotelId}`);
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "luxury": return "👑";
      case "budget": return "💰";
      case "mid-range": return "⭐";
      case "resort": return "🏝️";
      case "business": return "💼";
      case "boutique": return "🎨";
      default: return "🏨";
    }
  };

  if (loading) {
    return (
      <div className="hotel-page">
        <div className="hotel-loading">
          <div className="loading-spinner"></div>
          <p>Loading Hotels...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="hotel-page">
        <h2 style={{ textAlign: "center", marginTop: "50px", color: "red" }}>
          {error}
        </h2>
      </div>
    );
  }

  return (
    <div className="hotel-page">

      {/* HERO SECTION */}
      <section className="hotel-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <span className="hero-badge">✨ Premium Stays</span>
          <h1 className="hero-title">Find Your Perfect Stay</h1>
          <p className="hero-subtitle">
            Discover amazing hotels and resorts around the world
          </p>
          <div className="hero-stats">
            <div className="hero-stat"><span>500+</span><p>Hotels</p></div>
            <div className="hero-stat-divider"></div>
            <div className="hero-stat"><span>50K+</span><p>Happy Guests</p></div>
            <div className="hero-stat-divider"></div>
            <div className="hero-stat"><span>4.8★</span><p>Avg Rating</p></div>
          </div>
        </div>
      </section>

      {/* FILTER SECTION */}
      <section className="hotel-filter">
        <div className="filter-container">

          <div className="filter-item">
            <label>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              Search Hotel
            </label>
            <input
              type="text"
              placeholder="Ex: Taj Palace..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="filter-input"
            />
          </div>

          <div className="filter-item">
            <label>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
              Location
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="filter-select"
            >
              <option value="All">All Regions</option>
              <option value="National">National</option>
              <option value="International">International</option>
            </select>
          </div>

          <div className="filter-item">
            <label>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
              Hotel Type
            </label>
            <select
              value={hotelType}
              onChange={(e) => setHotelType(e.target.value)}
              className="filter-select"
            >
              <option value="All">All Types</option>
              <option value="luxury">Luxury</option>
              <option value="budget">Budget</option>
              <option value="mid-range">Mid-Range</option>
              <option value="resort">Resort</option>
              <option value="business">Business</option>
              <option value="boutique">Boutique</option>
            </select>
          </div>

          <div className="filter-item">
            <label>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
              Max Budget
            </label>
            <select
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="filter-select"
            >
              <option value="50000">No Limit</option>
              <option value="5000">Below ₹5000</option>
              <option value="10000">Below ₹10000</option>
              <option value="20000">Below ₹20000</option>
            </select>
          </div>

          <div className="filter-item">
            <label>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              Min Rating
            </label>
            <select
              onChange={(e) => setMinRating(Number(e.target.value))}
              className="filter-select"
            >
              <option value="0">Any Rating</option>
              <option value="4">4.0+ Stars</option>
              <option value="4.5">4.5+ Stars</option>
            </select>
          </div>

        </div>
      </section>

      {/* HOTEL LIST SECTION */}
      <section className="hotels-list-section">
        <div className="section-header">
          <h2 className="section-title">
            {filteredHotels.length} {filteredHotels.length === 1 ? "Hotel" : "Hotels"} Found
          </h2>
          <p className="section-subtitle">Handpicked properties for an unforgettable experience</p>
        </div>

        {filteredHotels.length === 0 ? (
          <div className="no-results">
            <div className="no-results-icon">🏨</div>
            <h3>No hotels found</h3>
            <p>Try adjusting your filters to find more options</p>
          </div>
        ) : (
          <div className="hotels-grid">
            {filteredHotels.map((hotel) => {
              const imgSrc =
                hotel?.images && hotel.images.length > 0
                  ? `${BASE_URL}${hotel.images[0]}`
                  : "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80";

              return (
                <div className="hl-card" key={hotel._id}>

                  {/* IMAGE AREA */}
                  <div className="hl-image-wrapper">
                    <img
                      src={imgSrc}
                      alt={hotel?.name || "Hotel"}
                      className="hl-image"
                      onError={(e) => {
                        e.target.src = "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80";
                      }}
                    />

                    {/* Gradient overlay at bottom of image */}
                    <div className="hl-image-overlay"></div>

                    {/* Badges on image */}
                    <div className="hl-badge-top-left">
                      <span className="hl-category-badge">{hotel.category || "Hotel"}</span>
                      {hotel.type && (
                        <span className="hl-type-badge">{getTypeIcon(hotel.type)} {hotel.type}</span>
                      )}
                    </div>

                    <div className="hl-rating-badge">
                      ⭐ {hotel.rating || 0}
                    </div>

                    {/* Price shown on image overlay */}
                    <div className="hl-price-overlay">
                      <span className="hl-price-amount">₹{hotel.price?.toLocaleString()}</span>
                      <span className="hl-price-per">/night</span>
                    </div>
                  </div>

                  {/* CONTENT AREA */}
                  <div className="hl-info">
                    <h3 className="hl-name">{hotel.name}</h3>

                    <div className="hl-location">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                      </svg>
                      {hotel.location || "Location not specified"}
                    </div>

                    <div className="hl-amenities">
                      {(hotel.amenities || ["Free WiFi", "AC", "TV"]).slice(0, 4).map((amenity, idx) => (
                        <span key={idx} className="hl-amenity-tag">
                          {amenity}
                        </span>
                      ))}
                    </div>

                    {/* FOOTER */}
                    <div className="hl-footer">
                      <div className="hl-reviews-info">
                        <span className="hl-reviews-count">💬 {hotel.reviews || 0} reviews</span>
                      </div>

                      <button
                        className="hl-view-btn"
                        onClick={() => handleBookNow(hotel._id)}
                      >
                        Book Now
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                          <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* WHY CHOOSE US SECTION */}
      <section className="about-section">
        <div className="about-header">
          <h2 className="about-title">Why Choose Us?</h2>
          <p className="about-subtitle">We craft unforgettable stay experiences with handpicked premium hotels</p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon gradient-1">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="2" y1="12" x2="22" y2="12"></line>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
              </svg>
            </div>
            <h3>🌍 Handpicked Destinations</h3>
            <p>Every hotel is carefully selected by our travel experts for quality and comfort</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon gradient-2">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="1" x2="12" y2="23"></line>
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
              </svg>
            </div>
            <h3>💰 Affordable Pricing</h3>
            <p>Get the best rates guaranteed with no hidden booking fees or surprises</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon gradient-3">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
            </div>
            <h3>🛡️ Safe & Secure</h3>
            <p>Your booking data and payment information are protected by top-tier security</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon gradient-4">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
            </div>
            <h3>🧭 Expert Guides</h3>
            <p>Access 24/7 support and local insights to make your stay perfect</p>
          </div>
        </div>
      </section>

      {/* BACK TO HOME */}
      <div className="back-home-wrapper">
        <button className="back-home-btn" onClick={() => navigate("/")}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Back to Home
        </button>
      </div>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
    </div>
  );
}

export default Hotel;
