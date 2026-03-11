import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./BookFlight.css";
export default function BookFlight() {
    const navigate = useNavigate();
    const location = useLocation();
    const bookingData = location.state || { flightId: 1, airline: "Air India", flightNo: "AI-101", from: "Delhi", to: "Mumbai", departure: "06:00", arrival: "08:30", duration: "2h 30m", aircraft: "Boeing 787", travelDate: "", classType: "Economy", passengers: { adults: 1, children: 0, infants: 0 }, pricePerTicket: 6500 };
    const [currentStep, setCurrentStep] = useState(1);
    const [passengerDetails, setPassengerDetails] = useState(Array(bookingData.passengers.adults + bookingData.passengers.children + bookingData.passengers.infants).fill({ firstName: "", lastName: "", age: "", gender: "", nationality: "" }));
    const [contactDetails, setContactDetails] = useState({ email: "", phone: "", address: "", city: "", state: "", pincode: "" });
    const [paymentMethod, setPaymentMethod] = useState("card"); const [cardDetails, setCardDetails] = useState({ cardNumber: "", cardName: "", expiry: "", cvv: "" });
    const [termsAccepted, setTermsAccepted] = useState(false);
    const totalPassengers = bookingData.passengers.adults + bookingData.passengers.children + bookingData.passengers.infants;
    const subtotal = bookingData.pricePerTicket * (bookingData.passengers.adults + bookingData.passengers.children);
    const taxes = Math.round(subtotal * 0.1); const totalAmount = subtotal + taxes;
    const handlePassengerChange = (index, field, value) => {
        const newPassengers = [...passengerDetails];
        newPassengers[index] = { ...newPassengers[index], [field]: value };
        setPassengerDetails(newPassengers);
    };

    const handleContactChange = e => setContactDetails({ ...contactDetails, [e.target.name]: e.target.value });

    const validateStep = (step) => {
        if (step === 1) {
            return passengerDetails.every(p => p.firstName && p.lastName && p.age && p.gender && p.nationality);
        }
        if (step === 2) {
            return contactDetails.email && contactDetails.phone;
        }
        return true;
    };

    const handleNext = () => {
        if (validateStep(currentStep)) {
            setCurrentStep(currentStep + 1);
        } else {
            alert("Please fill in all required fields marked with *");
        }
    };

    const handleSubmit = async () => {
        if (!termsAccepted) {
            alert("Please accept terms & conditions");
            return;
        }

        try {
            const bookingPayload = {
                bookingId: `FL${Date.now()}`,
                bookingType: "flight",
                packageName: bookingData.airline, // Hack: using packageName field for airline in general booking schema
                flightNo: bookingData.flightNo,
                from: bookingData.from,
                to: bookingData.to,
                date: bookingData.travelDate,
                classType: bookingData.classType,
                adults: bookingData.passengers.adults,
                children: bookingData.passengers.children,
                seniors: bookingData.passengers.infants, // Using seniors field for infants in booking schema
                contactDetails: contactDetails,
                travelers: passengerDetails.map(p => ({
                    name: `${p.firstName} ${p.lastName}`,
                    age: p.age,
                    gender: p.gender
                })),
                paymentMethod: paymentMethod,
                totalAmount: totalAmount,
                userId: null // Guest booking for now
            };

            const response = await fetch("http://127.0.0.1:5000/api/bookings", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(bookingPayload)
            });

            const result = await response.json();

            if (response.ok) {
                navigate("/confirm-flight-booking", {
                    state: {
                        bookingId: bookingPayload.bookingId,
                        ...bookingData,
                        passengerDetails,
                        contactDetails,
                        paymentMethod,
                        totalAmount,
                        taxes
                    }
                });
            } else {
                alert("Booking failed: " + result.message);
            }
        } catch (error) {
            console.error("Booking Error:", error);
            alert("An error occurred during booking. Please try again.");
        }
    };
    return (<div className="book-flight-page"><div className="book-flight-header"><div className="container">
        <button className="back-link" onClick={() => navigate(-1)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>Back</button>
        <h1>Book Your Flight</h1><div className="secure-badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>Secure Booking</div></div></div>
        <div className="progress-section"><div className="container"><div className="progress-steps">
            {[["1", "Passengers"], ["2", "Contact"], ["3", "Payment"]].map(([num, label], i) => (
                <div key={i}>{i > 0 && <div className="progress-line"></div>}<div className={`progress-step ${currentStep >= i + 1 ? "active" : ""} ${currentStep > i + 1 ? "completed" : ""}`}>
                    <div className="step-circle">{currentStep > i + 1 ? "✓" : num}</div><span>{label}</span></div></div>))}</div></div></div>
        <div className="container"><div className="booking-layout"><div className="booking-form">
            {currentStep === 1 && (<div className="form-card"><h2>✈️ Passenger Details</h2><p className="form-desc">Enter details for all {totalPassengers} passenger{totalPassengers > 1 ? "s" : ""}.</p>
                {passengerDetails.map((p, i) => (<div key={i} className="passenger-form"><h3>Passenger {i + 1} {i < bookingData.passengers.adults ? "(Adult)" : i < bookingData.passengers.adults + bookingData.passengers.children ? "(Child)" : "(Infant)"}</h3>
                    <div className="form-grid">{[["First Name", "firstName", "text"], ["Last Name", "lastName", "text"], ["Age", "age", "number"], ["Gender", "gender", "select"], ["Nationality", "nationality", "text"]].map(([label, field, type]) => (
                        <div key={field} className="form-group"><label>{label} *</label>
                            {type === "select" ? <select value={p[field]} onChange={e => handlePassengerChange(i, field, e.target.value)}><option value="">Select</option><option>Male</option><option>Female</option><option>Other</option></select> :
                                <input type={type} placeholder={label} value={p[field]} onChange={e => handlePassengerChange(i, field, e.target.value)} required />}</div>))}</div></div>))}</div>)}
            {currentStep === 2 && (<div className="form-card"><h2>📧 Contact Information</h2><p className="form-desc">Your e-ticket will be sent here.</p>
                <div className="form-grid">{[["Email", "email", "email"], ["Phone", "phone", "tel"], ["Address", "address", "text"], ["City", "city", "text"], ["State", "state", "text"], ["Pincode", "pincode", "text"]].map(([label, name, type]) => (
                    <div key={name} className={`form-group ${name === "address" ? "full-width" : ""}`}><label>{label} {["email", "phone"].includes(name) ? "*" : ""}</label>
                        <input type={type} name={name} placeholder={label} value={contactDetails[name]} onChange={handleContactChange} required={["email", "phone"].includes(name)} /></div>))}</div></div>)}
            {currentStep === 3 && (<div className="form-card"><h2>💳 Payment Method</h2><p className="form-desc">Choose your preferred payment option.</p>
                <div className="payment-methods">{[["card", "💳", "Credit/Debit Card"], ["upi", "📱", "UPI"], ["netbanking", "🏦", "Net Banking"]].map(([id, icon, name]) => (
                    <button key={id} className={`payment-method ${paymentMethod === id ? "active" : ""}`} onClick={() => setPaymentMethod(id)}><span className="method-icon">{icon}</span><span>{name}</span></button>))}</div>
                {paymentMethod === "card" && (<div className="card-form">
                    {[["Card Number", "cardNumber", "text", "1234 5678 9012 3456"], ["Cardholder Name", "cardName", "text", "Name on Card"]].map(([label, field, type, placeholder]) => (
                        <div key={field} className="form-group"><label>{label}</label><input type={type} placeholder={placeholder} value={cardDetails[field]} onChange={e => setCardDetails({ ...cardDetails, [field]: e.target.value })} /></div>))}
                    <div className="form-grid">{[["Expiry (MM/YY)", "expiry", "MM/YY", "5"], ["CVV", "cvv", "123", "3"]].map(([label, field, placeholder, maxLength]) => (
                        <div key={field} className="form-group"><label>{label}</label><input type="text" placeholder={placeholder} maxLength={maxLength} value={cardDetails[field]} onChange={e => setCardDetails({ ...cardDetails, [field]: e.target.value })} /></div>))}</div></div>)}
                <div className="terms-box"><label className="checkbox-label"><input type="checkbox" checked={termsAccepted} onChange={e => setTermsAccepted(e.target.checked)} />
                    <span>I agree to <a href="#">Terms & Conditions</a> and <a href="#">Cancellation Policy</a></span></label></div></div>)}
            <div className="form-actions">{currentStep > 1 && (<button className="btn-prev" onClick={() => setCurrentStep(currentStep - 1)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>Previous</button>)}
                {currentStep < 3 ? <button className="btn-next" onClick={handleNext}>Next<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg></button> :
                    <button className="btn-submit" onClick={handleSubmit}>Confirm & Pay ₹{totalAmount.toLocaleString()}</button>}</div></div>
            <div className="booking-summary"><div className="summary-card"><h3>Flight Summary</h3>
                <div className="summary-flight"><div className="flight-icon-box">✈️</div><div><strong>{bookingData.airline}</strong><span>{bookingData.flightNo} • {bookingData.aircraft}</span></div></div>
                <div className="summary-details">{[["🛫", "Route", `${bookingData.from} → ${bookingData.to}`], ["📅", "Date", new Date(bookingData.travelDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })],
                ["⏰", "Departure", bookingData.departure], ["🕐", "Arrival", bookingData.arrival], ["👥", "Passengers", `${totalPassengers} Passenger${totalPassengers > 1 ? "s" : ""}`], ["🎫", "Class", bookingData.classType]].map(([icon, label, val], i) => (
                    <div key={i} className="detail-row"><span className="detail-icon">{icon}</span><div><strong>{label}</strong><span>{val}</span></div></div>))}</div>
                <div className="summary-price">{[["Base Fare", subtotal.toLocaleString()], ["Taxes & Fees", taxes.toLocaleString()]].map(([label, val], i) => (
                    <div key={i} className="price-row"><span>{label}</span><span>₹{val}</span></div>))}
                    <div className="price-row total"><span>Total</span><span>₹{totalAmount.toLocaleString()}</span></div></div>
                <div className="summary-benefits">{["✓ Instant confirmation", "✓ Easy cancellation", "✓ 24/7 support"].map((b, i) => <div key={i} className="benefit">{b}</div>)}</div></div></div></div></div></div>);
};