import { useState, useEffect } from "react";
import axios from "axios";
import { G, font, bodyFont, titleFont, Icon, Card, Badge, Btn, Table } from "./shared";

// Stat Card component
const StatCard = ({ label, value, sub, gradient, softBg, icon, delay = 0 }) => {
  const [hov, setHov] = useState(false);
  return (
    <div className="fade-up"
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: G.card, border: `1px solid ${G.border}`, borderRadius: 24, padding: 24,
        position: "relative", overflow: "hidden",
        transform: hov ? "translateY(-6px)" : "none",
        boxShadow: hov ? "0 20px 40px rgba(0,0,0,.08)" : "0 4px 16px rgba(0,0,0,.03)",
        transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)", animationDelay: `${delay}s`,
      }}>
      <div style={{
        position: "absolute", top: -20, right: -20, width: 90, height: 90,
        borderRadius: "50%", background: softBg, opacity: 0.8, filter: 'blur(20px)'
      }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ zIndex: 1 }}>
          <p style={{
            fontSize: 12, color: G.muted, fontFamily: font, fontWeight: 600,
            letterSpacing: 1, textTransform: "uppercase"
          }}>{label}</p>
          <h2 style={{
            fontSize: 34, fontFamily: font, fontWeight: 700, marginTop: 8,
            background: gradient, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            letterSpacing: "0px"
          }}>
            {value}
          </h2>
          {sub && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
              <div style={{ width: 4, height: 4, borderRadius: '50%', background: G.teal }} />
              <p style={{ fontSize: 12, color: G.slate, fontWeight: 600 }}>{sub}</p>
            </div>
          )}
        </div>
        <div style={{
          width: 52, height: 52, borderRadius: 16, background: gradient,
          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, zIndex: 1,
          boxShadow: `0 8px 20px ${softBg}`
        }}>
          <Icon name={icon} size={24} color="#fff" />
        </div>
      </div>
    </div>
  );
};

// Destination Card component
const DestCard = ({ name, category, img, price, rating, delay = 0 }) => {
  const [hov, setHov] = useState(false);
  return (
    <div className="fade-up"
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        borderRadius: 20, overflow: "hidden", position: "relative", cursor: "pointer", height: 180,
        boxShadow: hov ? "0 20px 40px rgba(0,0,0,.15)" : "0 4px 16px rgba(0,0,0,.06)",
        transform: hov ? "translateY(-6px) scale(1.02)" : "none",
        transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)", animationDelay: `${delay}s`,
      }}>
      <img src={img} alt={name} style={{
        width: "100%", height: "100%", objectFit: "cover", display: "block",
        transform: hov ? "scale(1.1)" : "scale(1)", transition: "transform 0.6s ease",
      }} />
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0,
        background: "linear-gradient(to top, rgba(15, 23, 42, 0.95) 0%, rgba(15, 23, 42, 0) 100%)",
        padding: "24px 18px 14px",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <p style={{ color: "#fff", fontFamily: font, fontWeight: 700, fontSize: 16, letterSpacing: '0px' }}>{name}</p>
            <p style={{ color: "rgba(255,255,255,.7)", fontSize: 11, marginTop: 3, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{category}</p>
          </div>
          <div style={{ textAlign: "right" }}>
            <p style={{ color: "#fff", fontSize: 16, fontWeight: 700 }}>₹{price}</p>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", top: 12, right: 12 }}>
        <Badge bg="rgba(255,255,255,0.9)" color={G.violet} style={{ fontSize: 10 }}>Premium</Badge>
      </div>
    </div>
  );
};


const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/dashboard/summary");
        setData(res.data);
      } catch (err) {
        console.error("Dashboard Fetch Error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', padding: 120 }}><h2 style={{ fontFamily: font, color: G.muted, fontWeight: 800 }}>Loading Experience...</h2></div>;

  const summary = data?.stats || {};
  const bookingByType = summary.bookingsByType || {};

  const stats = [
    { label: "Total Packages", value: (summary.totalPackages || 0).toString(), sub: `↑ ${(summary.totalPackages > 5 ? '12%' : '0%')} performance`, gradient: G.grad1, softBg: G.violetSoft, icon: "packages", delay: 0 },
    { label: "Hotels Listed", value: (summary.totalHotels || 0).toString(), sub: `New nodes registered`, gradient: G.grad2, softBg: G.roseSoft, icon: "hotels", delay: .08 },
    { label: "Active Customers", value: (summary.totalUsers || 0).toString(), sub: `Real-time reach`, gradient: G.grad3, softBg: G.tealSoft, icon: "users", delay: .16 },
    { label: "Total Revenue", value: `₹${(summary.totalRevenue || 0).toLocaleString()}`, sub: "Lifetime growth", gradient: G.grad4, softBg: G.indigoSoft, icon: "trains", delay: .24 },
    { label: "Guest Inquiries", value: (summary.totalMessages || 0).toString(), sub: `${summary.newMessages || 0} unanswered`, gradient: G.grad6, softBg: G.skySoft, icon: "messages", delay: .32 },
  ];

  return (
    <div style={{ padding: "8px 0" }}>

      {/* Dynamic Welcome Banner */}
      <div className="fade-up" style={{
        background: G.grad1, borderRadius: 32, padding: "40px 48px",
        marginBottom: 32, display: "flex", justifyContent: "space-between",
        alignItems: "center", overflow: "hidden", position: "relative",
        boxShadow: "0 25px 50px -12px rgba(99, 102, 241, 0.25)"
      }}>
        <div style={{ position: "absolute", right: -40, top: -40, width: 240, height: 240, borderRadius: "50%", background: "rgba(255,255,255,.08)" }} />
        <div style={{ position: "absolute", left: '25%', bottom: -80, width: 180, height: 180, borderRadius: "50%", background: "rgba(255,255,255,.04)" }} />

        <div style={{ zIndex: 2 }}>
          <Badge bg="rgba(255,255,255,0.2)" color="#fff" style={{ marginBottom: 20 }}>Operational Overview</Badge>
          <h1 style={{ color: "#fff", fontFamily: titleFont, fontWeight: 400, fontSize: 52, marginTop: 4, letterSpacing: 0 }}>
            Welcome back, Chief Admin 👑
          </h1>
          <p style={{ color: "rgba(255,255,255,.9)", fontSize: 16, marginTop: 16, maxWidth: 500, lineHeight: 1.8, fontWeight: 400, fontFamily: bodyFont }}>
            You've successfully managed <span style={{ fontWeight: 700 }}>{summary.totalBookings}</span> platform interactions this month. Your current efficiency rating is optimal.
          </p>
          <div style={{ display: "flex", gap: 24, marginTop: 40 }}>
            <div className="glass" style={{ borderRadius: 20, padding: "20px 32px" }}>
              <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 11, fontFamily: font, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1 }}>Daily Income</p>
              <p style={{ color: "#fff", fontFamily: font, fontWeight: 700, fontSize: 28, marginTop: 4 }}>₹{(summary.todayRevenue || 0).toLocaleString()}</p>
            </div>
            <div className="glass" style={{ borderRadius: 20, padding: "20px 32px" }}>
              <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 11, fontFamily: font, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1 }}>New Arrivals</p>
              <p style={{ color: "#fff", fontFamily: font, fontWeight: 700, fontSize: 28, marginTop: 4 }}>{summary.newBookingsCount || 0}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Grid Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 32, marginBottom: 48 }}>
        {stats.map((s, i) => <StatCard key={i} {...s} />)}
      </div>


      <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 40, marginBottom: 48 }}>
        {/* Recent Activity Table */}
        <Card noPadding>
          <div style={{ padding: "24px 32px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${G.divider}` }}>
            <div>
              <h3 style={{ fontFamily: titleFont, fontWeight: 400, fontSize: 32, color: G.text, letterSpacing: '0' }}>Recent Platform Activity</h3>
              <p style={{ fontSize: 13, color: G.muted, fontWeight: 500, marginTop: 2 }}>Monitor incoming bookings in real-time</p>
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              <Badge color={G.violet} bg={G.violetSoft}>{summary.totalBookings} Total Transactions</Badge>
              <Btn small outline>Full Log</Btn>
            </div>
          </div>
          <Table
            cols={["Service Name", "Booking ID", "Amount", "Status"]}
            accents={[G.grad1, G.grad2, G.grad3, G.grad4]}
            rows={(data?.recentBookings || []).map(b => [
              b.packageName || b.trainName || b.bookingType?.toUpperCase() || "Booking",
              <span style={{ color: G.slate, fontSize: 14, fontWeight: 400, fontFamily: bodyFont }}>{b.bookingId}</span>,
              <span style={{ fontWeight: 700, color: G.text }}>₹{b.totalAmount.toLocaleString()}</span>,
              <Badge
                color={b.paymentStatus === 'paid' ? G.teal : G.rose}
                bg={b.paymentStatus === 'paid' ? G.tealSoft : G.roseSoft}
                style={{ borderRadius: 8, padding: '4px 8px' }}
              >
                {b.paymentStatus === 'paid' ? 'Completed' : 'Awaiting'}
              </Badge>
            ])}
          />
        </Card>

        {/* Sidebar Mini Section */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
          {/* Booking Distribution */}
          <Card>
            <h3 style={{ fontFamily: titleFont, fontWeight: 400, fontSize: 32, color: G.text, marginBottom: 12, letterSpacing: '0' }}>📊 Vertical Insights</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { label: "Packages", count: bookingByType.package || 0, icon: "🌍", color: G.grad1 },
                { label: "Hotels", count: bookingByType.hotel || 0, icon: "🏨", color: G.grad2 },
                { label: "Trains", count: bookingByType.train || 0, icon: "🚂", color: G.grad4 },
                { label: "Flights", count: bookingByType.flight || 0, icon: "✈️", color: G.grad3 },
              ].map((item, idx) => (
                <div key={idx} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 32, height: 32, borderRadius: 10, background: G.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>{item.icon}</div>
                    <span style={{ fontSize: 14, fontWeight: 700, color: G.body }}>{item.label}</span>
                  </div>
                  <Badge color="#fff" bg={item.color} style={{ fontSize: 12, minWidth: 32, textAlign: 'center', borderRadius: 8 }}>
                    {item.count}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ fontFamily: titleFont, fontWeight: 400, fontSize: 32, color: G.text, letterSpacing: '0' }}>Hot Offers</h3>
              <Btn small style={{ padding: 0, color: G.violet, background: "transparent", boxShadow: "none" }}>Edit</Btn>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {(data?.topDestinations || []).slice(0, 3).map((d, i) => (
                <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                  <img src={d.images?.[0] ? `http://localhost:5000${d.images[0]}` : "https://via.placeholder.com/60"}
                    style={{ width: 56, height: 56, borderRadius: 14, objectFit: 'cover', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }} />
                  <div>
                    <p style={{ fontSize: 15, fontWeight: 700, margin: 0, color: G.text }}>{d.name}</p>
                    <p style={{ fontSize: 12, color: G.violet, margin: 0, fontWeight: 600 }}>₹{d.price.toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ fontFamily: titleFont, fontWeight: 400, fontSize: 32, color: G.text, letterSpacing: '0' }}>Real-time Queries</h3>
              <Badge color={G.sky} bg={G.skySoft}>{summary.newMessages} New</Badge>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {(data?.recentInquiries || []).slice(0, 3).map((m, i) => (
                <div key={i} style={{ paddingBottom: i < 2 ? 12 : 0, borderBottom: i < 2 ? `1px solid ${G.divider}` : 'none' }}>
                  <p style={{ fontSize: 14, fontWeight: 700, margin: 0, color: G.text }}>{m.name}</p>
                  <p style={{ fontSize: 13, color: G.body, margin: '4px 0 0', fontWeight: 400, fontFamily: bodyFont }}>{m.subject}</p>
                </div>
              ))}
              {(!data?.recentInquiries || data.recentInquiries.length === 0) && (
                <p style={{ fontSize: 13, color: G.muted, textAlign: 'center', padding: '20px 0' }}>No active inquires found.</p>
              )}
            </div>
          </Card>

          <Card gradient={G.grad2} style={{ color: '#fff' }}>
            <div style={{ textAlign: 'center', padding: '10px' }}>
              <div style={{ width: 44, height: 44, background: 'rgba(255,255,255,0.2)', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                <Icon name="trending" size={24} color="#fff" />
              </div>
              <h4 style={{ color: '#fff', fontFamily: titleFont, fontSize: 32, fontWeight: 400, marginBottom: 4, letterSpacing: '0' }}>Market Analysis</h4>
              <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: 14, lineHeight: 1.6, fontWeight: 400, fontFamily: bodyFont }}>Unlock advanced forecasting tools to maximize seasonal demand.</p>
              <Btn style={{ background: '#fff', color: "#f43f5e", marginTop: 20, width: '100%', border: 'none' }}>Launch Insights</Btn>
            </div>
          </Card>
        </div>
      </div>

      {/* Top Destinations Dynamic */}
      <div className="fade-up" style={{ marginTop: 64 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <div>
            <h3 style={{ fontFamily: titleFont, fontWeight: 400, fontSize: 36, color: G.text, letterSpacing: '0' }}>✨ Handpicked Portfolio</h3>
            <p style={{ fontSize: 13, color: G.muted, fontWeight: 600, marginTop: 2 }}>Our top performing travel products this season</p>
          </div>
          <Btn small outline>Manage All</Btn>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 24 }}>
          {(data?.topDestinations || []).map((d, i) => (
            <DestCard
              key={i}
              name={d.name}
              category={d.category}
              img={d.images?.[0] ? `http://localhost:5000${d.images[0]}` : "https://via.placeholder.com/400"}
              price={d.price.toLocaleString()}
              rating="4.8"
              delay={i * 0.05}
            />
          ))}
        </div>
      </div>

    </div>
  );
};

export default AdminDashboard;
