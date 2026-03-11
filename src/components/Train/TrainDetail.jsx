import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./TrainDetail.css";
import AuthModal from "../auth/AuthModal";

export default function TrainDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [train, setTrain] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedClass, setSelectedClass] = useState(null);
  const [travelDate, setTravelDate] = useState("");
  const [passengers, setPassengers] = useState({ adults: 1, children: 0, seniors: 0 });
  const [activeTab, setActiveTab] = useState("overview");
  const [showAuthModal, setShowAuthModal] = useState(false);

  useEffect(() => {
    const fetchTrainDetail = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/trains/${id}`);
        const data = res.data;
        // Ensure default values for complex fields if they are empty
        if (!data.classes || data.classes.length === 0) {
          data.classes = [
            { id: 1, name: "Sleeper Class", seats: 72, price: data.price, amenities: ["Basic berths", "Fan cooling", "Budget friendly"] },
            { id: 2, name: "3A - AC 3-Tier", seats: 48, price: Math.round(data.price * 2.2), amenities: ["AC comfort", "Bedding provided"] }
          ];
        }
        if (!data.facilities || data.facilities.length === 0) {
          data.facilities = [
            { icon: "🍽️", name: "Food Available", desc: "Pantry car service" },
            { icon: "🛏️", name: "Berths", desc: "Sleeping accommodation" },
            { icon: "🔌", name: "Charging", desc: "Mobile charging points" },
          ];
        }
        if (!data.route || data.route.length === 0) {
          data.route = [
            { station: data.from, arrival: "—", departure: data.departure, platform: "1", halt: "Start" },
            { station: data.to, arrival: data.arrival, departure: "—", platform: "2", halt: "End" },
          ];
        }
        if (!data.reviews || data.reviews.length === 0) {
          data.reviews = [
            { name: "Happy Traveller", rating: 5, date: "Recent", text: "Journey was very comfortable. Train was on time.", avatar: "HT" }
          ];
        }
        if (!data.policies) {
          data.policies = {
            cancellation: "Standard policies as per IRCTC.",
            tatkal: "Available 1 day before.",
            luggage: "40kg allowed.",
            children: "Under 5 free."
          };
        }

        setTrain(data);
        setSelectedClass(data.classes[0]);
      } catch (err) {
        console.error("Error fetching train details:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTrainDetail();
  }, [id]);

  const handleBooking = () => {
    // 🔐 Check Auth
    const user = localStorage.getItem("currentUser");
    if (!user) {
      setShowAuthModal(true);
      return;
    }

    if (!travelDate) {
      alert("Please select travel date");
      return;
    }
    navigate("/book-train", {
      state: {
        trainId: train._id,
        trainName: train.name,
        trainNumber: train.number,
        from: train.from,
        to: train.to,
        departure: train.departure,
        arrival: train.arrival,
        duration: train.duration,
        travelDate,
        classType: selectedClass.name,
        passengers,
        pricePerTicket: selectedClass.price,
      },
    });
  };

  if (loading) return <div className="loading-container"><h2>Loading train details...</h2></div>;
  if (!train) return <div className="error-container"><h2>Train not found!</h2><button onClick={() => navigate("/train")}>Back to Trains</button></div>;

  const totalPassengers = passengers.adults + passengers.children + passengers.seniors;
  const totalPrice = selectedClass.price * totalPassengers;

  return (
    <div className="train-detail-page">

      {/* BREADCRUMB */}
      <div className="breadcrumb">
        <div className="container">
          <span onClick={() => navigate("/")}>Home</span>
          <span className="separator">›</span>
          <span onClick={() => navigate("/train")}>Train</span>
          <span className="separator">›</span>
          <span className="active">{train.number} - {train.name}</span>
        </div>
      </div>

      {/* HERO / TRAIN INFO BANNER */}
      <section className="train-hero">
        <div className="container">
          <div className="hero-content">
            <div className="train-badge">{train.type.toUpperCase()}</div>
            <h1>{train.name}</h1>
            <div className="train-number">Train No: {train.number}</div>
            <div className="route-info">
              <div className="route-station">
                <span className="station-name">{train.from}</span>
                <span className="time">{train.departure}</span>
              </div>
              <div className="route-line">
                <div className="train-icon">🚂</div>
                <div className="duration">{train.duration}</div>
              </div>
              <div className="route-station">
                <span className="station-name">{train.to}</span>
                <span className="time">{train.arrival}</span>
              </div>
            </div>
            <div className="hero-meta">
              <span className="meta-item">📅 Runs: {train.days}</span>
              <span className="meta-item">🚉 Stops: {train.stops}</span>
              <span className="meta-item">⭐ Punctuality: 89%</span>
            </div>
          </div>
          {/* Decorative train illustration */}
          <div className="hero-train-graphic">
            <svg viewBox="0 0 300 150" className="train-svg">
              <defs>
                <linearGradient id="trainGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f97316" />
                  <stop offset="100%" stopColor="#ea580c" />
                </linearGradient>
              </defs>
              {/* Train body */}
              <rect x="40" y="50" width="220" height="60" rx="8" fill="url(#trainGrad)" />
              <rect x="50" y="60" width="30" height="20" fill="#fff" opacity="0.3" />
              <rect x="90" y="60" width="30" height="20" fill="#fff" opacity="0.3" />
              <rect x="130" y="60" width="30" height="20" fill="#fff" opacity="0.3" />
              <rect x="170" y="60" width="30" height="20" fill="#fff" opacity="0.3" />
              <rect x="210" y="60" width="30" height="20" fill="#fff" opacity="0.3" />
              {/* Wheels */}
              <circle cx="80" cy="115" r="12" fill="#1f2937" />
              <circle cx="80" cy="115" r="6" fill="#6b7280" />
              <circle cx="220" cy="115" r="12" fill="#1f2937" />
              <circle cx="220" cy="115" r="6" fill="#6b7280" />
              {/* Front */}
              <polygon points="260,65 280,75 280,95 260,105" fill="#dc2626" />
              {/* Smoke */}
              <circle cx="270" cy="40" r="8" fill="#9ca3af" opacity="0.4" />
              <circle cx="285" cy="30" r="10" fill="#9ca3af" opacity="0.3" />
            </svg>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="detail-layout">

          {/* LEFT: MAIN CONTENT */}
          <div className="detail-main">

            {/* TABS */}
            <div className="detail-tabs">
              {["overview", "route", "classes", "facilities", "reviews"].map((tab) => (
                <button
                  key={tab}
                  className={`tab ${activeTab === tab ? "active" : ""}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {/* TAB CONTENT */}
            <div className="tab-content">

              {/* OVERVIEW */}
              {activeTab === "overview" && (
                <div className="overview-section">
                  <h2>About This Train</h2>
                  <p className="description">{train.description}</p>

                  <h3>Train Information</h3>
                  <div className="info-cards">
                    <div className="info-card-train">
                      <span className="info-icon">🚂</span>
                      <div>
                        <strong>Train Type</strong>
                        <span>{train.type.charAt(0).toUpperCase() + train.type.slice(1)} Express</span>
                      </div>
                    </div>
                    <div className="info-card-train">
                      <span className="info-icon">📋</span>
                      <div>
                        <strong>Coach Composition</strong>
                        <span>{train.coachComposition}</span>
                      </div>
                    </div>
                    <div className="info-card-train">
                      <span className="info-icon">🎫</span>
                      <div>
                        <strong>Available Classes</strong>
                        <span>{train.classes.map(c => c.name.split('-')[0].trim()).join(', ')}</span>
                      </div>
                    </div>
                    <div className="info-card-train">
                      <span className="info-icon">⏱️</span>
                      <div>
                        <strong>Average Delay</strong>
                        <span>~20 minutes (Historical data)</span>
                      </div>
                    </div>
                  </div>

                  <h3>Policies</h3>
                  <ul className="policy-list">
                    <li>🎫 <strong>Cancellation:</strong> {train.policies.cancellation}</li>
                    <li>⚡ <strong>Tatkal:</strong> {train.policies.tatkal}</li>
                    <li>🧳 <strong>Luggage:</strong> {train.policies.luggage}</li>
                    <li>👶 <strong>Children:</strong> {train.policies.children}</li>
                  </ul>
                </div>
              )}

              {/* ROUTE */}
              {activeTab === "route" && (
                <div className="route-section">
                  <h2>Train Route & Schedule</h2>
                  <div className="route-timeline">
                    {train.route.map((stop, idx) => (
                      <div key={idx} className="route-stop">
                        <div className="stop-marker">
                          <div className="marker-dot"></div>
                          {idx < train.route.length - 1 && <div className="marker-line"></div>}
                        </div>
                        <div className="stop-details">
                          <div className="stop-header">
                            <h3>{stop.station}</h3>
                            <span className="platform-badge">Platform {stop.platform}</span>
                          </div>
                          <div className="stop-times">
                            <span className="arrival">
                              {stop.arrival !== "—" && `Arrival: ${stop.arrival}`}
                            </span>
                            <span className="departure">
                              {stop.departure !== "—" && `Departure: ${stop.departure}`}
                            </span>
                            <span className="halt-time">{stop.halt}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* CLASSES */}
              {activeTab === "classes" && (
                <div className="classes-section">
                  <h2>Available Classes</h2>
                  <div className="classes-grid">
                    {train.classes.map((cls) => (
                      <div
                        key={cls.id}
                        className={`class-card ${selectedClass.id === cls.id ? "selected" : ""}`}
                        onClick={() => setSelectedClass(cls)}
                      >
                        <div className="class-header">
                          <h3>{cls.name}</h3>
                          <span className="class-price">₹{cls.price.toLocaleString()}</span>
                        </div>
                        <div className="class-info">
                          <span className="seats-info">🪑 {cls.seats} seats available</span>
                        </div>
                        <div className="class-amenities">
                          {cls.amenities.map((amenity, idx) => (
                            <span key={idx} className="amenity-tag">{amenity}</span>
                          ))}
                        </div>
                        <button className="select-class-btn">
                          {selectedClass.id === cls.id ? "✓ Selected" : "Select Class"}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* FACILITIES */}
              {activeTab === "facilities" && (
                <div className="facilities-section">
                  <h2>Onboard Facilities</h2>
                  <div className="facilities-grid">
                    {train.facilities.map((facility, idx) => (
                      <div key={idx} className="facility-card">
                        <span className="facility-icon">{facility.icon}</span>
                        <div>
                          <strong>{facility.name}</strong>
                          <span>{facility.desc}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* REVIEWS */}
              {activeTab === "reviews" && (
                <div className="reviews-section">
                  <h2>Passenger Reviews</h2>
                  <div className="reviews-list">
                    {train.reviews.map((review, idx) => (
                      <div key={idx} className="review-card">
                        <div className="review-header">
                          <div className="reviewer-info">
                            <div className="reviewer-avatar">{review.avatar}</div>
                            <div>
                              <strong>{review.name}</strong>
                              <span>{review.date}</span>
                            </div>
                          </div>
                          <div className="review-rating">{"⭐".repeat(review.rating)}</div>
                        </div>
                        <p className="review-text">{review.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* RIGHT: BOOKING WIDGET */}
          <div className="detail-sidebar">
            <div className="booking-widget">
              <div className="widget-header">
                <span className="widget-price">₹{selectedClass.price.toLocaleString()} <small>/person</small></span>
                <span className="widget-class">{selectedClass.name}</span>
              </div>

              <div className="widget-form">
                <div className="form-group">
                  <label>Journey Date</label>
                  <input
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                  />
                </div>

                <div className="form-group">
                  <label>Passengers</label>
                  <div className="passengers-controls">
                    <div className="passenger-row">
                      <span>Adults (12+ years)</span>
                      <div className="counter">
                        <button onClick={() => setPassengers({ ...passengers, adults: Math.max(1, passengers.adults - 1) })}>−</button>
                        <span>{passengers.adults}</span>
                        <button onClick={() => setPassengers({ ...passengers, adults: passengers.adults + 1 })}>+</button>
                      </div>
                    </div>
                    <div className="passenger-row">
                      <span>Children (5-11 years)</span>
                      <div className="counter">
                        <button onClick={() => setPassengers({ ...passengers, children: Math.max(0, passengers.children - 1) })}>−</button>
                        <span>{passengers.children}</span>
                        <button onClick={() => setPassengers({ ...passengers, children: passengers.children + 1 })}>+</button>
                      </div>
                    </div>
                    <div className="passenger-row">
                      <span>Senior Citizens (60+)</span>
                      <div className="counter">
                        <button onClick={() => setPassengers({ ...passengers, seniors: Math.max(0, passengers.seniors - 1) })}>−</button>
                        <span>{passengers.seniors}</span>
                        <button onClick={() => setPassengers({ ...passengers, seniors: passengers.seniors + 1 })}>+</button>
                      </div>
                    </div>
                  </div>
                </div>

                {travelDate && (
                  <div className="price-breakdown">
                    <div className="price-row">
                      <span>{totalPassengers} Passenger{totalPassengers > 1 ? "s" : ""} × ₹{selectedClass.price.toLocaleString()}</span>
                      <span>₹{totalPrice.toLocaleString()}</span>
                    </div>
                    <div className="price-row">
                      <span>Booking Fee</span>
                      <span>₹{Math.round(totalPrice * 0.02).toLocaleString()}</span>
                    </div>
                    <div className="price-row total">
                      <span>Total Fare</span>
                      <span>₹{Math.round(totalPrice * 1.02).toLocaleString()}</span>
                    </div>
                  </div>
                )}

                <button className="book-now-btn" onClick={handleBooking}>
                  Book Tickets
                </button>

                <div className="widget-benefits">
                  <div className="benefit-item">✓ Instant e-ticket</div>
                  <div className="benefit-item">✓ Easy cancellation</div>
                  <div className="benefit-item">✓ 24/7 support</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
    </div>
  );
}
