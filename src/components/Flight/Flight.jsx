import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Flight.css";
import AuthModal from "../auth/AuthModal";

function Flight() {
  const navigate = useNavigate();

  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fromCity, setFromCity] = useState("");
  const [toCity, setToCity] = useState("");
  const [flightClass, setFlightClass] = useState("All");
  const [airline, setAirline] = useState("All");
  const [maxPrice, setMaxPrice] = useState(150000);
  const [showResults, setShowResults] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  useEffect(() => {
    const fetchFlights = async () => {
      try {
        const resp = await axios.get("http://127.0.0.1:5000/api/flights");
        if (resp.data.success) {
          // Map backend flight data to match the expected structure if necessary
          // Original structure: { id, airline, flightNo, from, to, departure, arrival, duration, price, type, stops, img, aircraft }
          const mappedFlights = resp.data.data.map(f => ({
            id: f._id,
            airline: f.airline,
            flightNo: f.flightNo,
            from: f.from,
            to: f.to,
            departure: new Date(f.departure).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            arrival: new Date(f.arrival).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            duration: calculateDuration(f.departure, f.arrival),
            price: f.price,
            type: f.class.toLowerCase().replace(" ", "-"),
            stops: "Non-stop", // Assuming non-stop for now as it's not in schema
            img: getAirlineLogo(f.airline),
            aircraft: "Boeing 737" // Default aircraft
          }));
          setFlights(mappedFlights);
        }
      } catch (error) {
        console.error("Error fetching flights:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFlights();
  }, []);

  const calculateDuration = (dep, arr) => {
    const start = new Date(dep);
    const end = new Date(arr);
    const diff = Math.abs(end - start);
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${mins}m`;
  };

  const getAirlineLogo = (airlineName) => {
    const logos = {
      "Air India": "../public/img/air-india.png",
      "IndiGo": "/flights/indigo.jpg",
      "Vistara": "/flights/vistara.jpg",
      "SpiceJet": "/flights/spicejet.jpg",
      "Emirates": "/flights/emirates.jpg",
      "Qatar Airways": "/flights/qatar.jpg",
      "Singapore Airlines": "/flights/singapore.jpg",
      "AirAsia": "/flights/airasia.jpg",
      "British Airways": "/flights/british.jpg",
      "Go First": "/flights/gofirst.jpg",
    };
    return logos[airlineName] || "/flights/default.jpg";
  };

  const handleSearch = () => {
    setShowResults(true);
  };

  const handleBookNow = (flightId) => {
    const user = localStorage.getItem("currentUser");
    if (!user) {
      setShowAuthModal(true);
    } else {
      navigate(`/flights/${flightId}`);
    }
  };

  const filteredFlights = flights.filter(flight => {
    return (
      flight.from.toLowerCase().includes(fromCity.toLowerCase()) &&
      flight.to.toLowerCase().includes(toCity.toLowerCase()) &&
      (flightClass === "All" || flight.type === flightClass) &&
      (airline === "All" || flight.airline === airline) &&
      flight.price <= maxPrice
    );
  });

  const getClassBadge = (type) => {
    switch (type) {
      case 'first-class': return { icon: '👑', label: 'First Class', color: '#fbbf24' };
      case 'business': return { icon: '💼', label: 'Business', color: '#8b5cf6' };
      case 'premium-economy': return { icon: '⭐', label: 'Premium Eco', color: '#3b82f6' };
      case 'economy': return { icon: '💺', label: 'Economy', color: '#10b981' };
      default: return { icon: '✈️', label: 'Standard', color: '#6b7280' };
    }
  };

  const airlines = [...new Set(flights.map(f => f.airline))];

  return (
    <div className="flight-page">

      {/* HERO SECTION */}
      <section className="flight-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Find Your Perfect Flight</h1>
          <p className="hero-subtitle">Book flights to destinations worldwide with the best airlines</p>
        </div>
        <div className="flying-planes">
          <div className="plane plane-1">✈️</div>
          <div className="plane plane-2">✈️</div>
          <div className="plane plane-3">✈️</div>
        </div>
        <div className="clouds">
          <div className="cloud cloud-1"></div>
          <div className="cloud cloud-2"></div>
          <div className="cloud cloud-3"></div>
        </div>
      </section>

      {/* FILTER SECTION */}
      <section className="flight-filter">
        <div className="filter-container">

          <div className="filter-item">
            <label>
              <svg className="filter-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              From City
            </label>
            <input
              type="text"
              placeholder="e.g. Delhi, Mumbai..."
              value={fromCity}
              onChange={(e) => setFromCity(e.target.value)}
              className="filter-input"
            />
          </div>

          <div className="filter-item">
            <label>
              <svg className="filter-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              To City
            </label>
            <input
              type="text"
              placeholder="e.g. London, Dubai..."
              value={toCity}
              onChange={(e) => setToCity(e.target.value)}
              className="filter-input"
            />
          </div>

          <div className="filter-item">
            <label>
              <svg className="filter-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                <polyline points="9 22 9 12 15 12 15 22"></polyline>
              </svg>
              Airline
            </label>
            <select
              value={airline}
              onChange={(e) => setAirline(e.target.value)}
              className="filter-select"
            >
              <option value="All">All Airlines</option>
              {airlines.map(air => (
                <option key={air} value={air}>{air}</option>
              ))}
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
              value={flightClass}
              onChange={(e) => setFlightClass(e.target.value)}
              className="filter-select"
            >
              <option value="All">All Classes</option>
              <option value="first-class">👑 First Class</option>
              <option value="business">💼 Business</option>
              <option value="premium-economy">⭐ Premium Economy</option>
              <option value="economy">💺 Economy</option>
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
              <option value="150000">Any Price</option>
              <option value="10000">Below ₹10,000</option>
              <option value="25000">Below ₹25,000</option>
              <option value="50000">Below ₹50,000</option>
              <option value="100000">Below ₹1,00,000</option>
            </select>
          </div>

          <div className="filter-item">
            <button onClick={handleSearch} className="search-btn">
              <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
              </svg>
              Search Flights
            </button>
          </div>

        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-section">
        <div className="about-header">
          <h2 className="section-title">Why Fly With Us?</h2>
          <p className="section-subtitle">Experience seamless flight booking with exclusive benefits</p>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon gradient-1">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
            </div>
            <h3>⚡ Real-time Availability</h3>
            <p>Get live flight availability and instant booking confirmation</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon gradient-2">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
            </div>
            <h3>🛡️ Best Price Guarantee</h3>
            <p>Find the lowest fares with our price match promise</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon gradient-3">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M3 3h18v18H3zM21 9H3M21 15H3M12 3v18"></path>
              </svg>
            </div>
            <h3>🎫 Easy Web Check-in</h3>
            <p>Check-in online and get your boarding pass instantly</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon gradient-4">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
            </div>
            <h3>📞 24/7 Support</h3>
            <p>Round-the-clock customer service for all your needs</p>
          </div>
        </div>
      </section>

      {/* FLIGHT RESULTS */}
      {showResults && (
        <section className="flights-list-section">
          <h2 className="section-title">
            {filteredFlights.length === flights.length
              ? 'All Available Flights'
              : `Found ${filteredFlights.length} Flight${filteredFlights.length !== 1 ? 's' : ''}`}
          </h2>

          {filteredFlights.length === 0 ? (
            <div className="no-results">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
              </svg>
              <p>No flights found for your search</p>
              <button onClick={() => {
                setFromCity("");
                setToCity("");
                setFlightClass("All");
                setAirline("All");
                setMaxPrice(150000);
              }}>Clear Filters</button>
            </div>
          ) : (
            <div className="flights-grid">
              {filteredFlights.map(flight => {
                const classBadge = getClassBadge(flight.type);
                return (
                  <div className="flight-card" key={flight.id}>
                    <div className="flight-header">
                      <div className="airline-info">
                        <img src={flight.img} alt={flight.airline} className="airline-logo" />
                        <div>
                          <h3 className="airline-name">{flight.airline}</h3>
                          <span className="flight-number">{flight.flightNo}</span>
                        </div>
                      </div>
                      <div className="class-badge" style={{ background: classBadge.color }}>
                        {classBadge.icon} {classBadge.label}
                      </div>
                    </div>

                    <div className="flight-route">
                      <div className="route-point">
                        <div className="city-code">{flight.from.substring(0, 3).toUpperCase()}</div>
                        <div className="city-name">{flight.from}</div>
                        <div className="time">{flight.departure}</div>
                      </div>

                      <div className="route-middle">
                        <div className="duration">{flight.duration}</div>
                        <div className="route-line-container">
                          <div className="route-circle"></div>
                          <div className="route-line"></div>
                          <svg className="plane-icon" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                          </svg>
                          <div className="route-circle"></div>
                        </div>
                        <div className="stops">{flight.stops}</div>
                      </div>

                      <div className="route-point">
                        <div className="city-code">{flight.to.substring(0, 3).toUpperCase()}</div>
                        <div className="city-name">{flight.to}</div>
                        <div className="time">{flight.arrival}</div>
                      </div>
                    </div>

                    <div className="flight-details">
                      <div className="detail-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <circle cx="12" cy="12" r="10"></circle>
                          <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        {flight.duration}
                      </div>
                      <div className="detail-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                        </svg>
                        {flight.aircraft}
                      </div>
                    </div>

                    <div className="flight-footer">
                      <div className="price-section">
                        <span className="price-label">Starting from</span>
                        <span className="price-value">₹{Number(flight.price).toLocaleString()}</span>
                        <span className="price-note">per person</span>
                      </div>
                      <button
                        className="book-flight-btn"
                        onClick={() => handleBookNow(flight.id)}
                      >
                        Book Now
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                          <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* FEATURED FLIGHTS */}
      {!showResults && (
        <section className="featured-section">
          <h2 className="section-title">Featured Flights</h2>
          <p className="section-subtitle">Popular routes with top airlines</p>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>
              <p>Loading available flights...</p>
            </div>
          ) : flights.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>
              <p>No flights currently available. Admin will add them soon!</p>
            </div>
          ) : (
            <div className="flights-grid">
              {(flights.filter(f => f.type === 'business' || f.type === 'first-class').length > 0
                ? flights.filter(f => f.type === 'business' || f.type === 'first-class')
                : flights
              ).slice(0, 6).map(flight => {
                const classBadge = getClassBadge(flight.type);
                return (
                  <div className="flight-card" key={flight.id}>
                    <div className="flight-header">
                      <div className="airline-info">
                        <img src={flight.img} alt={flight.airline} className="airline-logo" />
                        <div>
                          <h3 className="airline-name">{flight.airline}</h3>
                          <span className="flight-number">{flight.flightNo}</span>
                        </div>
                      </div>
                      <div className="class-badge" style={{ background: classBadge.color }}>
                        {classBadge.icon} {classBadge.label}
                      </div>
                    </div>

                    <div className="flight-route">
                      <div className="route-point">
                        <div className="city-code">{flight.from.substring(0, 3).toUpperCase()}</div>
                        <div className="city-name">{flight.from}</div>
                        <div className="time">{flight.departure}</div>
                      </div>

                      <div className="route-middle">
                        <div className="duration">{flight.duration}</div>
                        <div className="route-line-container">
                          <div className="route-circle"></div>
                          <div className="route-line"></div>
                          <svg className="plane-icon" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                          </svg>
                          <div className="route-circle"></div>
                        </div>
                        <div className="stops">{flight.stops}</div>
                      </div>

                      <div className="route-point">
                        <div className="city-code">{flight.to.substring(0, 3).toUpperCase()}</div>
                        <div className="city-name">{flight.to}</div>
                        <div className="time">{flight.arrival}</div>
                      </div>
                    </div>

                    <div className="flight-details">
                      <div className="detail-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <circle cx="12" cy="12" r="10"></circle>
                          <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        {flight.duration}
                      </div>
                      <div className="detail-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                        </svg>
                        {flight.aircraft}
                      </div>
                    </div>

                    <div className="flight-footer">
                      <div className="price-section">
                        <span className="price-label">Starting from</span>
                        <span className="price-value">₹{Number(flight.price).toLocaleString()}</span>
                        <span className="price-note">per person</span>
                      </div>
                      <button
                        className="book-flight-btn"
                        onClick={() => handleBookNow(flight.id)}
                      >
                        Book Now
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                          <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* STATS SECTION */}
      <section className="stats-section">
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-number">50+</div>
            <div className="stat-label">Flight Routes</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">200K+</div>
            <div className="stat-label">Tickets Booked</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">15+</div>
            <div className="stat-label">Airlines</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">4.9★</div>
            <div className="stat-label">Customer Rating</div>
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

export default Flight;
