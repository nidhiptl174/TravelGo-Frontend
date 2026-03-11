import { useState, useEffect } from "react";
import axios from "axios";
import { G, font, Icon, Card, Badge, Btn, Input, Table } from "../shared";

const ViewFlights = () => {
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchFlights = async () => {
    try {
      const resp = await axios.get("http://127.0.0.1:5000/api/flights");
      if (resp.data.success) {
        setFlights(resp.data.data);
      }
    } catch (error) {
      console.error("Error fetching flights:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFlights();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this flight?")) {
      try {
        const resp = await axios.delete(`http://127.0.0.1:5000/api/flights/${id}`);
        if (resp.data.success) {
          fetchFlights();
        }
      } catch (error) {
        console.error("Error deleting flight:", error);
        alert("Failed to delete flight.");
      }
    }
  };

  const filtered = flights.filter(f =>
    f.airline.toLowerCase().includes(search.toLowerCase()) ||
    f.flightNo.toLowerCase().includes(search.toLowerCase()) ||
    f.from.toLowerCase().includes(search.toLowerCase()) ||
    f.to.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusBadge = (status) => {
    switch (status) {
      case "Active": return <Badge color={G.teal} bg={G.tealSoft}>Active</Badge>;
      case "Delayed": return <Badge color={G.amber} bg={G.amberSoft}>Delayed</Badge>;
      case "Cancelled": return <Badge color={G.rose} bg={G.roseSoft}>Cancelled</Badge>;
      default: return <Badge color={G.sky} bg={G.skySoft}>{status}</Badge>;
    }
  };

  const stats = {
    total: flights.length,
    active: flights.filter(f => f.status === "Active").length,
    delayed: flights.filter(f => f.status === "Delayed").length,
    cancelled: flights.filter(f => f.status === "Cancelled").length,
  };

  return (
    <div style={{ padding: "24px 28px" }}>
      <div className="fade-up">

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{
              width: 52, height: 52, borderRadius: 16, background: G.grad3,
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              <Icon name="flights" size={24} color="#fff" />
            </div>
            <div>
              <h2 style={{ fontFamily: font, fontWeight: 800, fontSize: 22, color: G.text }}>All Flights</h2>
              <p style={{ color: G.muted, fontSize: 13, marginTop: 2 }}>{filtered.length} records found</p>
            </div>
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "flex-end" }}>
            <Input placeholder="Search flights..." icon="search" value={search}
              onChange={e => setSearch(e.target.value)} style={{ marginBottom: 0 }} />
            <Btn gradient={G.grad3} onClick={() => window.location.href = '/admin/add-flight'}>
              <Icon name="add" size={14} /> Add Flight
            </Btn>
          </div>
        </div>

        {/* Summary Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
          {[
            { label: "Total Flights", val: stats.total, color: G.teal, bg: G.tealSoft },
            { label: "Active", val: stats.active, color: G.violet, bg: G.violetSoft },
            { label: "Delayed", val: stats.delayed, color: G.amber, bg: G.amberSoft },
            { label: "Cancelled", val: stats.cancelled, color: G.rose, bg: G.roseSoft },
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
          {loading ? (
            <div style={{ textAlign: "center", padding: "48px", color: G.muted }}>
              <p style={{ fontFamily: font, fontSize: 16 }}>Loading flights...</p>
            </div>
          ) : (
            <>
              <Table
                cols={["Flight", "Route", "Departure", "Seats", "Price", "Status", "Actions"]}
                accents={[G.grad3, G.grad1, G.grad2, G.grad4, G.grad6, G.grad3]}
                rows={filtered.map(f => [
                  `${f.flightNo} ${f.airline}`,
                  `${f.from} → ${f.to}`,
                  new Date(f.departure).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' }),
                  f.seats,
                  `₹${Number(f.price).toLocaleString()}`,
                  getStatusBadge(f.status),
                  (
                    <div style={{ display: "flex", gap: 6 }}>
                      <button style={{
                        background: G.violetSoft, border: "none", borderRadius: 7, padding: "5px 11px",
                        cursor: "pointer", color: G.violet, fontFamily: font, fontSize: 11, fontWeight: 600
                      }}>Edit</button>
                      <button
                        onClick={() => handleDelete(f._id)}
                        style={{
                          background: G.roseSoft, border: "none", borderRadius: 7, padding: "5px 11px",
                          cursor: "pointer", color: G.rose, fontFamily: font, fontSize: 11, fontWeight: 600
                        }}>Delete</button>
                    </div>
                  )
                ])}
              />
              {filtered.length === 0 && (
                <div style={{ textAlign: "center", padding: "48px", color: G.muted }}>
                  <p style={{ fontFamily: font, fontSize: 16 }}>No flights found</p>
                </div>
              )}
            </>
          )}
        </Card>
      </div>
    </div>
  );
};

export default ViewFlights;
