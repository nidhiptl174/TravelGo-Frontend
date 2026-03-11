import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./ConfirmTrainBooking.css";

export default function ConfirmTrainBooking() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showSuccess, setShowSuccess] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const bookingData = location.state || {
    bookingId: "TR1234567890", trainName: "Rajdhani Express", trainNumber: "12301",
    from: "Mumbai", to: "Delhi", departure: "16:35", arrival: "08:35",
    duration: "16h 00m", travelDate: "2026-03-15", classType: "2A - AC 2-Tier",
    passengers: { adults: 1, children: 0, seniors: 0 },
    passengerDetails: [{ name: "John Doe", age: "30", gender: "Male", berth: "Lower" }],
    contactDetails: {
      email: "john@example.com", phone: "+91 9876543210",
      address: "123 Street", city: "Mumbai", state: "Maharashtra", pincode: "400001"
    },
    paymentMethod: "upi", totalAmount: 2900, bookingFee: 50,
  };

  useEffect(() => {
    setTimeout(() => setShowSuccess(true), 200);
    setTimeout(() => setEmailSent(true), 2000);
  }, []);

  const passengersToDisplay = bookingData.travelers || bookingData.passengerDetails || [];
  const totalPassengers = passengersToDisplay.length;

  return (
    <div className="confirm-train-page">
      <div className="confirm-header">
        <div className="container">
          <button className="back-home" onClick={() => navigate("/")}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            Back to Home
          </button>
          <div className="header-logo"><span className="logo-icon">🚂</span><span className="logo-text">TravelGo Trains</span></div>
          <button className="print-btn" onClick={() => window.print()}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="6" y="14" width="12" height="8" />
            </svg>
            Print
          </button>
        </div>
      </div>

      <div className="container">
        <div className={`success-section ${showSuccess ? "show" : ""}`}>
          <div className="success-icon-wrap">
            <svg className="success-checkmark" viewBox="0 0 52 52">
              <circle className="checkmark-circle" cx="26" cy="26" r="25" fill="none" />
              <path className="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
            </svg>
          </div>
          <h1 className="success-title">Ticket Booked Successfully! 🎉</h1>
          <p className="success-subtitle">Your e-ticket has been sent to <strong>{bookingData.contactDetails.email}</strong></p>
          {emailSent && (
            <div className="email-sent-badge">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
              </svg>
              E-ticket sent ✓
            </div>
          )}
        </div>

        <div className="details-grid">
          <div className="details-main">
            <div className="info-card">
              <div className="card-header"><h2>🚂 Train Booking Details</h2><span className="booking-id">PNR: {bookingData.bookingId}</span></div>
              <div className="train-showcase">
                <div className="train-visual">
                  <svg viewBox="0 0 100 60" className="train-mini-svg">
                    <rect x="10" y="20" width="80" height="25" rx="3" fill="#f97316" />
                    <rect x="15" y="23" width="10" height="8" fill="#fff" opacity=".3" />
                    <rect x="30" y="23" width="10" height="8" fill="#fff" opacity=".3" />
                    <rect x="45" y="23" width="10" height="8" fill="#fff" opacity=".3" />
                    <rect x="60" y="23" width="10" height="8" fill="#fff" opacity=".3" />
                    <rect x="75" y="23" width="10" height="8" fill="#fff" opacity=".3" />
                    <circle cx="30" cy="48" r="5" fill="#1f2937" /><circle cx="30" cy="48" r="2" fill="#6b7280" />
                    <circle cx="70" cy="48" r="5" fill="#1f2937" /><circle cx="70" cy="48" r="2" fill="#6b7280" />
                  </svg>
                </div>
                <div><h3>{bookingData.trainName}</h3><p>{bookingData.trainNumber} | {bookingData.classType}</p></div>
              </div>
              <div className="journey-timeline">
                <div className="journey-point"><strong>{bookingData.from}</strong><span>{bookingData.departure}</span></div>
                <div className="journey-line"><span>{bookingData.duration}</span></div>
                <div className="journey-point"><strong>{bookingData.to}</strong><span>{bookingData.arrival}</span></div>
              </div>
              <div className="info-grid">
                <div className="info-item"><span className="info-label">Journey Date</span><span className="info-value">{new Date(bookingData.travelDate).toLocaleDateString("en-IN", { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span></div>
                <div className="info-item"><span className="info-label">Total Passengers</span><span className="info-value">{totalPassengers} Passenger{totalPassengers > 1 ? "s" : ""}</span></div>
                <div className="info-item"><span className="info-label">Booking Status</span><span className="status-badge confirmed">✓ Confirmed</span></div>
              </div>
            </div>

            <div className="info-card">
              <div className="card-header"><h2>👥 Passenger Details</h2></div>
              <div className="passengers-list">
                {passengersToDisplay.map((p, i) => (
                  <div key={i} className="passenger-item">
                    <div className="passenger-header"><strong>Passenger {i + 1}</strong><span className="seat-badge">Seat: {p.berth || "Confirmed"}</span></div>
                    <div className="passenger-meta"><span>👤 {p.name || `${p.firstName || ""} ${p.lastName || ""}`.trim()}</span><span>🎂 {p.age} years</span><span>⚧ {p.gender}</span></div>
                  </div>
                ))}
              </div>
            </div>

            <div className="info-card">
              <div className="card-header"><h2>📧 Contact Information</h2></div>
              <div className="info-grid">
                <div className="info-item"><span className="info-label">Email</span><span className="info-value">{bookingData.contactDetails.email}</span></div>
                <div className="info-item"><span className="info-label">Phone</span><span className="info-value">{bookingData.contactDetails.phone}</span></div>
                <div className="info-item full-width"><span className="info-label">Address</span><span className="info-value">{bookingData.contactDetails.address}, {bookingData.contactDetails.city}, {bookingData.contactDetails.state} - {bookingData.contactDetails.pincode}</span></div>
              </div>
            </div>

            <div className="info-card">
              <div className="card-header"><h2>💰 Payment Summary</h2></div>
              <div className="payment-breakdown">
                <div className="payment-row"><span>Ticket Fare ({totalPassengers} passengers)</span><span>₹{(bookingData.totalAmount - bookingData.bookingFee).toLocaleString()}</span></div>
                <div className="payment-row"><span>Booking Fee</span><span>₹{bookingData.bookingFee.toLocaleString()}</span></div>
                <div className="payment-row total"><span>Total Paid</span><span>₹{bookingData.totalAmount.toLocaleString()}</span></div>
                <div className="payment-status">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                  Payment via {bookingData.paymentMethod.toUpperCase()}
                </div>
              </div>
            </div>
          </div>

          <div className="details-sidebar">
            <div className="action-card">
              <h3>📥 Download E-Ticket</h3>
              <p>Download your e-ticket and present it during journey.</p>
              <button className="download-btn" onClick={() => alert("E-Ticket PDF: " + bookingData.bookingId)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download E-Ticket
              </button>
            </div>

            <div className="action-card checklist">
              <h3>✅ Journey Checklist</h3>
              <ul>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="20 6 9 17 4 12" /></svg>Valid ID proof (Aadhaar/PAN/Passport)</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="20 6 9 17 4 12" /></svg>E-ticket (printed or digital)</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="20 6 9 17 4 12" /></svg>Reach station 30 mins early</li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="20 6 9 17 4 12" /></svg>Check platform number</li>
              </ul>
            </div>

            <div className="action-card support">
              <h3>💬 Need Help?</h3>
              <p>24/7 IRCTC customer support available.</p>
              <div className="support-phone">📞 139 (IRCTC Helpline)</div>
            </div>
          </div>
        </div>

        <div className="next-steps">
          <h2>🚆 Important Journey Information</h2>
          <div className="steps-grid">
            {[
              ["1", "Arrive Early", "Reach the station at least 30 minutes before departure to find your coach and settle in."],
              ["2", "Check Coach Position", "View your coach position chart at the platform or use the NTES app for real-time updates."],
              ["3", "Carry Valid ID", "Keep your government-issued ID ready along with the e-ticket for TTE verification."],
              ["4", "Track Your Train", "Use NTES/RailYatri apps to track your train's live running status and delays."]
            ].map(([num, title, desc]) => (
              <div key={num} className="step-card"><div className="step-number">{num}</div><h3>{title}</h3><p>{desc}</p></div>
            ))}
          </div>
        </div>

        <div className="explore-more">
          <h2>Continue Your Journey Planning</h2>
          <div className="explore-actions">
            {[["trains", "🚂", "Book More Trains"], ["hotels", "🏨", "Find Hotels"], ["packages", "📦", "Explore Packages"]].map(([path, icon, label]) => (
              <button key={path} className="explore-btn" onClick={() => navigate("/" + path)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
                </svg>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="confirm-footer">
        <div className="container">
          <p>© 2026 WanderLust Travel. All rights reserved.</p>
          <div className="footer-links">
            {["Terms", "Privacy", "Cancellation", "Contact"].map(l => <span key={l}>{l}</span>)}
          </div>
        </div>
      </div>
    </div>
  );
}
