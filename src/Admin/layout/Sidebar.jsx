import { useState } from "react";
import { G, font, bodyFont, titleFont, Icon } from "../shared";

const Sidebar = ({ active, setActive, onLogout }) => {
  const [expanded, setExpanded] = useState("dashboard");

  const navItems = [
    { key: "dashboard", icon: "dashboard", label: "Dashboard" },
    { key: "packages", icon: "packages", label: "Packages", children: ["add-package", "view-packages"] },
    { key: "hotels", icon: "hotels", label: "Hotels", children: ["add-hotel", "view-hotels"] },
    { key: "flights", icon: "flights", label: "Flights", children: ["add-flight", "view-flights"] },
    { key: "trains", icon: "trains", label: "Trains", children: ["add-train", "view-trains"] },
    { key: "users", icon: "users", label: "Users" },
    { key: "payments", icon: "wallet", label: "Payments" },
    { key: "reviews", icon: "reviews", label: "Reviews" },
    { key: "messages", icon: "messages", label: "Messages" },
    { key: "offers", icon: "offers", label: "Offers", children: ["add-offers", "view-offers"] },
  ];

  const subLabels = {
    "add-package": "Add Package",
    "view-packages": "View Packages",
    "add-hotel": "Add Hotel",
    "view-hotels": "View Hotels",
    "add-flight": "Add Flight",
    "view-flights": "View Flights",
    "add-train": "Add Train",
    "view-trains": "View Trains",
    "add-offers": "Add Offer",
    "view-offers": "View Offers",
  };

  return (
    <aside style={{
      width: 280,
      minHeight: "100vh",
      background: "#fff",
      borderRight: `1.2px solid ${G.divider}`,
      transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
      display: "flex",
      flexDirection: "column",
      flexShrink: 0,
      zIndex: 110,
    }}>

      {/* ── Logo Section ── */}
      <div style={{
        padding: "40px 32px 32px",
        display: "flex", alignItems: "center", gap: 16,
        justifyContent: "flex-start",
      }}>
        <div style={{
          width: 52, height: 52, borderRadius: 18, background: G.grad3, // Sky blue gradient
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0, boxShadow: `0 12px 24px ${G.sky}25`,
          transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        }}>
          <Icon name="plane" size={26} color="#fff" />
        </div>
        <div style={{ overflow: "hidden" }} className="slide-in">
          <h2 style={{
            fontFamily: font, fontWeight: 700, fontSize: 26,
            letterSpacing: "0px", color: G.text, margin: 0
          }}>
            Travel<span style={{ color: G.sky }}>Go</span>
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
            <div style={{ width: 4, height: 4, borderRadius: '50%', background: G.sky, boxShadow: `0 0 10px ${G.sky}` }} />
            <p style={{ fontSize: 10, color: G.muted, fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", fontFamily: bodyFont }}>Admin Node</p>
          </div>
        </div>
      </div>

      {/* ── Navigation Trace ── */}
      <nav style={{ flex: 1, padding: "0 20px", overflowY: "auto", overflowX: "hidden" }}>
        {navItems.map(item => {
          const isExp = expanded === item.key;
          const isActive = active === item.key || (item.children && item.children.includes(active));

          return (
            <div key={item.key} style={{ marginBottom: 6 }}>
              <div
                onClick={() => {
                  if (item.children) { setExpanded(isExp ? null : item.key); setActive(item.key); }
                  else setActive(item.key);
                }}
                onMouseEnter={e => {
                  if (!isActive) e.currentTarget.style.background = G.bg;
                }}
                onMouseLeave={e => {
                  if (!isActive) e.currentTarget.style.background = "transparent";
                }}
                style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "14px 18px",
                  borderRadius: 16, cursor: "pointer",
                  background: isActive ? G.grad3 : "transparent",
                  transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                  boxShadow: isActive ? `0 10px 20px ${G.sky}30` : "none",
                }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <Icon name={item.icon} size={20} color={isActive ? "#fff" : G.slate} />
                  <span style={{
                    fontFamily: font,
                    fontWeight: isActive ? 700 : 500,
                    fontSize: 15,
                    color: isActive ? "#fff" : G.body,
                  }}>
                    {item.label}
                  </span>
                </div>
                {item.children && (
                  <span style={{
                    color: isActive ? "#fff" : G.muted,
                    fontSize: 8,
                    transition: "transform 0.4s",
                    transform: isExp ? "rotate(90deg)" : "none",
                    opacity: isActive ? 1 : 0.4
                  }}>▶</span>
                )}
              </div>

              {/* Sub-items */}
              {item.children && isExp && (
                <div style={{
                  marginTop: 6,
                  marginLeft: 26,
                  paddingLeft: 14,
                  borderLeft: `2px solid ${isActive ? G.sky + "20" : G.divider}`,
                  display: "flex", flexDirection: "column", gap: 2,
                }} className="fade-up">
                  {item.children.map(sub => (
                    <div key={sub}
                      onClick={() => setActive(sub)}
                      onMouseEnter={e => {
                        e.currentTarget.style.color = G.sky;
                        e.currentTarget.style.background = G.bg;
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.color = active === sub ? G.sky : G.muted;
                        e.currentTarget.style.background = active === sub ? G.bg : "transparent";
                      }}
                      style={{
                        padding: "10px 14px", borderRadius: 12, cursor: "pointer", fontSize: 13,
                        color: active === sub ? G.sky : G.muted,
                        background: active === sub ? G.bg : "transparent",
                        fontFamily: font, fontWeight: active === sub ? 700 : 500,
                        transition: "all 0.2s",
                      }}>
                      {subLabels[sub]}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Logout Navigation */}
      <div style={{ padding: "24px 20px", borderTop: `1px solid ${G.divider}` }}>
        <button
          onClick={onLogout}
          onMouseEnter={e => {
            e.currentTarget.style.background = G.roseSoft;
            e.currentTarget.style.color = G.rose;
            e.currentTarget.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = G.bg;
            e.currentTarget.style.color = G.slate;
            e.currentTarget.style.transform = "translateY(0)";
          }}
          style={{
            width: "100%", height: 52, borderRadius: 16,
            background: G.bg, border: "none",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 12,
            color: G.slate, fontFamily: font, fontWeight: 700, fontSize: 15,
            cursor: "pointer", transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
          }}>
          <Icon name="logout" size={18} />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
