import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./ConfirmHotelBooking.css";

export default function ConfirmHotelBooking() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showSuccess, setShowSuccess] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  // Get booking data from navigation state
  const bookingData = location.state || {
    bookingId: "HB1234567890",
    hotelId: 1,
    hotelName: "Taj Palace Dubai",
    roomType: "Deluxe Room",
    checkIn: "2026-03-15",
    checkOut: "2026-03-18",
    guests: { adults: 2, children: 0, rooms: 1 },
    pricePerNight: 25000,
    contactDetails: {
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@example.com",
      phone: "+91 9876543210",
      address: "123 MG Road",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400001"
    },
    specialRequests: "",
    paymentMethod: "card",
    totalAmount: 84000,
    nights: 3
  };

  // Success animation trigger
  useEffect(() => {
    setTimeout(() => setShowSuccess(true), 200);
    setTimeout(() => setEmailSent(true), 2000);
  }, []);

  const handleDownloadVoucher = () => {
    alert("Hotel E-Voucher PDF would download here!\nBooking ID: " + bookingData.bookingId);
  };

  const handlePrint = () => {
    window.print();
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "Not specified";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-IN", {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const serviceFee = 500;
  const tax = Math.round((bookingData.nights * bookingData.pricePerNight * bookingData.guests.rooms) * 0.12);

  return (
    <div className="confirm-hotel-page">

      {/* HEADER */}
      <div className="confirm-header">
        <div className="container">
          <button className="back-home" onClick={() => navigate("/")}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            Back to Home
          </button>
          <div className="header-logo">
            <span className="logo-icon">🏨</span>
            <span className="logo-text">Book your Hotels With Us</span>
          </div>
          <button className="print-btn" onClick={handlePrint}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <polyline points="6 9 6 2 18 2 18 9" />
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
              <rect x="6" y="14" width="12" height="8" />
            </svg>
            Print
          </button>
        </div>
      </div>

      <div className="container">

        {/* SUCCESS ANIMATION */}
        <div className={`success-section ${showSuccess ? "show" : ""}`}>
          <div className="success-icon-wrap">
            <svg className="success-checkmark" viewBox="0 0 52 52">
              <circle className="checkmark-circle" cx="26" cy="26" r="25" fill="none" />
              <path className="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
            </svg>
          </div>
          <h1 className="success-title">Hotel Booking Confirmed! 🎉</h1>
          <p className="success-subtitle">
            Your reservation is confirmed. E-voucher sent to <strong>{bookingData.contactDetails.email}</strong>
          </p>

          {emailSent && (
            <div className="email-sent-badge">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              Confirmation email sent ✓
            </div>
          )}
        </div>

        {/* BOOKING DETAILS GRID */}
        <div className="details-grid">

          {/* LEFT: BOOKING INFO */}
          <div className="details-main">

            <div className="info-card">
              <div className="card-header">
                <h2>🏨 Hotel Reservation</h2>
                <span className="booking-id">ID: {bookingData.bookingId}</span>
              </div>

              <div className="hotel-showcase">
                <div className="hotel-image" style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
                  <span className="hotel-icon">🏨</span>
                </div>
                <div className="hotel-info">
                  <h3>{bookingData.hotelName}</h3>
                  <p className="room-type">{bookingData.roomType}</p>
                  <div className="hotel-meta">
                    <span className="meta-item">⭐ 4.9 Rating</span>
                    <span className="meta-item">📍 Prime Location</span>
                  </div>
                </div>
              </div>

              <div className="info-grid">
                <div className="info-item">
                  <span className="info-label">Check-in</span>
                  <span className="info-value">{formatDate(bookingData.checkIn)}</span>
                  <span className="info-time">After 3:00 PM</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Check-out</span>
                  <span className="info-value">{formatDate(bookingData.checkOut)}</span>
                  <span className="info-time">Before 12:00 PM</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Duration</span>
                  <span className="info-value">{bookingData.nights} Night{bookingData.nights > 1 ? "s" : ""}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Guests</span>
                  <span className="info-value">
                    {bookingData.guests.adults} Adult{bookingData.guests.adults > 1 ? "s" : ""}
                    {bookingData.guests.children > 0 && `, ${bookingData.guests.children} Child${bookingData.guests.children > 1 ? "ren" : ""}`}
                  </span>
                </div>
                <div className="info-item">
                  <span className="info-label">Rooms</span>
                  <span className="info-value">{bookingData.guests.rooms} Room{bookingData.guests.rooms > 1 ? "s" : ""}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Booking Status</span>
                  <span className="status-badge confirmed">✓ Confirmed</span>
                </div>
              </div>

              {bookingData.specialRequests && (
                <div className="special-requests">
                  <h4>📝 Your Special Requests</h4>
                  <p>{bookingData.specialRequests}</p>
                  <small>Subject to availability. Hotel will do their best to accommodate.</small>
                </div>
              )}
            </div>

            <div className="info-card">
              <div className="card-header">
                <h2>👤 Guest Information</h2>
              </div>
              <div className="info-grid">
                <div className="info-item">
                  <span className="info-label">Guest Name</span>
                  <span className="info-value">{bookingData.contactDetails.firstName} {bookingData.contactDetails.lastName}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Email</span>
                  <span className="info-value">{bookingData.contactDetails.email}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Phone</span>
                  <span className="info-value">{bookingData.contactDetails.phone}</span>
                </div>
                <div className="info-item full-width">
                  <span className="info-label">Address</span>
                  <span className="info-value">
                    {bookingData.contactDetails.address}, {bookingData.contactDetails.city}, {bookingData.contactDetails.state} - {bookingData.contactDetails.pincode}
                  </span>
                </div>
              </div>
            </div>

            <div className="info-card">
              <div className="card-header">
                <h2>💰 Payment Details</h2>
              </div>
              <div className="payment-breakdown">
                <div className="payment-row">
                  <span>Room Charges ({bookingData.nights} nights × {bookingData.guests.rooms} room{bookingData.guests.rooms > 1 ? "s" : ""})</span>
                  <span>₹{(bookingData.nights * (bookingData.pricePerNight || 0) * (bookingData.guests?.rooms || 1)).toLocaleString()}</span>
                </div>
                <div className="payment-row">
                  <span>Service Fee</span>
                  <span>₹{(serviceFee || 0).toLocaleString()}</span>
                </div>
                <div className="payment-row">
                  <span>Taxes & Fees (12%)</span>
                  <span>₹{(tax || 0).toLocaleString()}</span>
                </div>
                <div className="payment-row total">
                  <span>Total Amount Paid</span>
                  <span>₹{(bookingData.totalAmount || 0).toLocaleString()}</span>
                </div>
                <div className="payment-status">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  Payment Successful via {bookingData.paymentMethod === "card" ? "Card" : bookingData.paymentMethod === "upi" ? "UPI" : bookingData.paymentMethod === "netbanking" ? "Net Banking" : "Wallet"}
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT: ACTIONS & INFO */}
          <div className="details-sidebar">

            {/* QUICK ACTIONS */}
            <div className="action-card">
              <h3>📥 Your E-Voucher</h3>
              <p>Download your hotel voucher and present it at check-in.</p>
              <button className="download-btn" onClick={handleDownloadVoucher}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download E-Voucher (PDF)
              </button>
            </div>

            {/* IMPORTANT INFO */}
            <div className="action-card info-card-special">
              <h3>ℹ️ Important Information</h3>
              <ul className="info-list">
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Valid ID proof required at check-in
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Credit card for incidentals
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Early check-in subject to availability
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Free cancellation up to 48 hours
                </li>
              </ul>
            </div>

            {/* SUPPORT */}
            <div className="action-card support">
              <h3>💬 Need Assistance?</h3>
              <p>Our hotel concierge team is here 24/7 to help you.</p>
              <div className="support-options">
                <button className="support-btn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  Call Hotel
                </button>
                <button className="support-btn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                  Live Chat
                </button>
              </div>
              <div className="support-phone">
                📞 +91 1800-HOTEL-24 (Toll Free)
              </div>
            </div>

          </div>
        </div>

        {/* WHAT TO EXPECT */}
        <div className="next-steps">
          <h2>🏨 What to Expect at Check-in</h2>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3>Present Your Voucher</h3>
              <p>Show your e-voucher (digital or printed) along with a valid government-issued photo ID at the reception desk.</p>
            </div>
            <div className="step-card">
              <div className="step-number">2</div>
              <h3>Provide Card for Incidentals</h3>
              <p>A credit/debit card will be required for any additional charges like room service, minibar, or extended stay.</p>
            </div>
            <div className="step-card">
              <div className="step-number">3</div>
              <h3>Review Room Details</h3>
              <p>Hotel staff will brief you on room amenities, breakfast timings, WiFi password, and emergency procedures.</p>
            </div>
            <div className="step-card">
              <div className="step-number">4</div>
              <h3>Enjoy Your Stay!</h3>
              <p>Relax and make the most of your hotel's facilities. Don't hesitate to contact the concierge for any assistance.</p>
            </div>
          </div>
        </div>

        {/* EXPLORE MORE */}
        <div className="explore-more">
          <h2>Plan Your Next Adventure</h2>
          <div className="explore-actions">
            <button className="explore-btn" onClick={() => navigate("/hotels")}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
              Browse More Hotels
            </button>
            <button className="explore-btn" onClick={() => navigate("/packages")}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
              </svg>
              Explore Packages
            </button>
            <button className="explore-btn" onClick={() => navigate("/flights")}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
              </svg>
              Book Flights
            </button>
          </div>
        </div>

      </div>

      {/* FOOTER */}
      <div className="confirm-footer">
        <div className="container">
          <p>© 2026 WanderLust Travel. All rights reserved.</p>
          <div className="footer-links">
            <span>Terms & Conditions</span>
            <span>Privacy Policy</span>
            <span>Cancellation Policy</span>
            <span>Contact Us</span>
          </div>
        </div>
      </div>

    </div>
  );
}
