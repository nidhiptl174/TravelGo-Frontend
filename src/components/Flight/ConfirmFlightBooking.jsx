import { useEffect, useState } from "react"; import { useLocation, useNavigate } from "react-router-dom"; import "./ConfirmFlightBooking.css";
export default function ConfirmFlightBooking() {
    const navigate = useNavigate(); const location = useLocation(); const [showSuccess, setShowSuccess] = useState(false); const [emailSent, setEmailSent] = useState(false);
    const bookingData = location.state || { bookingId: "FL1234567890", airline: "Air India", flightNo: "AI-101", from: "Delhi", to: "Mumbai", departure: "06:00", arrival: "08:30", duration: "2h 30m", aircraft: "Boeing 787", travelDate: "2026-03-15", classType: "Economy", passengers: { adults: 1, children: 0, infants: 0 }, passengerDetails: [{ firstName: "John", lastName: "Doe", age: "30", gender: "Male", nationality: "Indian" }], contactDetails: { email: "john@example.com", phone: "+91 9876543210", address: "123 Street", city: "Mumbai", state: "Maharashtra", pincode: "400001" }, paymentMethod: "card", totalAmount: 7150, taxes: 650 };
    useEffect(() => { setTimeout(() => setShowSuccess(true), 200); setTimeout(() => setEmailSent(true), 2000); }, []);
    const totalPassengers = bookingData.passengers.adults + bookingData.passengers.children + bookingData.passengers.infants;
    return (<div className="confirm-flight-page"><div className="confirm-header"><div className="container">
        <button className="back-home" onClick={() => navigate("/")}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>Home</button>
        <div className="header-logo"><span className="logo-icon">✈️</span><span className="logo-text">TravelGo Flights</span></div>
        <button className="print-btn" onClick={() => window.print()}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="6 9 6 2 18 2 18 9" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="6" y="14" width="12" height="8" /></svg>Print</button></div></div>
        <div className="container"><div className={`success-section ${showSuccess ? "show" : ""}`}><div className="success-icon-wrap">
            <svg className="success-checkmark" viewBox="0 0 52 52"><circle className="checkmark-circle" cx="26" cy="26" r="25" fill="none" /><path className="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" /></svg></div>
            <h1 className="success-title">Flight Booked Successfully! ✈️</h1>
            <p className="success-subtitle">Your e-ticket sent to <strong>{bookingData.contactDetails.email}</strong></p>
            {emailSent && <div className="email-sent-badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>E-ticket sent ✓</div>}</div>
            <div className="details-grid"><div className="details-main">
                <div className="info-card"><div className="card-header"><h2>✈️ Flight Booking</h2><span className="booking-id">PNR: {bookingData.bookingId}</span></div>
                    <div className="flight-showcase"><svg viewBox="0 0 100 60" className="flight-mini-svg">
                        <ellipse cx="50" cy="50" rx="30" ry="5" fill="#e0f2fe" opacity="0.4" />
                        <path d="M50,20 L55,25 L75,28 L55,31 L50,40 L45,31 L25,28 L45,25 Z" fill="#0ea5e9" />
                        <circle cx="50" cy="28" r="4" fill="#fff" opacity="0.3" /></svg>
                        <div><h3>{bookingData.airline}</h3><p>{bookingData.flightNo} • {bookingData.aircraft} • {bookingData.classType}</p></div></div>
                    <div className="journey-timeline"><div className="journey-point"><strong>{bookingData.from}</strong><span>{bookingData.departure}</span></div>
                        <div className="journey-line"><span>{bookingData.duration}</span></div>
                        <div className="journey-point"><strong>{bookingData.to}</strong><span>{bookingData.arrival}</span></div></div>
                    <div className="info-grid">{[["Travel Date", new Date(bookingData.travelDate).toLocaleDateString("en-IN", { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })],
                    ["Total Passengers", `${totalPassengers} Passenger${totalPassengers > 1 ? "s" : ""}`], ["Booking Status", ""]].map(([label, val], i) => (
                        <div key={i} className="info-item"><span className="info-label">{label}</span>{val ? <span className="info-value">{val}</span> : <span className="status-badge confirmed">✓ Confirmed</span>}</div>))}</div></div>
                <div className="info-card"><div className="card-header"><h2>👥 Passenger Details</h2></div><div className="passengers-list">
                    {bookingData.passengerDetails.map((p, i) => (<div key={i} className="passenger-item">
                        <div className="passenger-header"><strong>Passenger {i + 1}</strong><span className="seat-badge">Seat: TBA</span></div>
                        <div className="passenger-meta"><span>👤 {p.firstName} {p.lastName}</span><span>🎂 {p.age}yrs</span><span>⚧ {p.gender}</span><span>🌍 {p.nationality}</span></div></div>))}</div></div>
                <div className="info-card"><div className="card-header"><h2>📧 Contact Info</h2></div><div className="info-grid">
                    {[["Email", bookingData.contactDetails.email], ["Phone", bookingData.contactDetails.phone], ["Address", `${bookingData.contactDetails.address}, ${bookingData.contactDetails.city}, ${bookingData.contactDetails.state} - ${bookingData.contactDetails.pincode}`]].map(([label, val], i) => (
                        <div key={i} className={`info-item ${i === 2 ? "full-width" : ""}`}><span className="info-label">{label}</span><span className="info-value">{val}</span></div>))}</div></div>
                <div className="info-card"><div className="card-header"><h2>💰 Payment Summary</h2></div><div className="payment-breakdown">
                    {[["Base Fare", bookingData.totalAmount - bookingData.taxes], ["Taxes & Fees", bookingData.taxes]].map(([label, amt], i) => (
                        <div key={i} className="payment-row"><span>{label}</span><span>₹{amt.toLocaleString()}</span></div>))}
                    <div className="payment-row total"><span>Total Paid</span><span>₹{bookingData.totalAmount.toLocaleString()}</span></div>
                    <div className="payment-status"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>Payment via {bookingData.paymentMethod.toUpperCase()}</div></div></div></div>
                <div className="details-sidebar">
                    <div className="action-card"><h3>📥 Download E-Ticket</h3><p>Download boarding pass for journey.</p>
                        <button className="download-btn" onClick={() => alert("E-Ticket: " + bookingData.bookingId)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>Download E-Ticket</button></div>
                    <div className="action-card checklist"><h3>✅ Travel Checklist</h3><ul>
                        {["Valid passport/ID", "E-ticket printout", "Reach 2hrs early", "Web check-in 24hrs before"].map((item, i) => (
                            <li key={i}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="20 6 9 17 4 12" /></svg>{item}</li>))}</ul></div>
                    <div className="action-card support"><h3>💬 Need Help?</h3><p>24/7 customer support.</p><div className="support-phone">📞 1800-FLIGHT-24</div></div></div></div>
            <div className="next-steps"><h2>✈️ Important Travel Information</h2><div className="steps-grid">
                {[["1", "Web Check-in", "Complete online check-in 24-48 hours before departure to select seats and save time."],
                ["2", "Airport Arrival", "Reach airport 2-3 hours before (domestic: 2hrs, international: 3hrs) for smooth boarding."],
                ["3", "Security Check", "Keep ID and boarding pass ready. Follow liquid restrictions (100ml max)."],
                ["4", "Boarding Gate", "Board 30 mins before departure. Listen for announcements and gate changes."]].map(([num, title, desc]) => (
                    <div key={num} className="step-card"><div className="step-number">{num}</div><h3>{title}</h3><p>{desc}</p></div>))}</div></div>
            <div className="explore-more"><h2>Continue Your Journey</h2><div className="explore-actions">
                {[["flights", "✈️", "Book More Flights"], ["hotels", "🏨", "Find Hotels"], ["packages", "📦", "Packages"]].map(([path, icon, label]) => (
                    <button key={path} className="explore-btn" onClick={() => navigate("/" + path)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg>{label}</button>))}</div></div></div>
        <div className="confirm-footer"><div className="container"><p>© 2026 TravelGo. All rights reserved.</p>
            <div className="footer-links">{["Terms", "Privacy", "Cancellation", "Contact"].map(l => <span key={l}>{l}</span>)}</div></div></div></div>);
}
