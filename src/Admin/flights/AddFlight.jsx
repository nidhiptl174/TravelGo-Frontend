import { useState } from "react";
import axios from "axios";
import { G, font, Icon, Card, Btn, Input, Select } from "../shared";

const AddFlight = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    airline: "",
    flightNo: "",
    from: "",
    to: "",
    departure: "",
    arrival: "",
    seats: "",
    price: "",
    class: "Economy",
    status: "Active",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    // Basic validation
    if (!formData.airline || !formData.flightNo || !formData.from || !formData.to ||
      !formData.departure || !formData.arrival || !formData.seats || !formData.price) {
      alert("Please fill in all fields (Airline, Flight No, Route, Departure, Arrival, Seats, and Price).");
      return;
    }

    setLoading(true);
    console.log("Submitting flight data:", formData);
    try {
      const resp = await axios.post("http://127.0.0.1:5000/api/flights", formData);
      if (resp.data.success) {
        setSubmitted(true);
        setFormData({
          airline: "",
          flightNo: "",
          from: "",
          to: "",
          departure: "",
          arrival: "",
          seats: "",
          price: "",
          class: "Economy",
          status: "Active",
        });
      }
    } catch (error) {
      console.error("Error adding flight:", error);
      let msg = "Failed to add flight.";
      if (error.response) {
        msg += `\nStatus: ${error.response.status}`;
        msg += `\nMessage: ${error.response.data?.message || JSON.stringify(error.response.data)}`;
      } else {
        msg += `\nNetwork error or server not reachable. Check console.`;
      }
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      airline: "",
      flightNo: "",
      from: "",
      to: "",
      departure: "",
      arrival: "",
      seats: "",
      price: "",
      class: "Economy",
      status: "Active",
    });
  };

  return (
    <div style={{ padding: "12px 28px", maxWidth: 840 }}>
      <div className="fade-up">

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28 }}>
          <div style={{
            width: 52, height: 52, borderRadius: 16, background: G.grad3,
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <Icon name="flights" size={24} color="#fff" />
          </div>
          <div>
            <h2 style={{ fontFamily: font, fontWeight: 800, fontSize: 22, color: G.text }}>Add New Flight</h2>
            <p style={{ color: G.muted, fontSize: 13, marginTop: 2 }}>Fill in the details below to add a new flight.</p>
          </div>
        </div>

        <Card>
          {submitted ? (
            <div style={{ textAlign: "center", padding: "48px 0" }}>
              <div style={{
                width: 72, height: 72, borderRadius: "50%", background: G.tealSoft,
                display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px"
              }}>
                <Icon name="check" size={32} color={G.teal} />
              </div>
              <h3 style={{ fontFamily: font, fontWeight: 700, fontSize: 20, color: G.teal }}>Flight Added!</h3>
              <p style={{ color: G.muted, marginTop: 8, fontSize: 13 }}>The flight has been saved successfully.</p>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 20 }}>
                <Btn onClick={() => setSubmitted(false)} gradient={G.grad3}>Add Another</Btn>
                <Btn outline onClick={() => window.location.href = '/admin/view-flights'}>View All Flights</Btn>
              </div>
            </div>
          ) : (
            <>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 20px" }}>
                <Input label="Airline" name="airline" value={formData.airline} onChange={handleChange} placeholder="e.g. IndiGo" required />
                <Input label="Flight No." name="flightNo" value={formData.flightNo} onChange={handleChange} placeholder="e.g. 6E-1234" required />
                <Input label="From" name="from" value={formData.from} onChange={handleChange} placeholder="e.g. Mumbai (BOM)" required />
                <Input label="To" name="to" value={formData.to} onChange={handleChange} placeholder="e.g. Delhi (DEL)" required />
                <Input label="Departure" name="departure" value={formData.departure} onChange={handleChange} type="datetime-local" required />
                <Input label="Arrival" name="arrival" value={formData.arrival} onChange={handleChange} type="datetime-local" required />
                <Input label="Seats" name="seats" value={formData.seats} onChange={handleChange} placeholder="e.g. 180" type="number" required />
                <Input label="Price (₹)" name="price" value={formData.price} onChange={handleChange} placeholder="e.g. 4500" type="number" required />
                <Select label="Class" name="class" value={formData.class} onChange={handleChange} options={["Economy", "Business", "First Class", "All Classes"]} required />
                <Select label="Status" name="status" value={formData.status} onChange={handleChange} options={["Active", "Delayed", "Cancelled", "Scheduled"]} required />
              </div>



              <div style={{ display: "flex", gap: 12 }}>
                <Btn gradient={G.grad3} onClick={handleSave} disabled={loading}>
                  <Icon name={loading ? "dashboard" : "check"} size={15} /> {loading ? "Saving..." : "Save Flight"}
                </Btn>
                <Btn outline onClick={handleReset}>Reset</Btn>
              </div>
            </>
          )}
        </Card>
      </div>
    </div>
  );
};

export default AddFlight;
