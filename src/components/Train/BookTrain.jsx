import { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import "./BookTrain.css";

export default function BookTrain() {
  const navigate = useNavigate();
  const location = useLocation();

  const bookingData = location.state || {
    trainId: 1, trainName: "Rajdhani Express", trainNumber: "12301",
    from: "Mumbai", to: "Delhi", departure: "16:35", arrival: "08:35",
    duration: "16h 00m", travelDate: "", classType: "2A - AC 2-Tier",
    passengers: { adults: 1, children: 0, seniors: 0 }, pricePerTicket: 2850,
  };

  const [currentStep, setCurrentStep] = useState(1);
  const [processing, setProcessing] = useState(false);
  const [passengerDetails, setPassengerDetails] = useState(
    Array.from({ length: bookingData.passengers.adults + bookingData.passengers.children + bookingData.passengers.seniors }, () => ({
      name: "", age: "", gender: "", berth: "Lower"
    }))
  );
  const [contactDetails, setContactDetails] = useState({
    name: "", email: "", phone: "", address: "", city: "", state: "", pincode: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("dummy");
  const [cardDetails, setCardDetails] = useState({ cardNumber: "", cardName: "", expiry: "", cvv: "" });
  const [termsAccepted, setTermsAccepted] = useState(false);

  const totalPassengers = bookingData.passengers.adults + bookingData.passengers.children + bookingData.passengers.seniors;
  const subtotal = bookingData.pricePerTicket * totalPassengers;
  const bookingFee = Math.round(subtotal * 0.02);
  const totalAmount = subtotal + bookingFee;

  const handlePassengerChange = (index, field, value) => {
    const newPassengers = [...passengerDetails];
    newPassengers[index] = { ...newPassengers[index], [field]: value };
    setPassengerDetails(newPassengers);
  };

  const handleContactChange = (e) => {
    setContactDetails({ ...contactDetails, [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    if (currentStep === 1) {
      const incomplete = passengerDetails.some(p => !p.name || !p.age || !p.gender);
      if (incomplete) {
        alert("Please fill name, age and gender for all passengers.");
        return;
      }
    }
    if (currentStep === 2) {
      const { name, email, phone, address, city, state, pincode } = contactDetails;
      if (!name || !email || !phone || !address || !city || !state || !pincode) {
        alert("Please fill all contact details to continue.");
        return;
      }
      if (!email.includes("@")) {
        alert("Please enter a valid email address.");
        return;
      }
    }
    setCurrentStep(currentStep + 1);
  };

  const handleSubmit = async () => {
    if (!termsAccepted) { alert("Please accept terms"); return; }

    setProcessing(true);

    try {
      const host = window.location.hostname === 'localhost' ? 'localhost' : window.location.hostname;
      const bookingPayload = {
        bookingId: `TR${Date.now()}`,
        bookingType: "train",
        trainId: bookingData.trainId,
        trainName: bookingData.trainName,
        trainNumber: bookingData.trainNumber,
        classType: bookingData.classType,
        date: bookingData.travelDate || "",
        adults: Number(bookingData.passengers?.adults || 0),
        children: Number(bookingData.passengers?.children || 0),
        seniors: Number(bookingData.passengers?.seniors || 0),
        contactDetails: {
          ...contactDetails,
          firstName: contactDetails.name || contactDetails.email.split('@')[0],
          lastName: "Traveler"
        },
        travelers: passengerDetails.map(p => ({
          name: p.name,
          age: Number(p.age),
          gender: p.gender,
          berth: p.berth
        })),
        paymentMethod: paymentMethod,
        totalAmount: totalAmount,
        bookingFee: bookingFee,
        // userId: localStorage.getItem('userId') // Optional if user is logged in
      };

      console.log("📤 Sending booking payload:", bookingPayload);
      const res = await axios.post(`http://${host}:5000/api/bookings`, bookingPayload);
      console.log("✅ Booking Success:", res.data);

      setProcessing(false);
      navigate("/confirm-train-booking", {
        state: {
          ...bookingPayload,
          ...res.data.booking
        },
      });
    } catch (err) {
      console.error("❌ Booking error:", err);
      setProcessing(false);
      alert(`Booking Failed: ${err.response?.data?.message || err.message}`);
    }
  };

  return (
    <div className="book-train-page">
      {processing && (
        <div className="processing-overlay">
          <div className="processing-content">
            <div className="payment-spinner"></div>
            <h3>Processing Payment</h3>
            <p>Please do not refresh or close this window...</p>
          </div>
        </div>
      )}
      <div className="book-train-header">
        <div className="container">
          <button className="back-link" onClick={() => navigate(-1)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
            </svg>
            Back
          </button>
          <h1>Book Train Tickets</h1>
          <div className="secure-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            IRCTC Authorized
          </div>
        </div>
      </div>

      <div className="progress-section">
        <div className="container">
          <div className="progress-steps">
            {[["1", "Passengers"], ["2", "Contact"], ["3", "Payment"]].map(([num, label], i) => (
              <div key={i}>
                <div className={`progress-step ${currentStep >= i + 1 ? "active" : ""} ${currentStep > i + 1 ? "completed" : ""}`}>
                  <div className="step-circle">{currentStep > i + 1 ? "✓" : num}</div>
                  <span>{label}</span>
                </div>
                {i < 2 && <div className="progress-line"></div>}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container">
        <div className="booking-layout">
          <div className="booking-form">

            {currentStep === 1 && (
              <div className="form-card">
                <h2>👥 Passenger Details</h2>
                <p className="form-desc">Enter details for all {totalPassengers} passenger{totalPassengers > 1 ? "s" : ""}.</p>
                {passengerDetails.map((p, i) => (
                  <div key={i} className="passenger-form">
                    <h3>Passenger {i + 1} {i < bookingData.passengers.adults ? "(Adult)" : i < bookingData.passengers.adults + bookingData.passengers.children ? "(Child)" : "(Senior)"}</h3>
                    <div className="form-grid">
                      <div className="form-group"><label>Full Name *</label>
                        <input type="text" placeholder="As per ID proof" value={p.name}
                          onChange={e => handlePassengerChange(i, "name", e.target.value)} required />
                      </div>
                      <div className="form-group"><label>Age *</label>
                        <input type="number" placeholder="Age" value={p.age}
                          onChange={e => handlePassengerChange(i, "age", e.target.value)} required />
                      </div>
                      <div className="form-group"><label>Gender *</label>
                        <select value={p.gender} onChange={e => handlePassengerChange(i, "gender", e.target.value)}>
                          <option value="">Select</option><option>Male</option><option>Female</option><option>Other</option>
                        </select>
                      </div>
                      <div className="form-group"><label>Berth Preference</label>
                        <select value={p.berth} onChange={e => handlePassengerChange(i, "berth", e.target.value)}>
                          <option>Lower</option><option>Middle</option><option>Upper</option><option>Side Lower</option><option>Side Upper</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {currentStep === 2 && (
              <div className="form-card">
                <h2>📧 Contact Information</h2>
                <p className="form-desc">Your e-ticket will be sent here.</p>
                <div className="form-grid">
                  <div className="form-group"><label>Contact Name *</label>
                    <input type="text" name="name" placeholder="Contact Person Name"
                      value={contactDetails.name} onChange={handleContactChange} required />
                  </div>
                  <div className="form-group"><label>Email *</label>
                    <input type="email" name="email" placeholder="you@example.com"
                      value={contactDetails.email} onChange={handleContactChange} required />
                  </div>
                  <div className="form-group"><label>Phone *</label>
                    <input type="tel" name="phone" placeholder="+91 9876543210"
                      value={contactDetails.phone} onChange={handleContactChange} required />
                  </div>
                  <div className="form-group full-width"><label>Address</label>
                    <input type="text" name="address" placeholder="123 Street"
                      value={contactDetails.address} onChange={handleContactChange} />
                  </div>
                  <div className="form-group"><label>City</label>
                    <input type="text" name="city" placeholder="Mumbai"
                      value={contactDetails.city} onChange={handleContactChange} />
                  </div>
                  <div className="form-group"><label>State</label>
                    <input type="text" name="state" placeholder="Maharashtra"
                      value={contactDetails.state} onChange={handleContactChange} />
                  </div>
                  <div className="form-group"><label>Pincode</label>
                    <input type="text" name="pincode" placeholder="400001"
                      value={contactDetails.pincode} onChange={handleContactChange} />
                  </div>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="form-card payment-step">
                <div className="step-header">
                  <h2>💳 Secure Payment</h2>
                  <p className="form-desc">Complete your purchase safely via our 128-bit encrypted gateway.</p>
                </div>

                <div className="payment-layout">
                  <div className="payment-sidebar">
                    {[
                      { id: "dummy", icon: "🧪", name: "Dummy Pay", desc: "One-Click Test Payment" },
                      { id: "upi", icon: "📱", name: "UPI Pay", desc: "Google Pay, PhonePe, Paytm" },
                      { id: "card", icon: "💳", name: "Card", desc: "Visa, Mastercard, RuPay" },
                      { id: "netbanking", icon: "🏦", name: "Net Banking", desc: "All Indian Banks" }
                    ].map(m => (
                      <button key={m.id} className={`method-btn ${paymentMethod === m.id ? "active" : ""}`}
                        onClick={() => setPaymentMethod(m.id)}>
                        <div className="method-info">
                          <span className="m-icon">{m.icon}</span>
                          <div className="m-text"><strong>{m.name}</strong><span>{m.desc}</span></div>
                        </div>
                        <div className="method-radio"></div>
                      </button>
                    ))}
                  </div>

                  <div className="payment-details-view">
                    {paymentMethod === "dummy" && (
                      <div className="method-view dummy-view">
                        <h3>🧪 Dummy Test Gateway</h3>
                        <div className="dummy-box">
                          <p>This is a <strong>simulated payment gateway</strong> for testing purposes.</p>
                          <ul className="dummy-features">
                            <li>✓ No real card required</li>
                            <li>✓ Instant confirmation</li>
                            <li>✓ Sends test email to your inbox</li>
                          </ul>
                          <div className="dummy-alert">
                            Click <strong>"Confirm & Pay"</strong> below to complete your booking.
                          </div>
                        </div>
                      </div>
                    )}

                    {paymentMethod === "upi" && (
                      <div className="method-view upi-view">
                        <h3>📱 Pay via UPI</h3>
                        <div className="upi-input-group">
                          <label>Enter UPI ID (VPA)</label>
                          <div className="vpa-field">
                            <input type="text" placeholder="username@upi" />
                            <button className="verify-vpa">Verify</button>
                          </div>
                          <p className="info-text">A payment request will be sent to your mobile app.</p>
                        </div>
                        <div className="upi-partners">
                          <span>Google Pay</span><span>PhonePe</span><span>Paytm</span><span>Bhim</span>
                        </div>
                      </div>
                    )}

                    {paymentMethod === "card" && (
                      <div className="method-view card-view">
                        <h3>💳 Debit / Credit Card</h3>
                        <div className="card-input-stack">
                          <div className="form-group"><label>Card Number</label>
                            <input type="text" placeholder="xxxx xxxx xxxx xxxx" maxLength="19"
                              value={cardDetails.cardNumber} onChange={e => setCardDetails({ ...cardDetails, cardNumber: e.target.value })} />
                          </div>
                          <div className="form-group"><label>Cardholder Name</label>
                            <input type="text" placeholder="Full Name"
                              value={cardDetails.cardName} onChange={e => setCardDetails({ ...cardDetails, cardName: e.target.value })} />
                          </div>
                          <div className="form-grid">
                            <div className="form-group"><label>Expiry</label>
                              <input type="text" placeholder="MM/YY" maxLength="5"
                                value={cardDetails.expiry} onChange={e => setCardDetails({ ...cardDetails, expiry: e.target.value })} />
                            </div>
                            <div className="form-group"><label>CVV</label>
                              <input type="password" placeholder="***" maxLength="3"
                                value={cardDetails.cvv} onChange={e => setCardDetails({ ...cardDetails, cvv: e.target.value })} />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {paymentMethod === "netbanking" && (
                      <div className="method-view nb-view">
                        <h3>🏦 Net Banking</h3>
                        <div className="popular-banks">
                          {["SBI", "HDFC", "ICICI", "Axis", "Kotak", "BoB"].map(bank => (
                            <button key={bank} className="bank-card">
                              <div className="bank-logo-placeholder">{bank.charAt(0)}</div>
                              <span>{bank}</span>
                            </button>
                          ))}
                        </div>
                        <select className="bank-select">
                          <option>--- Select Other Bank ---</option>
                          <option>Punjab National Bank</option>
                          <option>Union Bank of India</option>
                          <option>Canara Bank</option>
                        </select>
                      </div>
                    )}

                  </div>
                </div>

                <div className="safety-badge">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                  <span>PCI DSS Complaint 256-bit Secure</span>
                </div>

                <div className="terms-box">
                  <label className="checkbox-label">
                    <input type="checkbox" checked={termsAccepted}
                      onChange={e => setTermsAccepted(e.target.checked)} />
                    <span>I agree to the <a href="#">Service Terms</a> and <a href="#">Refund Policy</a></span>
                  </label>
                </div>
              </div>
            )}

            <div className="form-actions">
              {currentStep > 1 && (
                <button className="btn-prev" onClick={() => setCurrentStep(currentStep - 1)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
                  </svg>
                  Previous
                </button>
              )}
              {currentStep < 3 ? (
                <button className="btn-next" onClick={handleNext}>Next
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
              ) : (
                <button className="btn-submit" onClick={handleSubmit}>Confirm & Pay ₹{totalAmount.toLocaleString()}</button>
              )}
            </div>
          </div>

          <div className="booking-summary">
            <div className="summary-card">
              <h3>Booking Summary</h3>
              <div className="summary-train">
                <div className="train-icon-box">🚂</div>
                <div><strong>{bookingData.trainName}</strong><span>{bookingData.trainNumber}</span></div>
              </div>
              <div className="summary-details">
                <div className="detail-row"><span className="detail-icon">🚉</span>
                  <div><strong>Route</strong><span>{bookingData.from} → {bookingData.to}</span></div>
                </div>
                <div className="detail-row"><span className="detail-icon">📅</span>
                  <div><strong>Journey Date</strong><span>{new Date(bookingData.travelDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span></div>
                </div>
                <div className="detail-row"><span className="detail-icon">⏰</span>
                  <div><strong>Departure</strong><span>{bookingData.departure}</span></div>
                </div>
                <div className="detail-row"><span className="detail-icon">🕐</span>
                  <div><strong>Arrival</strong><span>{bookingData.arrival}</span></div>
                </div>
                <div className="detail-row"><span className="detail-icon">👥</span>
                  <div><strong>Passengers</strong><span>{totalPassengers} Passenger{totalPassengers > 1 ? "s" : ""}</span></div>
                </div>
                <div className="detail-row"><span className="detail-icon">🎫</span>
                  <div><strong>Class</strong><span>{bookingData.classType}</span></div>
                </div>
              </div>
              <div className="summary-price">
                <div className="price-row">
                  <span>Ticket × {totalPassengers}</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="price-row">
                  <span>Booking Fee</span>
                  <span>₹{bookingFee.toLocaleString()}</span>
                </div>
                <div className="price-row total">
                  <span>Total</span>
                  <span>₹{totalAmount.toLocaleString()}</span>
                </div>
              </div>
              <div className="summary-benefits">
                <div className="benefit">✓ Instant e-ticket</div>
                <div className="benefit">✓ Easy cancellation</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
