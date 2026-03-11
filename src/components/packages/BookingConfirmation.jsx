import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./BookingConfirmation.css";

export default function BookingConfirmation() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showSuccess, setShowSuccess] = useState(false);

  // Get booking data from navigation state
  const bookingData = location.state || {
    bookingId: "BK1234567890",
    packageId: 1,
    packageName: "Abu-Dhabi Adventure",
    adults: 2,
    children: 0,
    date: "2026-03-15",
    totalPrice: 110000,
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
    totalAmount: 115500
  };

  // Calculate derived values
  const serviceFee = 500;
  const tax = Math.round(bookingData.totalPrice * 0.05);
  const adultPrice = bookingData.totalPrice / (bookingData.adults || 1);
  const childPrice = bookingData.children > 0 ? adultPrice * 0.7 : 0;

  // Success animation trigger
  useEffect(() => {
    setTimeout(() => setShowSuccess(true), 200);
  }, []);

  // Auto-send email (simulated)
  const [emailSent, setEmailSent] = useState(false);
  useEffect(() => {
    setTimeout(() => setEmailSent(true), 2000);
  }, []);

  const handleDownloadTicket = () => {
    // In real app, generate PDF
    alert("E-Ticket PDF would download here!\nBooking ID: " + bookingData.bookingId);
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

  return (
    <div className="confirmation-page">

      {/* HEADER */}
      <div className="confirmation-header">
        <div className="container">
          <button className="back-home" onClick={() => navigate("/")}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            Back to Home
          </button>
          <div className="header-logo">
            <span className="logo-icon">🌍</span>
            <span className="logo-text">TravelGo</span>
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
          <h1 className="success-title">Booking Confirmed! 🎉</h1>
          <p className="success-subtitle">
            Your adventure is just around the corner. We've sent a confirmation email to <strong>{bookingData.contactDetails.email}</strong>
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

        {/* BOOKING DETAILS CARD */}
        <div className="details-grid">

          {/* LEFT: BOOKING INFO */}
          <div className="details-main">

            <div className="info-card">
              <div className="card-header">
                <h2>📋 Booking Details</h2>
                <span className="booking-id">ID: {bookingData.bookingId}</span>
              </div>

              <div className="info-grid">
                <div className="info-item">
                  <span className="info-label">Package</span>
                  <span className="info-value">{bookingData.packageName}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Travel Date</span>
                  <span className="info-value">{formatDate(bookingData.date)}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Travelers</span>
                  <span className="info-value">
                    {bookingData.adults} Adult{bookingData.adults > 1 ? 's' : ''}
                    {bookingData.children > 0 && `, ${bookingData.children} Child${bookingData.children > 1 ? 'ren' : ''}`}
                  </span>
                </div>
                <div className="info-item">
                  <span className="info-label">Booking Status</span>
                  <span className="status-badge confirmed">✓ Confirmed</span>
                </div>
              </div>
            </div>

            <div className="info-card">
              <div className="card-header">
                <h2>👤 Contact Information</h2>
              </div>
              <div className="info-grid">
                <div className="info-item">
                  <span className="info-label">Name</span>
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
                <div className="info-item">
                  <span className="info-label">Address</span>
                  <span className="info-value">
                    {bookingData.contactDetails.address}, {bookingData.contactDetails.city}, {bookingData.contactDetails.state} - {bookingData.contactDetails.pincode}
                  </span>
                </div>
              </div>
            </div>

            <div className="info-card">
              <div className="card-header">
                <h2>💰 Payment Summary</h2>
              </div>
              <div className="payment-breakdown">
                <div className="payment-row">
                  <span>Adults ({bookingData.adults} × ₹{adultPrice.toLocaleString()})</span>
                  <span>₹{(bookingData.adults * adultPrice).toLocaleString()}</span>
                </div>
                {bookingData.children > 0 && (
                  <div className="payment-row">
                    <span>Children ({bookingData.children} × ₹{Math.round(childPrice).toLocaleString()})</span>
                    <span>₹{(bookingData.children * childPrice).toLocaleString()}</span>
                  </div>
                )}
                <div className="payment-row">
                  <span>Service Fee</span>
                  <span>₹{serviceFee.toLocaleString()}</span>
                </div>
                <div className="payment-row">
                  <span>Tax (5%)</span>
                  <span>₹{tax.toLocaleString()}</span>
                </div>
                <div className="payment-row total">
                  <span>Total Amount Paid</span>
                  <span>₹{bookingData.totalAmount.toLocaleString()}</span>
                </div>
                <div className="payment-row">
                  <span>Payment Method</span>
                  <span style={{ textTransform: 'capitalize', fontWeight: 600 }}>
                    {bookingData.paymentMethod === 'card' && '💳 Credit/Debit Card'}
                    {bookingData.paymentMethod === 'upi' && '📱 UPI Payment'}
                    {bookingData.paymentMethod === 'netbanking' && '🏦 Net Banking'}
                    {!bookingData.paymentMethod && '—'}
                  </span>
                </div>
                <div className="payment-status">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  {bookingData.paymentStatus === 'paid' || !bookingData.paymentStatus
                    ? 'Payment Successful'
                    : bookingData.paymentStatus === 'failed'
                      ? '❌ Payment Failed'
                      : '⏳ Payment Pending'}
                </div>
              </div>
            </div>


          </div>

          {/* RIGHT: ACTIONS & TIPS */}
          <div className="details-sidebar">

            {/* QUICK ACTIONS */}
            <div className="action-card">
              <h3>📥 Your E-Ticket</h3>
              <p>Download your e-ticket and keep it handy during your journey.</p>
              <button className="download-btn" onClick={handleDownloadTicket}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download E-Ticket (PDF)
              </button>
            </div>

            {/* TRAVEL CHECKLIST */}
            <div className="action-card checklist">
              <h3>✅ Travel Checklist</h3>
              <ul>
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Valid passport with 6-month validity
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Visa (if required for destination)
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Travel insurance documents
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Hotel & flight confirmations
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Emergency contact numbers
                </li>
              </ul>
            </div>

            {/* SUPPORT */}
            <div className="action-card support">
              <h3>💬 Need Help?</h3>
              <p>Our travel experts are here 24/7 to assist you.</p>
              <div className="support-options">
                <button className="support-btn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  Call Support
                </button>
                <button className="support-btn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                  Live Chat
                </button>
              </div>
              <div className="support-phone">
                📞 +91 1800-123-4567 (Toll Free)
              </div>
            </div>

          </div>
        </div>

        {/* NEXT STEPS */}
        <div className="next-steps">
          <h2>🚀 What's Next?</h2>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3>Check Your Email</h3>
              <p>We've sent your booking confirmation and e-ticket to your email. Please check your inbox and spam folder.</p>
            </div>
            <div className="step-card">
              <div className="step-number">2</div>
              <h3>Prepare Documents</h3>
              <p>Ensure your passport, visa (if needed), and other travel documents are ready and up to date.</p>
            </div>
            <div className="step-card">
              <div className="step-number">3</div>
              <h3>Pack Smart</h3>
              <p>Check the weather forecast and pack accordingly. Don't forget your essentials and medications!</p>
            </div>
            <div className="step-card">
              <div className="step-number">4</div>
              <h3>Enjoy Your Trip!</h3>
              <p>Relax and get excited for your upcoming adventure. Safe travels and have an amazing time!</p>
            </div>
          </div>
        </div>

        {/* EXPLORE MORE */}
        <div className="explore-more">
          <h2>Continue Planning Your Adventure</h2>
          <div className="explore-actions">
            <button className="explore-btn" onClick={() => navigate("/packages")}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
              </svg>
              Browse More Packages
            </button>
            <button className="explore-btn" onClick={() => navigate("/flights")}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
              </svg>
              Book Additional Flights
            </button>
            <button className="explore-btn" onClick={() => navigate("/hotels")}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
              Find Hotels
            </button>
          </div>
        </div>

      </div>

      {/* FOOTER */}
      <div className="confirmation-footer">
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
