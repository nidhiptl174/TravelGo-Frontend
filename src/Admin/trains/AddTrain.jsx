import { useState } from "react";
import axios from "axios";
import { G, font, Icon, Card, Btn, Input, Select } from "../shared";

const AddTrain = () => {
  const [formData, setFormData] = useState({
    name: "",
    number: "",
    from: "",
    to: "",
    departure: "",
    arrival: "",
    duration: "",
    price: "",
    type: "mail",
    class: "SL, 3A, 2A, 1A",
    stops: 0,
    days: "Daily",
    status: "Scheduled",
    description: "",
    coachComposition: "",
    facilitiesText: "", // Internal for processing
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();

    // Basic Validation
    if (!formData.name || !formData.number || !formData.from || !formData.to || !formData.price) {
      alert("Please fill in all required fields (Name, Number, Stations, and Price)");
      return;
    }

    setLoading(true);
    try {
      // Pick a default image based on type
      let defaultImg = "/train.jpg";
      if (formData.type === 'vande-bharat') defaultImg = "/train.jpg";
      else if (formData.type === 'premium') defaultImg = "/train3.jpg";
      else if (formData.type === 'shatabdi') defaultImg = "/train2.jpg";
      else if (formData.type === 'mail') defaultImg = "/train1.jpg";

      // Process JSON-like text inputs into arrays
      const processedData = {
        ...formData,
        img: defaultImg,
        price: Number(formData.price),
        facilities: (formData.facilitiesText || "").split('\n').filter(l => l.trim()).map((l, i) => {
          if (l.includes(':')) {
            const [name, icon] = l.split(':');
            return { name: name.trim(), icon: icon.trim(), desc: "Available on board" };
          }
          return { name: l.trim(), icon: "🔹", desc: "Available on board" };
        }),
        // Default values for removed sections
        classes: [
          { id: 1, name: "Sleeper", price: Number(formData.price), seats: 72, amenities: ["Standard berths"] },
          { id: 2, name: "3A - AC 3-Tier", price: Math.round(Number(formData.price) * 2.2), seats: 64, amenities: ["AC comfort"] }
        ],
        route: [
          { station: formData.from, arrival: "--", departure: formData.departure, platform: "1", halt: "Start" },
          { station: formData.to, arrival: formData.arrival, departure: "--", platform: "2", halt: "End" }
        ],
        policies: {
          cancellation: "Standard policy",
          tatkal: "Available",
          luggage: "40kg",
          children: "Under 5 free"
        }
      };

      console.log("✈️ Attempting to add train with data:", processedData);

      // Use window.location.hostname to prevent connection issues on different networks
      const host = window.location.hostname === 'localhost' ? 'localhost' : window.location.hostname;
      const res = await axios.post(`http://${host}:5000/api/trains`, processedData);

      console.log("✅ Server Response:", res.data);
      setSubmitted(true);
      setFormData({
        name: "", number: "", from: "", to: "", departure: "", arrival: "",
        duration: "", price: "", type: "mail", class: "SL, 3A, 2A, 1A",
        stops: 0, days: "Daily", status: "Scheduled",
        description: "", coachComposition: "", facilitiesText: ""
      });
    } catch (err) {
      console.error("❌ Error adding train:", err);
      console.log("🔍 Error Detail:", err.response?.data);

      const serverMsg = err.response?.data?.message;
      const axiosMsg = err.message;

      alert(`Error! ${serverMsg || axiosMsg || "Failed to add train. Check Console (F12) for details."}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "24px 28px", maxWidth: 840 }}>
      <div className="fade-up">

        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28 }}>
          <div style={{
            width: 52, height: 52, borderRadius: 16, background: G.grad4,
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <Icon name="trains" size={24} color="#fff" />
          </div>
          <div>
            <h2 style={{ fontFamily: font, fontWeight: 800, fontSize: 22, color: G.text }}>Add New Train</h2>
            <p style={{ color: G.muted, fontSize: 13, marginTop: 2 }}>Fill in the details below to add a train route.</p>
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
              <h3 style={{ fontFamily: font, fontWeight: 700, fontSize: 20, color: G.teal }}>Train Added!</h3>
              <p style={{ color: G.muted, marginTop: 8, fontSize: 13 }}>The train route has been saved successfully.</p>
              <Btn style={{ marginTop: 20 }} onClick={() => setSubmitted(false)} gradient={G.grad4}>Add Another</Btn>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 20px" }}>
                <Input label="Train Name" name="name" placeholder="e.g. Rajdhani Express" value={formData.name} onChange={handleChange} required />
                <Input label="Train Number" name="number" placeholder="e.g. 12951" value={formData.number} onChange={handleChange} required />
                <Input label="From Station" name="from" placeholder="e.g. Mumbai CSMT" value={formData.from} onChange={handleChange} required />
                <Input label="To Station" name="to" placeholder="e.g. New Delhi" value={formData.to} onChange={handleChange} required />
                <Input label="Departure Time" name="departure" type="time" value={formData.departure} onChange={handleChange} required />
                <Input label="Arrival Time" name="arrival" type="time" value={formData.arrival} onChange={handleChange} required />
                <Input label="Duration" name="duration" placeholder="e.g. 16h 00m" value={formData.duration} onChange={handleChange} required />
                <Input label="Stops" name="stops" type="number" placeholder="e.g. 5" value={formData.stops} onChange={handleChange} />
                <Input label="Journey Days" name="days" placeholder="e.g. Daily or Mon, Wed" value={formData.days} onChange={handleChange} />
                <Input label="Base Price (₹)" name="price" placeholder="e.g. 850" type="number" value={formData.price} onChange={handleChange} required />

                <Select label="Train Type" name="type" value={formData.type} onChange={handleChange}
                  options={["premium", "shatabdi", "duronto", "superfast", "mail", "passenger", "vande-bharat", "garib-rath", "humsafar", "tejas"]} />

                <Select label="Available Classes" name="class" value={formData.class} onChange={handleChange}
                  options={["SL, 3A, 2A, 1A", "SL, 3A, 2A", "CC, EC", "GN Only", "AC Chair"]} />

                <Select label="Status" name="status" value={formData.status} onChange={handleChange}
                  options={["Running", "Delayed", "Cancelled", "Scheduled"]} />
              </div>

              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 11, color: G.muted, fontFamily: font, fontWeight: 600, display: "block", marginBottom: 5, letterSpacing: .6, textTransform: "uppercase" }}>Description</label>
                <textarea name="description" placeholder="Short description about the train..." rows={2} value={formData.description} onChange={handleChange}
                  style={{ width: "100%", background: G.bg, border: `1.5px solid ${G.border}`, borderRadius: 10, padding: "10px 14px", fontSize: 13, outline: "none", resize: "vertical" }} />
              </div>

              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 11, color: G.muted, fontFamily: font, fontWeight: 600, display: "block", marginBottom: 5, letterSpacing: .6, textTransform: "uppercase" }}>Facilities (Format: Name:Emoji or Name)</label>
                <textarea name="facilitiesText" placeholder="e.g. Food:🍽️&#10;WiFi:📶 or just wifi, meal" rows={3} value={formData.facilitiesText} onChange={handleChange}
                  style={{ width: "100%", background: G.bg, border: `1.5px solid ${G.border}`, borderRadius: 10, padding: "10px 14px", fontSize: 13, outline: "none" }} />
              </div>

              <div style={{ display: "flex", gap: 12 }}>
                <Btn gradient={G.grad4} type="submit" disabled={loading}>
                  <Icon name="check" size={15} /> {loading ? "Saving..." : "Save Train"}
                </Btn>
                <Btn outline onClick={() => setFormData({
                  name: "", number: "", from: "", to: "", departure: "", arrival: "",
                  duration: "", price: "", type: "mail", class: "SL, 3A, 2A, 1A",
                  stops: 0, days: "Daily", status: "Scheduled",
                  description: "", coachComposition: "", facilitiesText: ""
                })}>Reset</Btn>
              </div>
            </form>
          )}
        </Card>
      </div>
    </div>
  );
};

export default AddTrain;
