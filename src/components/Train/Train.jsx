import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Train.css";
import AuthModal from "../auth/AuthModal";

function Train() {
  const navigate = useNavigate();

  const [fromStation, setFromStation] = useState("");
  const [toStation, setToStation] = useState("");
  const [trainType, setTrainType] = useState("All");
  const [trainClass, setTrainClass] = useState("All");
  const [maxPrice, setMaxPrice] = useState(4000);
  const [showResults, setShowResults] = useState(false);
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);

  useEffect(() => {
    const fetchTrains = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/trains");
        setTrains(res.data);
      } catch (err) {
        console.error("Error fetching trains:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTrains();
  }, []);

  const handleSearch = () => {
    setShowResults(true);
  };

  const handleBookNow = (trainId) => {
    const user = localStorage.getItem("currentUser");
    if (!user) {
      setShowAuthModal(true);
    } else {
      navigate(`/trains/${trainId}`);
    }
  };

  const filteredTrains = trains.filter(train => {
    return (
      (train.from || "").toLowerCase().includes(fromStation.toLowerCase()) &&
      (train.to || "").toLowerCase().includes(toStation.toLowerCase()) &&
      (trainType === "All" || train.type === trainType) &&
      (trainClass === "All" || (train.class || "").includes(trainClass)) &&
      (train.price || 0) <= maxPrice
    );
  });

  const getTypeIcon = (type) => {
    switch (type) {
      case 'vande-bharat': return '🚄';
      case 'premium': return '⭐';
      case 'superfast': return '⚡';
      case 'tejas': return '🎯';
      case 'garib-rath': return '💺';
      case 'humsafar': return '🛏️';
      case 'mail': return '📮';
      case 'passenger': return '🚂';
      default: return '🚆';
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'vande-bharat': return 'Vande Bharat';
      case 'premium': return 'Premium';
      case 'superfast': return 'Superfast';
      case 'tejas': return 'Tejas';
      case 'garib-rath': return 'Garib Rath';
      case 'humsafar': return 'Humsafar';
      case 'mail': return 'Mail/Express';
      case 'passenger': return 'Passenger';
      default: return 'Train';
    }
  };

  return (
    <div className="train-page">

      {/* HERO SECTION */}
      <section className="train-hero">
        <video className="hero-video" autoPlay loop muted playsInline preload="auto">
          <source src="https://assets.mixkit.co/videos/preview/mixkit-fast-train-in-the-mountains-4927-large.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Book Your Train Journey</h1>
          <p className="hero-subtitle">Fast, comfortable, and affordable train tickets across India</p>
        </div>
        <div className="train-animation">
          <div className="train-track"></div>
          <div className="train-moving">🚄</div>
        </div>
      </section>

      {/* FILTER SECTION */}
      <section className="train-filter">
        <div className="filter-container">

          <div className="filter-item">
            <label>
              <svg className="filter-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              From Station
            </label>
            <input
              type="text"
              placeholder="e.g. Mumbai, Delhi..."
              value={fromStation}
              onChange={(e) => setFromStation(e.target.value)}
              className="filter-input"
            />
          </div>

          <div className="filter-item">
            <label>
              <svg className="filter-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              To Station
            </label>
            <input
              type="text"
              placeholder="e.g. Bangalore, Chennai..."
              value={toStation}
              onChange={(e) => setToStation(e.target.value)}
              className="filter-input"
            />
          </div>

          <div className="filter-item">
            <label>
              <svg className="filter-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
              Train Type
            </label>
            <select
              value={trainType}
              onChange={(e) => setTrainType(e.target.value)}
              className="filter-select"
            >
              <option value="All">All Types</option>
              <option value="vande-bharat">🚄 Vande Bharat</option>
              <option value="premium">⭐ Rajdhani/Shatabdi</option>
              <option value="superfast">⚡ Superfast</option>
              <option value="tejas">🎯 Tejas</option>
              <option value="garib-rath">💺 Garib Rath</option>
              <option value="humsafar">🛏️ Humsafar</option>
              <option value="mail">📮 Mail/Express</option>
              <option value="passenger">🚂 Passenger</option>
            </select>
          </div>

          <div className="filter-item">
            <label>
              <svg className="filter-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
              Class
            </label>
            <select
              value={trainClass}
              onChange={(e) => setTrainClass(e.target.value)}
              className="filter-select"
            >
              <option value="All">All Classes</option>
              <option value="AC">AC (All)</option>
              <option value="Sleeper">Sleeper</option>
              <option value="General">General</option>
              <option value="Chair">Chair Car</option>
            </select>
          </div>

          <div className="filter-item">
            <label>
              <svg className="filter-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <line x1="12" y1="1" x2="12" y2="23"></line>
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
              </svg>
              Max Price
            </label>
            <select
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="filter-select"
            >
              <option value="4000">Any Price</option>
              <option value="500">Below ₹500</option>
              <option value="1000">Below ₹1,000</option>
              <option value="2000">Below ₹2,000</option>
              <option value="3000">Below ₹3,000</option>
            </select>
          </div>

          <div className="filter-item">
            <button onClick={handleSearch} className="search-btn">
              <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
              </svg>
              Search Trains
            </button>
          </div>

        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-section">
        <div className="about-header">
          <h2 className="section-title">Why Book With Us?</h2>
          <p className="section-subtitle">Experience hassle-free train booking with amazing benefits</p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon gradient-1">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path>
              </svg>
            </div>
            <h3>⚡ Instant Booking</h3>
            <p>Get confirmed tickets instantly with real-time seat availability</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon gradient-2">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
                <line x1="1" y1="10" x2="23" y2="10"></line>
              </svg>
            </div>
            <h3>💳 Secure Payment</h3>
            <p>100% safe and secure payment with multiple payment options</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon gradient-3">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
              </svg>
            </div>
            <h3>🔔 Live Updates</h3>
            <p>Get real-time train status, PNR updates, and platform info</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon gradient-4">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
            </div>
            <h3>✅ Easy Cancellation</h3>
            <p>Cancel tickets easily with automatic refund processing</p>
          </div>
        </div>
      </section>

      {/* TRAIN RESULTS */}
      {showResults && (
        <section className="trains-list-section">
          <h2 className="section-title">
            {filteredTrains.length === trains.length
              ? 'All Available Trains'
              : `Found ${filteredTrains.length} Train${filteredTrains.length !== 1 ? 's' : ''}`}
          </h2>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '50px' }}>
              <p style={{ fontSize: '1.2rem', color: '#666' }}>Searching for trains...</p>
            </div>
          ) : filteredTrains.length === 0 ? (
            <div className="no-results">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
              </svg>
              <p>No trains found for your search</p>
              <button onClick={() => {
                setFromStation("");
                setToStation("");
                setTrainType("All");
                setTrainClass("All");
                setMaxPrice(4000);
              }}>Clear Filters</button>
            </div>
          ) : (
            <div className="trains-grid">
              {filteredTrains.map(train => (
                <div className="train-card" key={train._id}>
                  <div className="train-image-wrapper">
                    <img
                      src={train.img || "/train.jpg"}
                      alt={train.name}
                      className="train-image"
                      onError={(e) => { e.target.src = "/train.jpg"; e.target.onerror = null; }}
                    />
                    <div className="train-type-badge">{getTypeIcon(train.type)}</div>
                    <div className="train-class-badge">{train.class}</div>
                  </div>

                  <div className="train-info">
                    <div className="train-header">
                      <h3 className="train-name">{train.name}</h3>
                      <span className="train-number">#{train.number}</span>
                    </div>

                    <div className="train-route">
                      <div className="route-station">
                        <div className="station-name">{train.from}</div>
                        <div className="station-time">{train.departure}</div>
                      </div>
                      <div className="route-divider">
                        <div className="route-line"></div>
                        <div className="route-duration">{train.duration}</div>
                        <svg className="route-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                          <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                      </div>
                      <div className="route-station">
                        <div className="station-name">{train.to}</div>
                        <div className="station-time">{train.arrival}</div>
                      </div>
                    </div>

                    <div className="train-details">
                      <div className="detail-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <circle cx="12" cy="12" r="10"></circle>
                          <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        {train.stops} stops
                      </div>
                      <div className="detail-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                          <line x1="16" y1="2" x2="16" y2="6"></line>
                          <line x1="8" y1="2" x2="8" y2="6"></line>
                          <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        {train.days}
                      </div>
                      <div className="detail-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                          <circle cx="12" cy="7" r="4"></circle>
                        </svg>
                        {train.class}
                      </div>
                    </div>

                    <div className="train-footer">
                      <div className="train-price">
                        <span className="price-label">Starting from</span>
                        <span className="price-value">₹{train.price}</span>
                      </div>
                      <button
                        className="book-btn"
                        onClick={() => handleBookNow(train._id)}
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
              ))}
            </div>
          )}
        </section>
      )}

      {/* POPULAR TRAINS */}
      {!showResults && (
        <section className="popular-section">
          <h2 className="section-title">Popular Trains</h2>
          <p className="section-subtitle">Most preferred trains by travelers</p>

          <div className="trains-grid">
            {loading ? (
              <p style={{ textAlign: 'center', width: '100%', color: '#666' }}>Loading latest trains...</p>
            ) : (trains.filter(t => t.type === 'vande-bharat' || t.type === 'premium').length > 0
              ? trains.filter(t => t.type === 'vande-bharat' || t.type === 'premium').slice(0, 6)
              : trains.slice(0, 6)
            ).map(train => (
              <div className="train-card" key={train._id}>
                <div className="train-image-wrapper">
                  <img
                    src={train.img || "/train.jpg"}
                    alt={train.name}
                    className="train-image"
                    onError={(e) => { e.target.src = "/train.jpg"; e.target.onerror = null; }}
                  />
                  <div className="train-type-badge">{getTypeIcon(train.type)}</div>
                  <div className="train-class-badge">{train.class}</div>
                </div>

                <div className="train-info">
                  <div className="train-header">
                    <h3 className="train-name">{train.name}</h3>
                    <span className="train-number">#{train.number}</span>
                  </div>

                  <div className="train-route">
                    <div className="route-station">
                      <div className="station-name">{train.from}</div>
                      <div className="station-time">{train.departure}</div>
                    </div>
                    <div className="route-divider">
                      <div className="route-line"></div>
                      <div className="route-duration">{train.duration}</div>
                      <svg className="route-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                    </div>
                    <div className="route-station">
                      <div className="station-name">{train.to}</div>
                      <div className="station-time">{train.arrival}</div>
                    </div>
                  </div>

                  <div className="train-details">
                    <div className="detail-item">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                      </svg>
                      {train.stops} stops
                    </div>
                    <div className="detail-item">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="16" y1="2" x2="16" y2="6"></line>
                        <line x1="8" y1="2" x2="8" y2="6"></line>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                      </svg>
                      {train.days}
                    </div>
                    <div className="detail-item">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                      </svg>
                      {train.class}
                    </div>
                  </div>

                  <div className="train-footer">
                    <div className="train-price">
                      <span className="price-label">Starting from</span>
                      <span className="price-value">₹{train.price}</span>
                    </div>
                    <button
                      className="book-btn"
                      onClick={() => handleBookNow(train._id)}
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
            ))}
          </div>
        </section>
      )}

      {/* STATS SECTION */}
      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-number">50+</div>
            <div className="stat-label">Train Routes</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">100K+</div>
            <div className="stat-label">Tickets Booked</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">8</div>
            <div className="stat-label">Train Categories</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Support Available</div>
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

export default Train;
