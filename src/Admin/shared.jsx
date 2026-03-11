import { useState } from "react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
export const G = {
  bg: "#f8fafc",
  surface: "#ffffff",
  card: "#ffffff",
  border: "#e2e8f0",
  divider: "#f1f5f9",
  violet: "#6366f1", // More modern Indigo/Violet
  violetSoft: "#eef2ff",
  teal: "#10b981", // Emerald
  tealSoft: "#ecfdf5",
  rose: "#f43f5e", // Rose
  roseSoft: "#fff1f2",
  amber: "#f59e0b", // Amber
  amberSoft: "#fffbeb",
  sky: "#0ea5e9", // Sky
  skySoft: "#f0f9ff",
  indigo: "#4f46e5",
  indigoSoft: "#eef2ff",
  slate: "#64748b",
  text: "#0f172a", // Slate 900
  body: "#475569", // Slate 600
  muted: "#94a3b8", // Slate 400
  light: "#e2e8f0", // Slate 200
  grad1: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
  grad2: "linear-gradient(135deg, #f43f5e 0%, #fb923c 100%)",
  grad3: "linear-gradient(135deg, #10b981 0%, #3b82f6 100%)",
  grad4: "linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)",
  grad5: "linear-gradient(135deg, #f59e0b 0%, #f43f5e 100%)",
  grad6: "linear-gradient(135deg, #0ea5e9 0%, #10b981 100%)",
  night: "#0f172a",
  gradNight: "linear-gradient(180deg, #1e293b 0%, #0f172a 100%)",
};

export const font = "'Playfair Display', serif";
export const bodyFont = "'Crimson Text', serif";
export const titleFont = "'Great Vibes', cursive";

// Inject font import
if (typeof document !== 'undefined') {
  const link = document.createElement('link');
  link.href = 'https://fonts.googleapis.com/css2?family=Great+Vibes&family=Playfair+Display:wght@400;700;900&family=Crimson+Text:wght@400;600;700&display=swap';
  link.rel = 'stylesheet';
  document.head.appendChild(link);
}

// ─── ICON ─────────────────────────────────────────────────────────────────────
export const Icon = ({ name, size = 20, color = "currentColor" }) => {
  const icons = {
    dashboard: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10",
    packages: "M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z",
    hotels: "M3 22V7l9-5 9 5v15 M12 22V11m-4 4h2m4 0h2 M9 7h2m4 0h2",
    flights: "M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z",
    trains: "M9 3h6l1 8H8L9 3zM5 20l2-9h10l2 9H5zM8 20v2m8-2v2",
    reviews: "M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z",
    offers: "M9 14l6-6 M9.5 9a.5.5 0 110-1 .5.5 0 010 1zm5 5a.5.5 0 110-1 .5.5 0 010 1zM2 12C2 6.48 6.48 2 12 2s10 4.48 10 10-4.48 10-10 10S2 17.52 2 12z",
    add: "M12 5v14 M5 12h14",
    view: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 100 6 3 3 0 000-6z",
    messages: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6",
    menu: "M3 12h18 M3 6h18 M3 18h18",
    search: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
    bell: "M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9 M13.73 21a2 2 0 01-3.46 0",
    user: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2 M12 11a4 4 0 100-8 4 4 0 000 8z",
    logout: "M17 16l4-4-4-4 M21 12H9 M13 16v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1",
    edit: "M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7 M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z",
    trash: "M3 6h18 M8 6V4h8v2 M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6",
    check: "M20 6L9 17l-5-5",
    star: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
    plane: "M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z",
    users: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2 M9 11a4 4 0 100-8 4 4 0 000 8z M23 21v-2a4 4 0 00-3-3.87 M16 3.13a4 4 0 010 7.75",
    wallet: "M20 12V8H6a2 2 0 01-2-2c0-1.1.9-2 2-2h12v4 M20 12v8a2 2 0 01-2 2H6a2 2 0 01-2-2v-8c0-1.1.9-2 2-2h14v2 M20 12h-4c-1.1 0-2 .9-2 2s.9 2 2 2h4",
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={icons[name] || icons.dashboard} />
    </svg>
  );
};

// ─── CARD ─────────────────────────────────────────────────────────────────────
export const Card = ({ children, style, className = "", onClick, noPadding = false, gradient }) => {
  const [hov, setHov] = useState(false);
  return (
    <div className={className} onClick={onClick}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: gradient ? gradient : G.card, borderRadius: 24, border: gradient ? "none" : `1px solid ${G.border}`,
        padding: noPadding ? 0 : 28, position: "relative", overflow: "hidden",
        boxShadow: hov ? "0 12px 40px rgba(0,0,0,.08)" : "0 2px 14px rgba(0,0,0,.04)",
        transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        transform: hov && onClick ? "translateY(-4px)" : "none",
        cursor: onClick ? "pointer" : "default",
        ...style,
      }}>{children}</div>
  );
};

// ─── BADGE ────────────────────────────────────────────────────────────────────
export const Badge = ({ color, bg, children, style }) => (
  <span style={{
    background: bg || color + "14", color,
    border: `1px solid ${color}20`,
    borderRadius: 12, padding: "4px 12px", fontSize: 11, fontWeight: 700,
    fontFamily: font, whiteSpace: "nowrap", textTransform: "uppercase", letterSpacing: "0.5px",
    ...style
  }}>{children}</span>
);

// ─── BUTTON ───────────────────────────────────────────────────────────────────
export const Btn = ({ children, onClick, gradient = G.grad1, style, small, outline, disabled, ...props }) => {
  const [hov, setHov] = useState(false);
  const baseStyle = {
    borderRadius: 14, cursor: disabled ? "not-allowed" : "pointer",
    fontFamily: font, fontWeight: 700, fontSize: small ? 12 : 14,
    transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
    display: "inline-flex", alignItems: "center", gap: 8,
    opacity: disabled ? 0.6 : 1,
    ...style,
  };

  if (outline) return (
    <button onClick={onClick} disabled={disabled} {...props}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        ...baseStyle,
        background: hov ? G.violetSoft : "transparent",
        border: `1.5px solid ${G.violet}`,
        color: G.violet,
        padding: small ? "6px 14px" : "10px 24px",
      }}>{children}</button>
  );

  return (
    <button onClick={onClick} disabled={disabled} {...props}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        ...baseStyle,
        background: gradient, border: "none",
        color: "#fff",
        padding: small ? "7px 16px" : "11px 28px",
        transform: hov && !disabled ? "translateY(-2px)" : "none",
        boxShadow: hov && !disabled ? "0 10px 25px rgba(99,102,241,0.25)" : "none",
      }}>{children}</button>
  );
};

// ─── INPUT ────────────────────────────────────────────────────────────────────
export const Input = ({ label, name, placeholder, type = "text", value, onChange, icon, style: s, ...props }) => {
  const [focus, setFocus] = useState(false);
  return (
    <div style={{ marginBottom: 20, ...s }}>
      {label && (
        <label style={{
          fontSize: 11, color: G.muted, fontFamily: font, fontWeight: 700,
          display: "block", marginBottom: 6, letterSpacing: .8, textTransform: "uppercase"
        }}>
          {label}
          {props.required && <span style={{ color: G.rose, marginLeft: 4 }}>*</span>}
        </label>
      )}
      <div style={{ position: "relative" }}>
        {icon && (
          <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: focus ? G.violet : G.muted, transition: "color 0.2s" }}>
            <Icon name={icon} size={16} />
          </span>
        )}
        <input
          {...props}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          style={{
            width: "100%", background: G.bg, border: `2px solid ${focus ? G.violet : G.border}`,
            borderRadius: 14, padding: icon ? "12px 14px 12px 42px" : "12px 16px",
            fontFamily: bodyFont, fontSize: 14, outline: "none", transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
            boxShadow: focus ? `0 0 0 4px ${G.violet}12` : "none",
            color: G.text, fontWeight: 500,
          }}
        />
      </div>
    </div>
  );
};

// ─── SELECT ───────────────────────────────────────────────────────────────────
export const Select = ({ label, name, options, value, onChange, ...props }) => {
  const [focus, setFocus] = useState(false);
  return (
    <div style={{ marginBottom: 20 }}>
      {label && (
        <label style={{
          fontSize: 11, color: G.muted, fontFamily: font, fontWeight: 700,
          display: "block", marginBottom: 6, letterSpacing: .8, textTransform: "uppercase"
        }}>
          {label}
          {props.required && <span style={{ color: G.rose, marginLeft: 4 }}>*</span>}
        </label>
      )}
      <select
        {...props}
        name={name}
        value={value}
        onChange={onChange}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        style={{
          width: "100%", background: G.bg, border: `2px solid ${focus ? G.violet : G.border}`,
          borderRadius: 14, padding: "12px 16px", fontFamily: bodyFont, fontSize: 14, outline: "none",
          transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)", color: G.text, fontWeight: 500,
          cursor: "pointer", appearance: "none",
        }}>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
};

// ─── TABLE ────────────────────────────────────────────────────────────────────
export const Table = ({ cols, rows, accents }) => (
  <div style={{ overflowX: "auto" }}>
    <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: "0", fontFamily: bodyFont }}>
      <thead>
        <tr style={{ background: G.bg }}>
          {cols.map((c, i) => (
            <th key={i} style={{
              padding: "16px 20px", textAlign: "left", fontSize: 11,
              color: G.muted, fontWeight: 800, fontFamily: font,
              letterSpacing: 1, textTransform: "uppercase", whiteSpace: "nowrap",
              borderBottom: `1px solid ${G.divider}`
            }}>{c}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, ri) => (
          <tr key={ri}
            onMouseEnter={e => {
              e.currentTarget.style.background = G.violetSoft + "40";
              e.currentTarget.style.transform = "scale(1.002)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.transform = "scale(1)";
            }}
            style={{ borderTop: `1px solid ${G.divider}`, transition: "all 0.2s cubic-bezier(0.16, 1, 0.3, 1)", cursor: 'default' }}>
            {row.map((cell, ci) => (
              <td key={ci} style={{ padding: "18px 20px", fontSize: 14, verticalAlign: "middle", color: G.body, fontWeight: 500 }}>
                {ci === 0 ? (
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{
                      width: 40, height: 40, borderRadius: 12,
                      background: accents ? accents[ri % accents.length] : G.grad1,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 14, fontWeight: 900, color: "#fff", fontFamily: font, flexShrink: 0,
                      boxShadow: "0 4px 12px rgba(0,0,0,.08)"
                    }}>
                      {String(cell).charAt(0)}
                    </div>
                    <span style={{ fontWeight: 700, color: G.text, fontFamily: font, fontSize: 15 }}>{cell}</span>
                  </div>
                ) : cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
