import { useState, useEffect } from "react";
import axios from "axios";
import { G, font, Icon, Card, Badge, Btn, Input, Table } from "../shared";

const ViewTrains = () => {
  const [search, setSearch] = useState("");
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrains();
  }, []);

  const fetchTrains = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/trains");
      setTrains(res.data);
    } catch (err) {
      console.error("Error fetching trains:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this train?")) {
      try {
        await axios.delete(`http://localhost:5000/api/trains/${id}`);
        setTrains(trains.filter(t => t._id !== id));
      } catch (err) {
        alert("Error deleting train");
      }
    }
  };

  const filtered = trains.filter(t =>
    t.name?.toLowerCase().includes(search.toLowerCase()) ||
    t.number?.toLowerCase().includes(search.toLowerCase()) ||
    t.from?.toLowerCase().includes(search.toLowerCase()) ||
    t.to?.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Running': return <Badge color={G.teal} bg={G.tealSoft}>Running</Badge>;
      case 'Delayed': return <Badge color={G.amber} bg={G.amberSoft}>Delayed</Badge>;
      case 'Cancelled': return <Badge color={G.rose} bg={G.roseSoft}>Cancelled</Badge>;
      default: return <Badge color={G.indigo} bg={G.indigoSoft}>Scheduled</Badge>;
    }
  };

  const rows = filtered.map(t => [
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <span style={{ fontWeight: 700 }}>{t.name}</span>
      <span style={{ fontSize: 11, color: G.muted }}>#{t.number}</span>
    </div>,
    `${t.from} → ${t.to}`,
    t.departure,
    t.class,
    `₹${t.price.toLocaleString()}`,
    getStatusBadge(t.status),
    <div style={{ display: "flex", gap: 6 }}>
      <button style={{
        background: G.violetSoft, border: "none", borderRadius: 7, padding: "5px 11px",
        cursor: "pointer", color: G.violet, fontFamily: font, fontSize: 11, fontWeight: 600
      }}>Edit</button>
      <button
        onClick={() => handleDelete(t._id)}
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
              width: 52, height: 52, borderRadius: 16, background: G.grad4,
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              <Icon name="trains" size={24} color="#fff" />
            </div>
            <div>
              <h2 style={{ fontFamily: font, fontWeight: 800, fontSize: 22, color: G.text }}>All Trains</h2>
              <p style={{ color: G.muted, fontSize: 13, marginTop: 2 }}>{filtered.length} records found</p>
            </div>
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "flex-end" }}>
            <Input placeholder="Search trains..." icon="search" value={search}
              onChange={e => setSearch(e.target.value)} style={{ marginBottom: 0 }} />
            <Btn gradient={G.grad4}><Icon name="add" size={14} /> Add Train</Btn>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
          {[
            { label: "Total Trains", val: trains.length, color: G.indigo, bg: G.indigoSoft },
            { label: "Running", val: trains.filter(t => t.status === 'Running').length, color: G.teal, bg: G.tealSoft },
            { label: "Delayed", val: trains.filter(t => t.status === 'Delayed').length, color: G.amber, bg: G.amberSoft },
            { label: "Cancelled", val: trains.filter(t => t.status === 'Cancelled').length, color: G.rose, bg: G.roseSoft },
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
            cols={["Train", "Route", "Departure", "Classes", "Price From", "Status", "Actions"]}
            accents={[G.grad4, G.grad1, G.grad2, G.grad3]}
            rows={rows}
          />
          {loading && (
            <div style={{ textAlign: "center", padding: "40px" }}>
              <p style={{ fontFamily: font, color: G.muted }}>Loading trains...</p>
            </div>
          )}
          {!loading && filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "48px", color: G.muted }}>
              <p style={{ fontFamily: font, fontSize: 16 }}>No trains found</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default ViewTrains;
