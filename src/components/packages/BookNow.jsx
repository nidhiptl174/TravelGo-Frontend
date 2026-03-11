import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import "./BookNow.css";

function BookNow() {
  const navigate = useNavigate();
  const location = useLocation();

  const bookingData = location.state || {
    packageId: 1,
    packageName: "Abu-Dhabi",
    adults: 2,
    children: 0,
    date: "",
    totalPrice: 110000
  };

  const [currentStep, setCurrentStep] = useState(1);
  const [contactDetails, setContactDetails] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: ""
  });

  const [travelers, setTravelers] = useState(
    Array.from({ length: bookingData.adults + bookingData.children }, () => ({
      firstName: "",
      lastName: "",
      age: "",
      gender: ""
    }))
  );

  const [paymentMethod, setPaymentMethod] = useState("card");
  const [cardDetails, setCardDetails] = useState({
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: ""
  });

  const [specialRequests, setSpecialRequests] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const adultPrice = 55000;
  const childPrice = adultPrice * 0.7;
  const subtotal = (bookingData.adults * adultPrice) + (bookingData.children * childPrice);
  const tax = subtotal * 0.05;
  const serviceFee = 500;
  const totalAmount = subtotal + tax + serviceFee;

  const handleContactChange = (e) => {
    setContactDetails({
      ...contactDetails,
      [e.target.name]: e.target.value
    });
  };

  const handleTravelerChange = (index, field, value) => {
    const newTravelers = [...travelers];
    newTravelers[index] = {
      ...newTravelers[index],
      [field]: value
    };
    setTravelers(newTravelers);
  };

  // Validation function for Step 1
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

  // Validation function for Step 2
  const validateStep2 = () => {
    for (let i = 0; i < travelers.length; i++) {
      const { firstName, lastName, age, gender } = travelers[i];
      if (!firstName || !lastName || !age || !gender) {
        alert(`Please complete information for Traveler ${i + 1}.`);
        return false;
      }
    }
    return true;
  };

  const handleNextStep = () => {
    if (currentStep === 1) {
      if (!validateStep1()) return;
    } else if (currentStep === 2) {
      if (!validateStep2()) return;
    }

    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmitBooking = async (e) => {
    e.preventDefault();

    if (!termsAccepted) {
      alert("Please accept the terms and conditions");
      return;
    }

    if (paymentMethod === 'card') {
      const { cardNumber, cardName, expiry, cvv } = cardDetails;
      if (!cardNumber || !cardName || !expiry || !cvv) {
        alert("Please fill in all card details.");
        return;
      }
    }

    const generatedBookingId = `BK${Date.now()}`;

    const payload = {
      bookingId: generatedBookingId,
      packageId: bookingData.packageId || null,
      packageName: bookingData.packageName,
      date: bookingData.date || new Date().toISOString().split('T')[0],
      adults: bookingData.adults,
      children: bookingData.children,
      contactDetails,
      travelers,
      specialRequests,
      paymentMethod,
      totalAmount,
    };

    try {
      setIsSubmitting(true);
      const res = await axios.post("http://localhost:5000/api/bookings", payload);
      const savedBooking = res.data.booking;

      navigate("/booking-confirmation", {
        state: {
          bookingId: savedBooking.bookingId,
          packageName: savedBooking.packageName,
          date: savedBooking.date,
          adults: savedBooking.adults,
          children: savedBooking.children,
          contactDetails: savedBooking.contactDetails,
          paymentMethod: savedBooking.paymentMethod,
          paymentStatus: savedBooking.paymentStatus,
          totalAmount: savedBooking.totalAmount,
        },
      });
    } catch (error) {
      console.error("Booking failed:", error);
      alert(
        error?.response?.data?.message ||
        "Booking failed. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="booknow-page">

      <div className="booknow-header">
        <div className="container">
          <button className="back-link" onClick={() => navigate(-1)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <line x1="19" y1="12" x2="5" y2="12"></line>
              <polyline points="12 19 5 12 12 5"></polyline>
            </svg>
            Back
          </button>
          <h1>Complete Your Booking</h1>
          <div className="secure-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
            Secure Checkout
          </div>
        </div>
      </div>

      <div className="progress-section">
        <div className="container">
          <div className="steps-indicator">
            <div className={`step ${currentStep >= 1 ? 'active' : ''} ${currentStep > 1 ? 'completed' : ''}`}>
              <div className="step-circle">
                {currentStep > 1 ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                ) : '1'}
              </div>
              <span className="step-label">Contact Details</span>
            </div>
            <div className="step-line"></div>
            <div className={`step ${currentStep >= 2 ? 'active' : ''} ${currentStep > 2 ? 'completed' : ''}`}>
              <div className="step-circle">
                {currentStep > 2 ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                ) : '2'}
              </div>
              <span className="step-label">Traveler Info</span>
            </div>
            <div className="step-line"></div>
            <div className={`step ${currentStep >= 3 ? 'active' : ''}`}>
              <div className="step-circle">3</div>
              <span className="step-label">Payment</span>
            </div>
          </div>
        </div>
      </div>

      <div className="booknow-content">
        <div className="container">
          <div className="booking-grid">

            <div className="booking-form-section">

              {currentStep === 1 && (
                <div className="form-step">
                  <div className="step-header">
                    <h2>👤 Contact Details</h2>
                    <p>We'll send booking confirmation to these details</p>
                  </div>

                  <form className="booking-form">
                    <div className="form-row">
                      <div className="form-group">
                        <label>First Name *</label>
                        <input
                          type="text"
                          name="firstName"
                          value={contactDetails.firstName}
                          onChange={handleContactChange}
                          required
                          placeholder="Enter first name"
                        />
                      </div>
                      <div className="form-group">
                        <label>Last Name *</label>
                        <input
                          type="text"
                          name="lastName"
                          value={contactDetails.lastName}
                          onChange={handleContactChange}
                          required
                          placeholder="Enter last name"
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          value={contactDetails.email}
                          onChange={handleContactChange}
                          required
                          placeholder="your@email.com"
                        />
                      </div>
                      <div className="form-group">
                        <label>Phone Number *</label>
                        <input
                          type="tel"
                          name="phone"
                          value={contactDetails.phone}
                          onChange={handleContactChange}
                          required
                          placeholder="+91 98765 43210"
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Address *</label>
                      <input
                        type="text"
                        name="address"
                        value={contactDetails.address}
                        onChange={handleContactChange}
                        required
                        placeholder="Street address"
                      />
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>City *</label>
                        <input
                          type="text"
                          name="city"
                          value={contactDetails.city}
                          onChange={handleContactChange}
                          required
                          placeholder="City"
                        />
                      </div>
                      <div className="form-group">
                        <label>State *</label>
                        <input
                          type="text"
                          name="state"
                          value={contactDetails.state}
                          onChange={handleContactChange}
                          required
                          placeholder="State"
                        />
                      </div>
                      <div className="form-group">
                        <label>Pincode *</label>
                        <input
                          type="text"
                          name="pincode"
                          value={contactDetails.pincode}
                          onChange={handleContactChange}
                          required
                          placeholder="123456"
                        />
                      </div>
                    </div>
                  </form>

                  <div className="info-box">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <circle cx="12" cy="12" r="10"></circle>
                      <line x1="12" y1="16" x2="12" y2="12"></line>
                      <line x1="12" y1="8" x2="12.01" y2="8"></line>
                    </svg>
                    <p>Your contact details will be used for booking confirmation and communication during your trip.</p>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="form-step">
                  <div className="step-header">
                    <h2>✈️ Traveler Information</h2>
                    <p>Enter details for all travelers</p>
                  </div>

                  <div className="travelers-form">
                    {travelers.map((traveler, index) => (
                      <div key={index} className="traveler-card">
                        <h3>
                          {index < bookingData.adults ? '👤 Adult' : '👶 Child'} {index + 1}
                        </h3>

                        <div className="form-row">
                          <div className="form-group">
                            <label>First Name *</label>
                            <input
                              type="text"
                              value={traveler.firstName}
                              onChange={(e) => handleTravelerChange(index, 'firstName', e.target.value)}
                              required
                              placeholder="First name"
                            />
                          </div>
                          <div className="form-group">
                            <label>Last Name *</label>
                            <input
                              type="text"
                              value={traveler.lastName}
                              onChange={(e) => handleTravelerChange(index, 'lastName', e.target.value)}
                              required
                              placeholder="Last name"
                            />
                          </div>
                        </div>

                        <div className="form-row">
                          <div className="form-group">
                            <label>Age *</label>
                            <input
                              type="number"
                              value={traveler.age}
                              onChange={(e) => handleTravelerChange(index, 'age', e.target.value)}
                              required
                              placeholder="Age"
                              min="0"
                              max="120"
                            />
                          </div>
                          <div className="form-group">
                            <label>Gender *</label>
                            <select
                              value={traveler.gender}
                              onChange={(e) => handleTravelerChange(index, 'gender', e.target.value)}
                              required
                            >
                              <option value="">Select gender</option>
                              <option value="male">Male</option>
                              <option value="female">Female</option>
                              <option value="other">Other</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="form-group">
                    <label>Special Requests (Optional)</label>
                    <textarea
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      placeholder="Any dietary requirements, accessibility needs, or special requests..."
                      rows="4"
                    />
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="form-step">
                  <div className="step-header">
                    <h2>💳 Payment Method</h2>
                    <p>All transactions are secure and encrypted</p>
                  </div>

                  <div className="payment-methods">
                    <div
                      className={`payment-option ${paymentMethod === 'card' ? 'active' : ''}`}
                      onClick={() => setPaymentMethod('card')}
                    >
                      <input type="radio" name="payment" checked={paymentMethod === 'card'} readOnly />
                      <div className="payment-info">
                        <div className="payment-icon">💳</div>
                        <div>
                          <h4>Credit/Debit Card</h4>
                          <p>Visa, Mastercard, Amex, Rupay</p>
                        </div>
                      </div>
                    </div>

                    <div
                      className={`payment-option ${paymentMethod === 'upi' ? 'active' : ''}`}
                      onClick={() => setPaymentMethod('upi')}
                    >
                      <input type="radio" name="payment" checked={paymentMethod === 'upi'} readOnly />
                      <div className="payment-info">
                        <div className="payment-icon">📱</div>
                        <div>
                          <h4>UPI Payment</h4>
                          <p>Google Pay, PhonePe, Paytm</p>
                        </div>
                      </div>
                    </div>

                    <div
                      className={`payment-option ${paymentMethod === 'netbanking' ? 'active' : ''}`}
                      onClick={() => setPaymentMethod('netbanking')}
                    >
                      <input type="radio" name="payment" checked={paymentMethod === 'netbanking'} readOnly />
                      <div className="payment-info">
                        <div className="payment-icon">🏦</div>
                        <div>
                          <h4>Net Banking</h4>
                          <p>All major banks</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="card-form">
                      <div className="form-group">
                        <label>Card Number *</label>
                        <input
                          type="text"
                          value={cardDetails.cardNumber}
                          onChange={(e) => setCardDetails({ ...cardDetails, cardNumber: e.target.value })}
                          placeholder="1234 5678 9012 3456"
                          maxLength="19"
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label>Cardholder Name *</label>
                        <input
                          type="text"
                          value={cardDetails.cardName}
                          onChange={(e) => setCardDetails({ ...cardDetails, cardName: e.target.value })}
                          placeholder="Name on card"
                          required
                        />
                      </div>

                      <div className="form-row">
                        <div className="form-group">
                          <label>Expiry Date *</label>
                          <input
                            type="text"
                            value={cardDetails.expiry}
                            onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                            placeholder="MM/YY"
                            maxLength="5"
                            required
                          />
                        </div>
                        <div className="form-group">
                          <label>CVV *</label>
                          <input
                            type="text"
                            value={cardDetails.cvv}
                            onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                            placeholder="123"
                            maxLength="4"
                            required
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="terms-checkbox">
                    <input
                      type="checkbox"
                      id="terms"
                      checked={termsAccepted}
                      onChange={(e) => setTermsAccepted(e.target.checked)}
                    />
                    <label htmlFor="terms">
                      I accept the <a href="/terms">Terms & Conditions</a> and <a href="/privacy">Privacy Policy</a>
                    </label>
                  </div>

                  <div className="security-badges">
                    <div className="badge">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                      </svg>
                      256-bit SSL Encryption
                    </div>
                    <div className="badge">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                      </svg>
                      100% Secure Payment
                    </div>
                    <div className="badge">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      PCI DSS Compliant
                    </div>
                  </div>
                </div>
              )}

              <div className="step-navigation">
                {currentStep > 1 && (
                  <button type="button" className="btn-prev" onClick={handlePrevStep}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <line x1="19" y1="12" x2="5" y2="12"></line>
                      <polyline points="12 19 5 12 12 5"></polyline>
                    </svg>
                    Previous
                  </button>
                )}

                {currentStep < 3 ? (
                  <button type="button" className="btn-next" onClick={handleNextStep}>
                    Next
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn-confirm"
                    onClick={handleSubmitBooking}
                    disabled={isSubmitting}
                    style={{ opacity: isSubmitting ? 0.7 : 1, cursor: isSubmitting ? 'not-allowed' : 'pointer' }}
                  >
                    {isSubmitting ? (
                      <>⏳ Processing...</>
                    ) : (
                      <>
                        Confirm &amp; Pay ₹{totalAmount.toLocaleString()}
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>

            <div className="order-summary-section">
              <div className="summary-card sticky">
                <h3>📋 Booking Summary</h3>

                <div className="package-summary">
                  <div className="package-image">
                    <img src="../public/Bali/bali6.webp" alt="Package" />
                  </div>
                  <div className="package-info">
                    <h4>{bookingData.packageName}</h4>
                    <div className="package-details">
                      <div className="detail">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                          <line x1="16" y1="2" x2="16" y2="6"></line>
                          <line x1="8" y1="2" x2="8" y2="6"></line>
                          <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        {bookingData.date || 'Date not selected'}
                      </div>
                      <div className="detail">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                          <circle cx="9" cy="7" r="4"></circle>
                          <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                        </svg>
                        {bookingData.adults} Adult{bookingData.adults > 1 ? 's' : ''}
                        {bookingData.children > 0 && `, ${bookingData.children} Child${bookingData.children > 1 ? 'ren' : ''}`}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="price-breakdown">
                  <div className="breakdown-item">
                    <span>Adults × {bookingData.adults}</span>
                    <span>₹{(adultPrice * bookingData.adults).toLocaleString()}</span>
                  </div>
                  {bookingData.children > 0 && (
                    <div className="breakdown-item">
                      <span>Children × {bookingData.children}</span>
                      <span>₹{(childPrice * bookingData.children).toLocaleString()}</span>
                    </div>
                  )}
                  <div className="breakdown-item">
                    <span>Service Fee</span>
                    <span>₹{serviceFee}</span>
                  </div>
                  <div className="breakdown-item">
                    <span>Tax (5%)</span>
                    <span>₹{tax.toLocaleString()}</span>
                  </div>
                  <div className="breakdown-divider"></div>
                  <div className="breakdown-item total">
                    <strong>Total Amount</strong>
                    <strong>₹{totalAmount.toLocaleString()}</strong>
                  </div>
                </div>

                <div className="benefits-list">
                  <h4>✨ What's Included</h4>
                  <ul>
                    <li>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      Free Cancellation
                    </li>
                    <li>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      Instant Confirmation
                    </li>
                    <li>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      24/7 Support
                    </li>
                    <li>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      Travel Insurance
                    </li>
                  </ul>
                </div>

                <div className="support-card">
                  <h4>Need Help?</h4>
                  <p>Our team is available 24/7</p>
                  <a href="tel:+911234567890" className="support-link">
                    📞 +91 123 456 7890
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}

export default BookNow;
