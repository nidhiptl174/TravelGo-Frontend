import { useState, useEffect } from "react";
import axios from "axios";
import { G, font, Icon, Card, Badge, Btn, Input, Table } from "../shared";

const ViewHotels = () => {
  const [search, setSearch] = useState("");
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/hotels");
        setHotels(res.data);
      } catch (err) {
        console.error("Error fetching hotels:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchHotels();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this hotel?")) {
      try {
        await axios.delete(`http://localhost:5000/api/hotels/${id}`);
        setHotels(hotels.filter(h => h._id !== id));
      } catch (err) {
        alert("Error deleting hotel");
      }
    }
  };

  const filtered = hotels.filter(h =>
    h.name?.toLowerCase().includes(search.toLowerCase()) ||
    h.location?.toLowerCase().includes(search.toLowerCase())
  );

  const getRatingStars = (rating) => {
    let stars = "";
    for (let i = 0; i < (rating || 5); i++) stars += "★";
    return <Badge color={G.amber} bg={G.amberSoft}>{stars}</Badge>;
  };

  const rows = filtered.map(h => [
    <span style={{ fontWeight: 700 }}>{h.name}</span>,
    h.location,
    getRatingStars(h.rating),
    `₹${(h.price || 0).toLocaleString()}`,
    <Badge color={G.teal} bg={G.tealSoft}>Active</Badge>,
    <div style={{ display: "flex", gap: 6 }}>
      <button style={{
        background: G.violetSoft, border: "none", borderRadius: 7, padding: "5px 11px",
        cursor: "pointer", color: G.violet, fontFamily: font, fontSize: 11, fontWeight: 600
      }}>Edit</button>
      <button
        onClick={() => handleDelete(h._id)}
        style={{
          background: G.roseSoft, border: "none", borderRadius: 7, padding: "5px 11px",
          cursor: "pointer", color: G.rose, fontFamily: font, fontSize: 11, fontWeight: 600
        }}>Delete</button>
    </div>
  ]);

  return (
    <div style={{ padding: "24px 28px" }}>
      <div className="fade-up">

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{
              width: 52, height: 52, borderRadius: 16, background: G.grad2,
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              <Icon name="hotels" size={24} color="#fff" />
            </div>
            <div>
              <h2 style={{ fontFamily: font, fontWeight: 800, fontSize: 22, color: G.text }}>All Hotels</h2>
              <p style={{ color: G.muted, fontSize: 13, marginTop: 2 }}>{filtered.length} records found</p>
            </div>
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "flex-end" }}>
            <Input placeholder="Search hotels..." icon="search" value={search}
              onChange={e => setSearch(e.target.value)} style={{ marginBottom: 0 }} />
            <Btn gradient={G.grad2}><Icon name="add" size={14} /> Add Hotel</Btn>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
          {[
            { label: "Total Hotels", val: hotels.length, color: G.rose, bg: G.roseSoft },
            { label: "Top Rated", val: hotels.filter(h => h.rating >= 4.5).length, color: G.amber, bg: G.amberSoft },
            { label: "Active", val: hotels.length, color: G.teal, bg: G.tealSoft },
            { label: "Premium", val: hotels.filter(h => h.price > 15000).length, color: G.violet, bg: G.violetSoft },
          ].map((s, i) => (
            <Card key={i} style={{ padding: 18 }}>
              <p style={{
                fontSize: 11, color: G.muted, fontFamily: font, fontWeight: 600,
                letterSpacing: .7, textTransform: "uppercase"
              }}>{s.label}</p>
              <p style={{ fontSize: 26, fontFamily: font, fontWeight: 800, color: s.color, marginTop: 4 }}>{s.val}</p>
            </Card>
          ))}
        </div>

        <Card>
          <Table
            cols={["Hotel Name", "Location", "Rating", "Price/Night", "Status", "Actions"]}
            accents={[G.grad2, G.grad3, G.grad1, G.grad4]}
            rows={rows}
          />
          {loading && (
            <div style={{ textAlign: "center", padding: "40px" }}>
              <p style={{ fontFamily: font, color: G.muted }}>Loading hotels...</p>
            </div>
          )}
          {!loading && filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "48px", color: G.muted }}>
              <p style={{ fontFamily: font, fontSize: 16 }}>No hotels found</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default ViewHotels;
