import { useState } from "react";
import axios from "axios";
import { G, font, Icon, Card, Btn, Input, Select } from "../shared";

const AddOffers = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    promoCode: "",
    discountType: "percentage",
    discountValue: "",
    minBookingAmount: "",
    startDate: "",
    expiryDate: "",
    maxUsageCount: "",
    category: "All Packages",
    description: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (e) => {
    setFormData({ ...formData, category: e.target.value });
  };

  const handleSubmit = async () => {
    if (!formData.title || !formData.promoCode || !formData.discountValue || !formData.startDate || !formData.expiryDate) {
      alert("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/offers", formData);
      setSubmitted(true);
      setFormData({
        title: "", promoCode: "", discountType: "percentage", discountValue: "",
        minBookingAmount: "", startDate: "", expiryDate: "", maxUsageCount: "",
        category: "All Packages", description: ""
      });
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Error creating offer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "24px 28px", maxWidth: 840 }}>
      <div className="fade-up">

        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28 }}>
          <div style={{
            width: 52, height: 52, borderRadius: 16, background: G.grad5,
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <Icon name="offers" size={24} color="#fff" />
          </div>
          <div>
            <h2 style={{ fontFamily: font, fontWeight: 800, fontSize: 22, color: G.text }}>Create New Offer</h2>
            <p style={{ color: G.muted, fontSize: 13, marginTop: 2 }}>Set up a new discount code or promotional campaign.</p>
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
              <h3 style={{ fontFamily: font, fontWeight: 700, fontSize: 20, color: G.teal }}>Offer Created!</h3>
              <p style={{ color: G.muted, marginTop: 8, fontSize: 13 }}>The promotional offer has been saved.</p>
              <Btn style={{ marginTop: 20 }} onClick={() => setSubmitted(false)} gradient={G.grad5}>Add Another</Btn>
            </div>
          ) : (
            <>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 20px" }}>
                <Input label="Offer Title *" name="title" value={formData.title} onChange={handleChange} placeholder="e.g. Summer Special Discount" required />
                <Input label="Promo Code *" name="promoCode" value={formData.promoCode} onChange={handleChange} placeholder="e.g. SUMMER25" required />
                <Input label="Discount Value *" name="discountValue" value={formData.discountValue} onChange={handleChange} placeholder="e.g. 25" type="number" required />
                <Input label="Min Booking (₹)" name="minBookingAmount" value={formData.minBookingAmount} onChange={handleChange} placeholder="e.g. 40000" type="number" />
                <Input label="Start Date *" name="startDate" value={formData.startDate} onChange={handleChange} type="date" required />
                <Input label="Expiry Date *" name="expiryDate" value={formData.expiryDate} onChange={handleChange} type="date" required />
                <Input label="Max Usage Count" name="maxUsageCount" value={formData.maxUsageCount} onChange={handleChange} placeholder="e.g. 500" type="number" />
                <Select label="Category" name="category" value={formData.category} onChange={handleSelectChange} options={["All Packages", "Hotels", "Flights", "Trains", "Adventure", "Honeymoon"]} />
              </div>

              <div style={{ marginBottom: 22 }}>
                <label style={{
                  fontSize: 11, color: G.muted, fontFamily: font, fontWeight: 600,
                  display: "block", marginBottom: 5, letterSpacing: .6, textTransform: "uppercase"
                }}>
                  Offer Description
                </label>
                <textarea placeholder="Describe the offer terms and conditions..." rows={3}
                  name="description" value={formData.description} onChange={handleChange}
                  style={{
                    width: "100%", background: G.bg, border: `1.5px solid ${G.border}`,
                    borderRadius: 10, padding: "10px 14px", fontFamily: "Inter, sans-serif",
                    fontSize: 14, outline: "none", resize: "vertical"
                  }}
                  onFocus={e => e.target.style.borderColor = G.violet}
                  onBlur={e => e.target.style.borderColor = G.border}
                />
              </div>

              {/* Preview Code Card */}
              <div style={{
                background: G.bg, border: `1.5px dashed ${G.light}`, borderRadius: 14,
                padding: 18, marginBottom: 22, display: "flex", alignItems: "center", gap: 14
              }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12, background: G.amberSoft,
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 20
                }}>
                  🏷️
                </div>
                <div>
                  <p style={{ fontSize: 11, color: G.muted, fontFamily: font, fontWeight: 600, letterSpacing: .7 }}>
                    PROMO CODE PREVIEW
                  </p>
                  <p style={{ fontFamily: font, fontWeight: 800, fontSize: 18, color: G.violet, letterSpacing: 2, marginTop: 2 }}>
                    {formData.promoCode.toUpperCase() || "SUMMER25"}
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", gap: 12 }}>
                <Btn gradient={G.grad5} onClick={handleSubmit} disabled={loading}>
                  <Icon name="check" size={15} /> {loading ? "Creating..." : "Create Offer"}
                </Btn>
                <Btn outline onClick={() => setFormData({ title: "", promoCode: "", discountType: "percentage", discountValue: "", minBookingAmount: "", startDate: "", expiryDate: "", maxUsageCount: "", category: "All Packages", description: "" })}>Reset</Btn>
              </div>
            </>
          )}
        </Card>
      </div>
    </div>
  );
};

export default AddOffers;
