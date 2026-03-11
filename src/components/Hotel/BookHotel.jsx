import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import "./BookHotel.css";

export default function BookHotel() {
  const navigate = useNavigate();
  const location = useLocation();

  const rawState = location.state || {};
  const bookingData = {
    hotelId: null,
    hotelName: "Taj Palace Dubai",
    roomType: "Deluxe Room",
    checkIn: "",
    checkOut: "",
    guests: { adults: 2, children: 0, rooms: 1 },
    pricePerNight: 25000,
    ...rawState
  };

  console.log("🏨 Booking Page Data:", bookingData);

  const [currentStep, setCurrentStep] = useState(1);
  const [contactDetails, setContactDetails] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [specialRequests, setSpecialRequests] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardDetails, setCardDetails] = useState({
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  });
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const calculateNights = () => {
    if (!bookingData.checkIn || !bookingData.checkOut) return 0;
    const start = new Date(bookingData.checkIn);
    const end = new Date(bookingData.checkOut);
    const diff = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  };

  const nights = calculateNights() || 0;
  const price = Number(bookingData.pricePerNight) || 0;
  const numRooms = Number(bookingData.guests?.rooms) || 1;

  const subtotal = Math.max(0, nights * price * numRooms);
  const serviceFee = 500;
  const tax = Math.round(subtotal * 0.12) || 0;
  const totalAmount = Math.max(subtotal + serviceFee + tax, serviceFee);

  console.log(`📊 Pricing: Nights=${nights}, Price=${price}, Rooms=${numRooms} => Total=${totalAmount}`);

  const handleContactChange = (e) => {
    setContactDetails({
      ...contactDetails,
      [e.target.name]: e.target.value,
    });
  };

  const validateStep1 = () => {
    const { firstName, lastName, email, phone, address, city, state, pincode } = contactDetails;
    if (!firstName || !lastName || !email || !phone || !address || !city || !state || !pincode) {
      alert("Please fill in all contact details.");
      return false;
    }
    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return false;
    }
    return true;
  };

  const handleNextStep = () => {
    if (currentStep === 1) {
      if (!validateStep1()) return;
    }
    // Step 2 is Special Requests which is optional, so no strict validation needed.
    // Feel free to add validation if required later.

    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    if (!termsAccepted) {
      alert("Please accept terms and conditions");
      return;
    }

    if (paymentMethod === "card") {
      const { cardNumber, cardName, expiry, cvv } = cardDetails;
      if (!cardNumber || !cardName || !expiry || !cvv) {
        alert("Please fill in all card details.");
        return;
      }
    }

    const payload = {
      bookingId: `HB${Date.now()}`,
      bookingType: "hotel",
      hotelId: bookingData.hotelId || null,
      hotelName: bookingData.hotelName,
      roomType: bookingData.roomType,
      date: bookingData.checkIn || new Date().toISOString().split('T')[0],
      checkIn: bookingData.checkIn,
      checkOut: bookingData.checkOut,
      adults: bookingData.guests.adults,
      children: bookingData.guests.children,
      seniors: 0,
      nights,
      rooms: bookingData.guests.rooms,
      contactDetails,
      specialRequests,
      paymentMethod,
      totalAmount
    };

    try {
      setIsSubmitting(true);
      const res = await axios.post("http://localhost:5000/api/bookings", payload);
      const savedBooking = res.data.booking;

      navigate("/confirm-hotel-booking", {
        state: {
          ...bookingData,
          bookingId: savedBooking.bookingId,
          contactDetails: savedBooking.contactDetails,
          specialRequests: savedBooking.specialRequests,
          paymentMethod: savedBooking.paymentMethod,
          paymentStatus: savedBooking.paymentStatus,
          totalAmount: savedBooking.totalAmount,
          nights,
        },
      });
    } catch (error) {
      console.error("Booking failed:", error);
      alert(
        error?.response?.data?.message ||
        "Booking failed. Please check your connection."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="book-hotel-page">

      {/* HEADER */}
      <div className="book-hotel-header">
        <div className="container">
          <button className="back-link" onClick={() => navigate(-1)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Back
          </button>
          <h1>Complete Your Booking</h1>
          <div className="secure-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            Secure Checkout
          </div>
        </div>
      </div>

      {/* PROGRESS STEPS */}
      <div className="progress-section">
        <div className="container">
          <div className="progress-steps">
            <div className={`progress-step ${currentStep >= 1 ? "active" : ""} ${currentStep > 1 ? "completed" : ""}`}>
              <div className="step-circle">
                {currentStep > 1 ? "✓" : "1"}
              </div>
              <span>Guest Details</span>
            </div>
            <div className="progress-line"></div>
            <div className={`progress-step ${currentStep >= 2 ? "active" : ""} ${currentStep > 2 ? "completed" : ""}`}>
              <div className="step-circle">
                {currentStep > 2 ? "✓" : "2"}
              </div>
              <span>Special Requests</span>
            </div>
            <div className="progress-line"></div>
            <div className={`progress-step ${currentStep >= 3 ? "active" : ""}`}>
              <div className="step-circle">3</div>
              <span>Payment</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="booking-layout">

          {/* LEFT: FORM */}
          <div className="booking-form">

            {/* STEP 1: GUEST DETAILS */}
            {currentStep === 1 && (
              <div className="form-card">
                <h2>👤 Guest Information</h2>
                <p className="form-desc">Please provide your contact details for the booking confirmation.</p>

                <div className="form-grid">
                  <div className="form-group">
                    <label>First Name *</label>
                    <input
                      type="text"
                      name="firstName"
                      placeholder="Enter first name"
                      value={contactDetails.firstName}
                      onChange={handleContactChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Last Name *</label>
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Enter last name"
                      value={contactDetails.lastName}
                      onChange={handleContactChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      value={contactDetails.email}
                      onChange={handleContactChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+91 9876543210"
                      value={contactDetails.phone}
                      onChange={handleContactChange}
                      required
                    />
                  </div>

                  <div className="form-group full-width">
                    <label>Street Address</label>
                    <input
                      type="text"
                      name="address"
                      placeholder="123 Main Street"
                      value={contactDetails.address}
                      onChange={handleContactChange}
                    />
                  </div>

                  <div className="form-group">
                    <label>City</label>
                    <input
                      type="text"
                      name="city"
                      placeholder="Mumbai"
                      value={contactDetails.city}
                      onChange={handleContactChange}
                    />
                  </div>

                  <div className="form-group">
                    <label>State</label>
                    <input
                      type="text"
                      name="state"
                      placeholder="Maharashtra"
                      value={contactDetails.state}
                      onChange={handleContactChange}
                    />
                  </div>

                  <div className="form-group">
                    <label>Pincode</label>
                    <input
                      type="text"
                      name="pincode"
                      placeholder="400001"
                      value={contactDetails.pincode}
                      onChange={handleContactChange}
                    />
                  </div>
                </div>

                <div className="info-box">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="16" x2="12" y2="12" />
                    <line x1="12" y1="8" x2="12.01" y2="8" />
                  </svg>
                  <span>Your booking confirmation and e-voucher will be sent to your email address.</span>
                </div>
              </div>
            )}

            {/* STEP 2: SPECIAL REQUESTS */}
            {currentStep === 2 && (
              <div className="form-card">
                <h2>📝 Special Requests</h2>
                <p className="form-desc">Let us know if you have any special preferences (optional).</p>

                <div className="form-group">
                  <label>Your Requests</label>
                  <textarea
                    rows="6"
                    placeholder="E.g., Early check-in, high floor, airport pickup, extra towels, dietary requirements..."
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                  />
                  <small className="hint">Special requests are subject to availability and may incur additional charges.</small>
                </div>

                <div className="request-suggestions">
                  <h3>Common Requests:</h3>
                  <div className="suggestion-chips">
                    {["Early Check-in", "Late Check-out", "High Floor", "Quiet Room", "Airport Pickup", "Extra Pillows"].map((req) => (
                      <button
                        key={req}
                        className="chip"
                        onClick={() => setSpecialRequests(prev => prev ? `${prev}, ${req}` : req)}
                      >
                        + {req}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: PAYMENT */}
            {currentStep === 3 && (
              <div className="form-card">
                <h2>💳 Payment Details</h2>
                <p className="form-desc">Choose your preferred payment method.</p>

                <div className="payment-methods">
                  {[
                    { id: "card", icon: "💳", name: "Credit / Debit Card" },
                    { id: "upi", icon: "📱", name: "UPI Payment" },
                    { id: "netbanking", icon: "🏦", name: "Net Banking" },
                  ].map((method) => (
                    <button
                      key={method.id}
                      className={`payment-method ${paymentMethod === method.id ? "active" : ""}`}
                      onClick={() => setPaymentMethod(method.id)}
                    >
                      <span className="method-icon">{method.icon}</span>
                      <span>{method.name}</span>
                    </button>
                  ))}
                </div>

                {paymentMethod === "card" && (
                  <div className="card-form">
                    <div className="form-group">
                      <label>Card Number</label>
                      <input
                        type="text"
                        placeholder="1234 5678 9012 3456"
                        maxLength="19"
                        value={cardDetails.cardNumber}
                        onChange={(e) => setCardDetails({ ...cardDetails, cardNumber: e.target.value })}
                      />
                    </div>

                    <div className="form-group">
                      <label>Cardholder Name</label>
                      <input
                        type="text"
                        placeholder="Name on Card"
                        value={cardDetails.cardName}
                        onChange={(e) => setCardDetails({ ...cardDetails, cardName: e.target.value })}
                      />
                    </div>

                    <div className="form-grid">
                      <div className="form-group">
                        <label>Expiry (MM/YY)</label>
                        <input
                          type="text"
                          placeholder="12/28"
                          maxLength="5"
                          value={cardDetails.expiry}
                          onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                        />
                      </div>

                      <div className="form-group">
                        <label>CVV</label>
                        <input
                          type="text"
                          placeholder="123"
                          maxLength="3"
                          value={cardDetails.cvv}
                          onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="terms-box">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={termsAccepted}
                      onChange={(e) => setTermsAccepted(e.target.checked)}
                    />
                    <span>I agree to the <a href="#">Terms & Conditions</a> and <a href="#">Cancellation Policy</a></span>
                  </label>
                </div>

                <div className="security-badges">
                  <div className="badge">🔒 256-bit SSL Encryption</div>
                  <div className="badge">✓ 100% Secure Payment</div>
                  <div className="badge">🛡️ PCI DSS Compliant</div>
                </div>
              </div>
            )}

            {/* NAVIGATION BUTTONS */}
            <div className="form-actions">
              {currentStep > 1 && (
                <button className="btn-prev" onClick={handlePrevStep}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <line x1="19" y1="12" x2="5" y2="12" />
                    <polyline points="12 19 5 12 12 5" />
                  </svg>
                  Previous
                </button>
              )}
              {currentStep < 3 ? (
                <button className="btn-next" onClick={handleNextStep}>
                  Next
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
              ) : (
                <button
                  className="btn-submit"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  style={{ opacity: isSubmitting ? 0.7 : 1, cursor: isSubmitting ? 'not-allowed' : 'pointer' }}
                >
                  {isSubmitting ? "⏳ Processing..." : `Confirm & Pay ₹${(totalAmount || 0).toLocaleString()}`}
                </button>
              )}
            </div>

          </div>

          {/* RIGHT: BOOKING SUMMARY */}
          <div className="booking-summary">
            <div className="summary-card">
              <h3>Booking Summary</h3>

              <div className="summary-hotel">
                <div className="hotel-image" style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
                  <span className="hotel-icon">🏨</span>
                </div>
                <div>
                  <strong>{bookingData.hotelName}</strong>
                  <span>{bookingData.roomType}</span>
                </div>
              </div>

              <div className="summary-details">
                <div className="detail-row">
                  <span className="detail-icon">📅</span>
                  <div>
                    <strong>Check-in</strong>
                    <span>{new Date(bookingData.checkIn).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                  </div>
                </div>
                <div className="detail-row">
                  <span className="detail-icon">📅</span>
                  <div>
                    <strong>Check-out</strong>
                    <span>{new Date(bookingData.checkOut).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                  </div>
                </div>
                <div className="detail-row">
                  <span className="detail-icon">🌙</span>
                  <div>
                    <strong>Duration</strong>
                    <span>{nights} Night{nights > 1 ? "s" : ""}</span>
                  </div>
                </div>
                <div className="detail-row">
                  <span className="detail-icon">👥</span>
                  <div>
                    <strong>Guests</strong>
                    <span>{bookingData.guests.adults} Adult{bookingData.guests.adults > 1 ? "s" : ""}{bookingData.guests.children > 0 && `, ${bookingData.guests.children} Child${bookingData.guests.children > 1 ? "ren" : ""}`}</span>
                  </div>
                </div>
                <div className="detail-row">
                  <span className="detail-icon">🛏️</span>
                  <div>
                    <strong>Rooms</strong>
                    <span>{bookingData.guests.rooms} Room{bookingData.guests.rooms > 1 ? "s" : ""}</span>
                  </div>
                </div>
              </div>

              <div className="summary-price">
                <div className="price-row">
                  <span>₹{(bookingData.pricePerNight || 0).toLocaleString()} × {nights} night{nights > 1 ? "s" : ""} × {bookingData.guests.rooms} room{bookingData.guests.rooms > 1 ? "s" : ""}</span>
                   <span>₹{(subtotal || 0).toLocaleString()}</span>
                </div>
                <div className="price-row">
                  <span>Service Fee</span>
                   <span>₹{(serviceFee || 0).toLocaleString()}</span>
                </div>
                <div className="price-row">
                  <span>Taxes (12%)</span>
                   <span>₹{(tax || 0).toLocaleString()}</span>
                </div>
                <div className="price-row total">
                  <span>Total Amount</span>
                   <span>₹{(totalAmount || 0).toLocaleString()}</span>
                </div>
              </div>

              <div className="summary-benefits">
                <div className="benefit">✓ Free Cancellation</div>
                <div className="benefit">✓ Instant Confirmation</div>
                <div className="benefit">✓ 24/7 Customer Support</div>
              </div>

              <div className="support-card">
                <h4>Need Help?</h4>
                <p>Our travel experts are available 24/7</p>
                <div className="support-phone">📞 +91 1800-123-4567</div>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
