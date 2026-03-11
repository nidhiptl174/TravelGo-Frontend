import { useState, useEffect } from "react";
import axios from "axios";
import { G, font, Icon, Card, Badge, Btn } from "../shared";

const OfferCard = ({ offer, delay = 0, onDelete }) => {
  const [copied, setCopied] = useState(false);

  const discount = offer.discountType === "percentage" ? `${offer.discountValue}%` : `₹${offer.discountValue}`;
  const gradient = offer.isActive ? G.grad5 : G.slate;
  const softBg = offer.isActive ? G.amberSoft : G.light;
  return (
    <div className="fade-up" style={{ animationDelay: `${delay}s` }}>
      <Card>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 4,
          background: gradient, borderRadius: "20px 20px 0 0"
        }} />
        <div style={{ display: "flex", gap: 16, alignItems: "flex-start", marginTop: 6 }}>
          <div style={{
            width: 52, height: 52, borderRadius: 14, background: softBg,
            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 24
          }}>
            🏷️
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
              <p style={{ fontFamily: font, fontWeight: 700, fontSize: 14, color: G.text }}>{offer.title}</p>
              <span style={{
                background: gradient, borderRadius: 8, padding: "3px 10px",
                color: "#fff", fontSize: 13, fontWeight: 800, fontFamily: font, flexShrink: 0
              }}>
                {discount} OFF
              </span>
            </div>
            <p style={{ fontSize: 12, color: G.body, marginTop: 5, lineHeight: 1.55 }}>{offer.description || offer.category}</p>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 12, flexWrap: "wrap" }}>
              <div onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 1800); }}
                style={{
                  display: "flex", alignItems: "center", gap: 7, cursor: "pointer",
                  background: G.bg, border: `1.5px dashed ${G.light}`, borderRadius: 8, padding: "5px 12px"
                }}>
                <span style={{ fontFamily: font, fontWeight: 700, fontSize: 12, letterSpacing: 1, color: G.violet }}>
                  🏷 {offer.promoCode}
                </span>
              </div>
              <span style={{ fontSize: 11, color: G.muted }}>Expires {new Date(offer.expiryDate).toLocaleDateString()}</span>
              {copied && <span style={{ fontSize: 11, color: G.teal, fontWeight: 600 }}>✓ Copied!</span>}
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 14, alignItems: "center" }}>
          <Btn small outline onClick={onDelete} style={{ color: G.rose, borderColor: G.rose }}><Icon name="trash" size={12} /> Delete</Btn>
          <Badge color={offer.isActive ? G.teal : G.muted} bg={offer.isActive ? G.tealSoft : G.light}>{offer.isActive ? "Active" : "Inactive"}</Badge>
        </div>
      </Card>
    </div>
  );
};

const ViewOffers = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOffers();
  }, []);

  const fetchOffers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/offers");
      setOffers(res.data);
    } catch (error) {
      console.error("Error fetching offers:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this offer?")) {
      try {
        await axios.delete(`http://localhost:5000/api/offers/${id}`);
        setOffers(offers.filter(o => o._id !== id));
      } catch (error) {
        console.error("Error deleting offer:", error);
        alert("Failed to delete offer.");
      }
    }
  };

  return (
    <div style={{ padding: "24px 28px" }}>
      <div className="fade-up" style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
          <h2 style={{ fontFamily: font, fontWeight: 800, fontSize: 22, color: G.text }}>Offers & Promotions</h2>
          <Btn gradient={G.grad1}><Icon name="add" size={15} /> New Offer</Btn>
        </div>
        <p style={{ color: G.muted, fontSize: 13 }}>Manage all active discount codes and promotional campaigns.</p>
      </div>

      {/* Summary Stats */}
      <div className="fade-up" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 24 }}>
        {[
          { label: "Active Offers", val: offers.filter(o => o.isActive).length, color: G.violet, bg: G.violetSoft },
          { label: "Total Redeemed", val: offers.reduce((acc, o) => acc + (o.currentUsageCount || 0), 0), color: G.teal, bg: G.tealSoft },
          { label: "Total Offers", val: offers.length, color: G.rose, bg: G.roseSoft },
        ].map((s, i) => (
          <Card key={i} style={{ padding: 18, display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{
              width: 48, height: 48, borderRadius: 14, background: s.bg,
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22
            }}>🎁</div>
            <div>
              <p style={{
                fontSize: 11, color: G.muted, fontFamily: font, fontWeight: 600,
                letterSpacing: .7, textTransform: "uppercase"
              }}>{s.label}</p>
              <p style={{ fontSize: 24, fontFamily: font, fontWeight: 800, color: s.color }}>{s.val}</p>
            </div>
          </Card>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(340px,1fr))", gap: 18 }}>
        {loading ? (
          <div style={{ padding: 40, textAlign: 'center', gridColumn: "1 / -1" }}>Loading offers...</div>
        ) : (
          offers.map((o, i) => <OfferCard key={o._id} offer={o} delay={i * .07} onDelete={() => handleDelete(o._id)} />)
        )}
      </div>
    </div>
  );
};

export default ViewOffers;
