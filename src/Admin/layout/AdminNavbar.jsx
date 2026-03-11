import { useState } from "react";
import { G, font, bodyFont, titleFont, Icon } from "../shared";

const AdminNavbar = ({ title, onLogout }) => {
  const [searchFocus, setSearchFocus] = useState(false);

  return (
    <header style={{
      height: 84,
      background: "rgba(255, 255, 255, 0.8)",
      backdropFilter: "blur(14px)",
      WebkitBackdropFilter: "blur(14px)",
      borderBottom: `1.5px solid ${G.divider}`,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 40px",
      position: "sticky", top: 0, zIndex: 105,
      boxShadow: "0 4px 20px rgba(0,0,0,.02)",
    }}>

      {/* Left — Title + Status */}
      <div className="fade-up">
        <h1 style={{ fontFamily: titleFont, fontWeight: 400, fontSize: 36, color: G.text, letterSpacing: "0" }}>{title}</h1>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: G.teal, boxShadow: `0 0 10px ${G.teal}` }} />
          <p style={{ fontSize: 11, color: G.muted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', fontFamily: bodyFont }}>
            System Online
            <span style={{ margin: "0 8px", opacity: 0.4 }}>•</span>
            {new Date().toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
          </p>
        </div>
      </div>

      {/* Right — Search, Notifications, Profile, Logout */}
      <div style={{ display: "flex", alignItems: "center", gap: 32 }}>

        {/* 1. Global Search Zone */}
        <div style={{ position: "relative" }}>
          <span style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: searchFocus ? G.violet : G.muted, transition: "color 0.3s" }}>
            <Icon name="search" size={18} />
          </span>
          <input
            placeholder="Search commands..."
            onFocus={() => setSearchFocus(true)}
            onBlur={() => setSearchFocus(false)}
            style={{
              background: G.bg, border: `2px solid ${searchFocus ? G.violet : G.border}`,
              borderRadius: 16,
              padding: "12px 20px 12px 46px", fontFamily: bodyFont, fontSize: 13,
              outline: "none", width: searchFocus ? 400 : 280, transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
              fontWeight: 600, color: G.text,
              boxShadow: searchFocus ? `0 0 0 5px ${G.violet}12` : "none",
            }}
          />
        </div>

        {/* 2. System Actions Zone */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            className="glass"
            style={{
              position: "relative", width: 46, height: 46, borderRadius: 14,
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", color: G.muted, transition: "all 0.3s ease",
            }}>
            <Icon name="bell" size={20} />
            <span style={{
              position: "absolute", top: 12, right: 12, width: 8, height: 8,
              borderRadius: "50%", background: G.rose, border: `2px solid #fff`,
            }} />
          </button>
        </div>


      </div>
    </header>
  );
};

export default AdminNavbar;
