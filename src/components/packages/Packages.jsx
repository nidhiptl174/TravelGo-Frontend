import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Packages.css";

// const PACKAGE_DATA = [
//   { id: 1, name: "Abu-Dhabi", duration: 5, price: 55000, img: "/abu-dhabi.jpg", category: "International", type: "city" },
//   { id: 2, name: "Bali", duration: 6, price: 45000, img: "/bali.jpg", category: "International", type: "beach" },
//   { id: 3, name: "Belgium", duration: 7, price: 95000, img: "/belgium.jpg", category: "International", type: "city" },
//   { id: 4, name: "Canada", duration: 10, price: 150000, img: "/canada.jpg", category: "International", type: "mountain" },
//   { id: 6, name: "Dubai", duration: 5, price: 42000, img: "/dubai.jpg", category: "International", type: "city" },
//   { id: 7, name: "Finland", duration: 6, price: 110000, img: "/finland.jpg", category: "International", type: "mountain" },
//   { id: 9, name: "Italy", duration: 8, price: 125000, img: "/italy.jpg", category: "International", type: "city" },
//   { id: 10, name: "Japan", duration: 7, price: 135000, img: "/japan.jpg", category: "International", type: "city" },
//   { id: 13, name: "Maldives", duration: 4, price: 65000, img: "/mal-dives.jpg", category: "International", type: "beach" },
//   { id: 15, name: "Paris", duration: 5, price: 105000, img: "/paris.jpg", category: "International", type: "city" },

//   { id: 5, name: "Delhi", duration: 3, price: 8000, img: "/delhi.jpg", category: "National", type: "city" },
//   { id: 8, name: "Gujarat", duration: 4, price: 12000, img: "/gujrat.jpg", category: "National", type: "city" },
//   { id: 11, name: "Kashmir", duration: 6, price: 25000, img: "/kashmir.jpg", category: "National", type: "mountain" },
//   { id: 12, name: "Madhya Pradesh", duration: 5, price: 15000, img: "/madhya-pradesh.jpg", category: "National", type: "city" },
//   { id: 14, name: "Mumbai", duration: 3, price: 7500, img: "/mumbai.jpg", category: "National", type: "city" },
//   { id: 16, name: "Rajasthan", duration: 6, price: 22000, img: "/rajasthan.jpg", category: "National", type: "city" },
//   { id: 18, name: "Sikkim", duration: 5, price: 18000, img: "/sikkim.jpg", category: "National", type: "mountain" },
//   { id: 20, name: "Uttar Pradesh", duration: 4, price: 10000, img: "/uttar-pradesh.jpg", category: "National", type: "city" },
//   { id: 21, name: "Uttarakhand", duration: 5, price: 14000, img: "/uttrakhand.jpg", category: "National", type: "mountain" },
//   { id: 22, name: "West Bengal", duration: 4, price: 12000, img: "/west-bengal.jpg", category: "National", type: "city" },
// ];

function Packages() {
  const navigate = useNavigate();

  const [packages, setPackages] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [packageType, setPackageType] = useState("All");
  const [maxPrice, setMaxPrice] = useState(200000);
  const [showResults, setShowResults] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [wishlist, setWishlist] = useState([]); // 🔥 State for wishlist ids
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("currentUser")));

  // 🔥 Fetch packages from backend
  useEffect(() => {
    const fetchData = async () => {
      // 1. Fetch Packages (Required)
      try {
        const res = await axios.get("http://localhost:5000/api/packages");
        setPackages(res.data);
      } catch (err) {
        console.error("Fetch Packages Error:", err);
        setError("Failed to load packages");
        setLoading(false);
        return; // Stop if packages fail
      }

      // 2. Fetch Wishlist (Optional - Should not block the UI)
      const token = localStorage.getItem("token");
      if (token) {
        try {
          const wishRes = await axios.get("http://localhost:5000/api/user/wishlist", {
            headers: { Authorization: `Bearer ${token}` }
          });
          setWishlist(wishRes.data.map(item => item._id));
        } catch (err) {
          console.warn("Fetch Wishlist Error (skipping):", err);
        }
      }

      setLoading(false);
    };

    fetchData();
  }, []);


  const handleSearch = () => {
    setShowResults(true);
  };

  const toggleWishlist = async (e, pkgId) => {
    e.stopPropagation();
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login to use wishlist");
      navigate("/login");
      return;
    }

    try {
      if (wishlist.includes(pkgId)) {
        await axios.delete(`http://localhost:5000/api/user/wishlist/${pkgId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setWishlist(wishlist.filter(id => id !== pkgId));
      } else {
        await axios.post(`http://localhost:5000/api/user/wishlist/${pkgId}`, {}, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setWishlist([...wishlist, pkgId]);
      }
    } catch (err) {
      console.error("Wishlist error:", err);
    }
  };

  const filteredPackages = packages.filter(pkg => {
    return (
      pkg.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || pkg.category === category) &&
      (packageType === "All" || pkg.type === packageType) &&
      pkg.price <= maxPrice
    );
  });

  if (loading) {
    return <h2 style={{ textAlign: "center", marginTop: "100px" }}>Loading Packages...</h2>;
  }

  if (error) {
    return <h2 style={{ textAlign: "center", marginTop: "100px", color: "red" }}>{error}</h2>;
  }

  return (
    <div className="packages-page">

      {/* HERO SECTION */}
      <section className="packages-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Discover Your Dream Destination</h1>
          <p className="hero-subtitle">Explore amazing packages tailored just for you</p>
        </div>
      </section>

      {/* FILTER SECTION */}
      <section className="packages-filter">
        <div className="filter-container">

          <div className="filter-item">
            <label>
              <svg className="filter-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              Search Destination
            </label>
            <input
              type="text"
              placeholder="Ex: Bali, Paris, Kashmir..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="filter-input"
            />
          </div>

          <div className="filter-item">
            <label>
              <svg className="filter-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
              Travel Type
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
              <svg className="filter-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path><polyline points="13 2 13 9 20 9"></polyline></svg>
              Package Type
            </label>
            <select
              value={packageType}
              onChange={(e) => setPackageType(e.target.value)}
              className="filter-select"
            >
              <option value="All">All Types</option>
              <option value="beach">Beach Side</option>
              <option value="mountain">Mountain View</option>
              <option value="city">City Life</option>
              <option value="adventure">Adventure</option>
            </select>
          </div>

          <div className="filter-item">
            <label>
              <svg className="filter-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
              Budget Range
            </label>
            <select
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="filter-select"
            >
              <option value="200000">No Limit</option>
              <option value="20000">Below ₹20k</option>
              <option value="50000">Below ₹50k</option>
              <option value="100000">Below ₹1 Lakh</option>
              <option value="150000">Below ₹1.5 Lakh</option>
            </select>
          </div>

          <div className="filter-item">
            <button onClick={handleSearch} className="search-btn">
              <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              Search
            </button>
          </div>
        </div>
      </section>

      {/* DYNAMIC PACKAGE GRID */}
      <section className="packages-list-section">
        <h2 className="section-title">
          {showResults
            ? `Found ${filteredPackages.length} Package${filteredPackages.length !== 1 ? "s" : ""}`
            : "Popular Tour Packages"}
        </h2>

        {showResults && filteredPackages.length === 0 ? (
          <div className="no-results">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
            <p>No packages found matching your criteria</p>
            <button onClick={() => {
              setSearch("");
              setCategory("All");
              setPackageType("All");
              setMaxPrice(200000);
              setShowResults(false);
            }}>Clear Filters</button>
          </div>
        ) : (
          <div className="packages-grid">
            {(showResults ? filteredPackages : packages.slice(0, 6)).map(pkg => (
              <div className="package-card" key={pkg._id}>
                {/* IMAGE wrapper – inline styles to prevent any CSS class conflict */}
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '240px',
                    overflow: 'hidden',
                    flexShrink: 0,
                    background: '#e2e8f0',
                  }}
                >
                  <img
                    src={`http://localhost:5000${pkg.images?.[0]}`}
                    alt={pkg.name}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center',
                      display: 'block',
                    }}
                  />
                  {/* Bottom gradient overlay */}
                  <div style={{
                    position: 'absolute', bottom: 0, left: 0, right: 0,
                    height: '80px',
                    background: 'linear-gradient(to top, rgba(0,0,0,0.35), transparent)',
                    pointerEvents: 'none',
                  }} />
                  <div className="pkg-card-badge">{pkg.category}</div>
                  {['beach', 'mountain', 'city', 'adventure'].includes(pkg.type) && (
                    <div className="pkg-card-type-badge">
                      {pkg.type === 'beach' && '🏖️'}
                      {pkg.type === 'mountain' && '🏔️'}
                      {pkg.type === 'city' && '🏙️'}
                      {pkg.type === 'adventure' && '🎢'}
                    </div>
                  )}

                  {/* Perfect Wishlist Heart Icon */}
                  <button 
                    className={`wishlist-heart-btn ${wishlist.includes(pkg._id) ? 'active' : ''}`}
                    onClick={(e) => toggleWishlist(e, pkg._id)}
                  >
                    <svg 
                      viewBox="0 0 24 24" 
                      fill={wishlist.includes(pkg._id) ? "currentColor" : "none"}
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path>
                    </svg>
                  </button>
                </div>

                <div className="package-info">
                  <h3 className="package-name">{pkg.name}</h3>
                  <div className="package-divider"></div>
                  <div className="package-details">
                    <div className="package-duration">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                        <line x1="16" y1="2" x2="16" y2="6"></line>
                        <line x1="8" y1="2" x2="8" y2="6"></line>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                      </svg>
                      {pkg.days} Days
                    </div>
                    <div className="package-price-block">
                      <div className="package-price-label">From</div>
                      <div className="package-price">₹{pkg.price.toLocaleString()}</div>
                    </div>
                  </div>

                  <button
                    className="view-details-btn"
                    onClick={() => navigate(`/packages/${pkg._id}`)}
                  >
                    View Details
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* WHY CHOOSE US SECTION */}
      <section className="about-section">
        <div className="about-header">
          <h2 className="section-title">Why Choose Us?</h2>
          <p className="section-subtitle">We craft unforgettable travel experiences with personalized packages</p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon gradient-1">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M2 12h20"></path>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
              </svg>
            </div>
            <h3>Handpicked Destinations</h3>
            <p>Every destination is carefully selected by our travel experts</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon gradient-2">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="12" y1="1" x2="12" y2="23"></line>
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
              </svg>
            </div>
            <h3>Affordable Pricing</h3>
            <p>Best price guarantee with no hidden costs</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon gradient-3">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
            </div>
            <h3>Safe & Secure</h3>
            <p>Your safety and comfort are our top priority</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon gradient-4">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
            </div>
            <h3>Expert Guides</h3>
            <p>Explore places with experienced local guides</p>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-number">60+</div>
            <div className="stat-label">Destinations</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">10K+</div>
            <div className="stat-label">Happy Customers</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">30+</div>
            <div className="stat-label">Countries</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">4.8★</div>
            <div className="stat-label">Average Rating</div>
          </div>
        </div>
      </section>

      {/* BACK TO HOME */}
      <div className="back-home-wrapper">
        <button className="back-home-btn" onClick={() => navigate("/")}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Back to Home
        </button>
      </div>

    </div>
  );
}

export default Packages;
