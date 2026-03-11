import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./FlightDetail.css";
import AuthModal from "../auth/AuthModal";

const FLIGHT_DATA = {
  1: {
    id: 1, airline: "Air India", flightNo: "AI-101", from: "Delhi", to: "Mumbai",
    departure: "06:00", arrival: "08:30", duration: "2h 30m", price: 6500,
    type: "economy", stops: "Non-stop", aircraft: "Boeing 787",
    description: "Air India's premier morning service between Delhi and Mumbai. Experience comfortable travel with complimentary meals and entertainment on our modern Boeing 787 Dreamliner.",
    facilities: [
      { icon: "🍽️", name: "Complimentary Meals", desc: "Hot meals & beverages" },
      { icon: "📺", name: "In-flight Entertainment", desc: "Movies, music & games" },
      { icon: "💺", name: "Comfortable Seating", desc: "Spacious legroom" },
      { icon: "📶", name: "WiFi Available", desc: "Stay connected (paid)" },
      { icon: "🧳", name: "Baggage Allowance", desc: "15kg cabin + 30kg check-in" },
      { icon: "🔌", name: "Power Outlets", desc: "USB & AC charging" },
    ],
    classes: [
      { id: 1, name: "Economy", seats: 180, price: 6500, baggage: "15kg + 30kg", amenities: ["Standard seat", "Meals included", "Entertainment", "1 check-in bag"] },
      { id: 2, name: "Premium Economy", seats: 42, price: 12000, baggage: "20kg + 40kg", amenities: ["Extra legroom", "Priority boarding", "Premium meals", "2 check-in bags"] },
      { id: 3, name: "Business Class", seats: 28, price: 22000, baggage: "30kg + 50kg", amenities: ["Lie-flat seats", "Lounge access", "Fine dining", "3 check-in bags"] },
    ],
    schedule: [
      { day: "Monday", departure: "06:00", arrival: "08:30", status: "Available" },
      { day: "Tuesday", departure: "06:00", arrival: "08:30", status: "Available" },
      { day: "Wednesday", departure: "06:00", arrival: "08:30", status: "Available" },
      { day: "Thursday", departure: "06:00", arrival: "08:30", status: "Available" },
      { day: "Friday", departure: "06:00", arrival: "08:30", status: "Available" },
      { day: "Saturday", departure: "06:00", arrival: "08:30", status: "Available" },
      { day: "Sunday", departure: "06:00", arrival: "08:30", status: "Available" },
    ],
    policies: {
      cancellation: "Free cancellation up to 24 hours before departure. 50% refund within 24 hours. No refund after departure.",
      baggage: "Economy: 15kg cabin + 30kg check-in. Premium: 20kg + 40kg. Business: 30kg + 50kg.",
      checkIn: "Web check-in opens 48 hours before departure. Airport check-in closes 45 minutes before.",
    },
    reviews: [
      { name: "Priya Sharma", rating: 5, date: "Jan 2026", text: "Excellent flight! On-time departure, friendly crew, and delicious food. The Boeing 787 is so comfortable with large windows and smooth ride.", avatar: "PS" },
      { name: "Rahul Verma", rating: 4, date: "Dec 2025", text: "Good service overall. Seat was comfortable and entertainment system worked well. Minor delay of 15 minutes but crew kept us informed.", avatar: "RV" },
    ],
  },
  default: {
    id: 0, airline: "Airline", flightNo: "XX-000", from: "City A", to: "City B",
    departure: "10:00", arrival: "12:00", duration: "2h 00m", price: 5000,
    type: "economy", stops: "Non-stop", aircraft: "Aircraft",
    description: "Comfortable flight service.", facilities: [],
    classes: [{ id: 1, name: "Economy", seats: 150, price: 5000, baggage: "15kg + 30kg", amenities: ["Standard seat", "Meals"] }],
    schedule: [], policies: { cancellation: "Standard", baggage: "15kg+30kg", checkIn: "Web check-in available" },
    reviews: [],
  },
};

export default function FlightDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const flight = FLIGHT_DATA[id] || FLIGHT_DATA.default;

  const [selectedClass, setSelectedClass] = useState(flight.classes[0]);
  const [travelDate, setTravelDate] = useState("");
  const [passengers, setPassengers] = useState({ adults: 1, children: 0, infants: 0 });
  const [activeTab, setActiveTab] = useState("overview");
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleBooking = () => {
    // 🔐 Check Auth
    const user = localStorage.getItem("currentUser");
    if (!user) {
      setShowAuthModal(true);
      return;
    }

    if (!travelDate) { alert("Please select travel date"); return; }
    navigate("/book-flight", {
      state: {
        flightId: flight.id, airline: flight.airline, flightNo: flight.flightNo,
        from: flight.from, to: flight.to, departure: flight.departure, arrival: flight.arrival,
        duration: flight.duration, aircraft: flight.aircraft, travelDate,
        classType: selectedClass.name, passengers, pricePerTicket: selectedClass.price,
      },
    });
  };

  const totalPassengers = passengers.adults + passengers.children + passengers.infants;
  const totalPrice = selectedClass.price * (passengers.adults + passengers.children);

  return (
    <div className="flight-detail-page">
      <div className="breadcrumb">
        <div className="container">
          <span onClick={() => navigate("/")}>Home</span><span className="separator">›</span>
          <span onClick={() => navigate("/flight")}>Flights</span><span className="separator">›</span>
          <span className="active">{flight.flightNo} - {flight.airline}</span>
        </div>
      </div>

      <section className="flight-hero">
        <div className="container">
          <div className="hero-content">
            <div className="flight-badge">{flight.type.toUpperCase()}</div>
            <h1>{flight.airline}</h1>
            <div className="flight-number">Flight {flight.flightNo} • {flight.aircraft}</div>
            <div className="route-info">
              <div className="route-station"><span className="station-name">{flight.from}</span><span className="time">{flight.departure}</span></div>
              <div className="route-line"><div className="plane-icon">✈️</div><div className="duration">{flight.duration}</div></div>
              <div className="route-station"><span className="station-name">{flight.to}</span><span className="time">{flight.arrival}</span></div>
            </div>
            <div className="hero-meta">
              <span className="meta-item">✈️ {flight.stops}</span>
              <span className="meta-item">🛫 {flight.aircraft}</span>
              <span className="meta-item">⭐ On-Time: 92%</span>
            </div>
          </div>
          <div className="hero-plane-graphic">
            <svg viewBox="0 0 300 200" className="plane-svg">
              <defs><linearGradient id="planeGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0ea5e9" /><stop offset="100%" stopColor="#0284c7" />
              </linearGradient></defs>
              <ellipse cx="150" cy="160" rx="100" ry="15" fill="#e0f2fe" opacity="0.4" />
              <path d="M150,60 L170,90 L250,100 L170,110 L150,140 L130,110 L50,100 L130,90 Z" fill="url(#planeGrad)" />
              <circle cx="150" cy="100" r="12" fill="#fff" opacity="0.3" />
              <path d="M150,100 L180,80 L190,85 L160,100 Z" fill="#0284c7" />
              <path d="M150,100 L120,80 L110,85 L140,100 Z" fill="#0284c7" />
            </svg>
          </div>
        </div>
      </section>

      <div className="container"><div className="detail-layout"><div className="detail-main">
        <div className="detail-tabs">
          {["overview", "schedule", "classes", "facilities", "reviews"].map(tab => (
            <button key={tab} className={`tab ${activeTab === tab ? "active" : ""}`} onClick={() => setActiveTab(tab)}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="tab-content">
          {activeTab === "overview" && (
            <div className="overview-section">
              <h2>About This Flight</h2><p className="description">{flight.description}</p>
              <h3>Flight Information</h3>
              <div className="info-cards">
                {[["✈️", "Aircraft Type", flight.aircraft], ["🕐", "Flight Duration", flight.duration],
                ["🛑", "Stops", flight.stops], ["📋", "Operated By", flight.airline]].map(([icon, label, val], i) => (
                  <div key={i} className="info-card-flight">
                    <span className="info-icon">{icon}</span><div><strong>{label}</strong><span>{val}</span></div>
                  </div>
                ))}
              </div>
              <h3>Policies</h3>
              <ul className="policy-list">
                <li>🎫 <strong>Cancellation:</strong> {flight.policies.cancellation}</li>
                <li>🧳 <strong>Baggage:</strong> {flight.policies.baggage}</li>
                <li>✅ <strong>Check-in:</strong> {flight.policies.checkIn}</li>
              </ul>
            </div>
          )}

          {activeTab === "schedule" && (
            <div className="schedule-section">
              <h2>Weekly Flight Schedule</h2>
              <div className="schedule-table">
                {flight.schedule.map((s, i) => (
                  <div key={i} className="schedule-row">
                    <span className="day">{s.day}</span>
                    <span className="dep-time">Dep: {s.departure}</span>
                    <span className="arr-time">Arr: {s.arrival}</span>
                    <span className={`status ${s.status.toLowerCase()}`}>{s.status}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "classes" && (
            <div className="classes-section">
              <h2>Available Classes</h2>
              <div className="classes-grid">
                {flight.classes.map(cls => (
                  <div key={cls.id} className={`class-card ${selectedClass.id === cls.id ? "selected" : ""}`}
                    onClick={() => setSelectedClass(cls)}>
                    <div className="class-header"><h3>{cls.name}</h3><span className="class-price">₹{cls.price.toLocaleString()}</span></div>
                    <div className="class-info"><span>🪑 {cls.seats} seats</span><span>🧳 {cls.baggage}</span></div>
                    <div className="class-amenities">{cls.amenities.map((a, i) => <span key={i} className="amenity-tag">{a}</span>)}</div>
                    <button className="select-class-btn">{selectedClass.id === cls.id ? "✓ Selected" : "Select Class"}</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "facilities" && (
            <div className="facilities-section">
              <h2>Onboard Facilities</h2>
              <div className="facilities-grid">
                {flight.facilities.map((f, i) => (
                  <div key={i} className="facility-card">
                    <span className="facility-icon">{f.icon}</span><div><strong>{f.name}</strong><span>{f.desc}</span></div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="reviews-section">
              <h2>Passenger Reviews</h2>
              <div className="reviews-list">
                {flight.reviews.map((r, i) => (
                  <div key={i} className="review-card">
                    <div className="review-header">
                      <div className="reviewer-info">
                        <div className="reviewer-avatar">{r.avatar}</div>
                        <div><strong>{r.name}</strong><span>{r.date}</span></div>
                      </div>
                      <div className="review-rating">{"⭐".repeat(r.rating)}</div>
                    </div>
                    <p className="review-text">{r.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

        <div className="detail-sidebar">
          <div className="booking-widget">
            <div className="widget-header">
              <span className="widget-price">₹{selectedClass.price.toLocaleString()} <small>/person</small></span>
              <span className="widget-class">{selectedClass.name}</span>
            </div>
            <div className="widget-form">
              <div className="form-group"><label>Travel Date</label>
                <input type="date" value={travelDate} onChange={e => setTravelDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]} />
              </div>
              <div className="form-group"><label>Passengers</label>
                <div className="passengers-controls">
                  {[["Adults (12+)", "adults"], ["Children (2-11)", "children"], ["Infants (<2)", "infants"]].map(([label, key]) => (
                    <div key={key} className="passenger-row">
                      <span>{label}</span>
                      <div className="counter">
                        <button onClick={() => setPassengers({ ...passengers, [key]: Math.max(key === "adults" ? 1 : 0, passengers[key] - 1) })}>−</button>
                        <span>{passengers[key]}</span>
                        <button onClick={() => setPassengers({ ...passengers, [key]: passengers[key] + 1 })}>+</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {travelDate && (
                <div className="price-breakdown">
                  <div className="price-row"><span>Adults × {passengers.adults}</span><span>₹{(selectedClass.price * passengers.adults).toLocaleString()}</span></div>
                  {passengers.children > 0 && <div className="price-row"><span>Children × {passengers.children}</span><span>₹{(selectedClass.price * passengers.children).toLocaleString()}</span></div>}
                  <div className="price-row"><span>Taxes & Fees</span><span>₹{Math.round(totalPrice * 0.1).toLocaleString()}</span></div>
                  <div className="price-row total"><span>Total Fare</span><span>₹{Math.round(totalPrice * 1.1).toLocaleString()}</span></div>
                </div>
              )}
              <button className="book-now-btn" onClick={handleBooking}>Book Flight</button>
              <div className="widget-benefits">
                <div className="benefit-item">✓ Instant confirmation</div>
                <div className="benefit-item">✓ Easy cancellation</div>
                <div className="benefit-item">✓ 24/7 support</div>
              </div>
            </div>
          </div>
        </div>
      </div></div>
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
    </div>
  );
}
