import { useState, useEffect } from "react";
import axios from "axios";

/* ═══════════════════════════════════════════════════════════════
   Profile.jsx  ·  Vite + React  ·  Single-File Component
   Soft Gradient Theme  ·  Smooth Animations  ·  Interactive Reviews
   ═══════════════════════════════════════════════════════════════ */

/* ─────────────────────────────────────────────────────────────
   CSS
───────────────────────────────────────────────────────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Lora:ital,wght@0,400;0,600;1,400&display=swap');

/* ── Tokens ── */
:root {
  --bg:        #f0f7ff;
  --bg2:       #e6f0ff;
  --white:     #ffffff;
  --card:      #ffffff;
  --border:    rgba(0, 74, 173, 0.08);
  --border2:   rgba(0, 74, 173, 0.15);

  /* Blue Palette from Image */
  --p1: #004aad; /* Dark Blue */
  --p2: #008be2; /* Medium Blue */
  --p3: #76d6ff; /* Light Blue */
  --p4: #bcf1ff; /* Pale Blue */
  --p5: #f0faff; /* Off White Blue */

  /* Gradient palette - Updated to Blue */
  --g-hero:    linear-gradient(135deg, var(--p1) 0%, var(--p2) 100%);
  --g-blue:    linear-gradient(135deg, #004aad 0%, #008be2 100%);
  --g-purple:  linear-gradient(135deg, #008be2 0%, #76d6ff 100%);
  --g-green:   linear-gradient(135deg, #00c6ff 0%, #0072ff 100%);
  --g-orange:  linear-gradient(135deg, #004aad 0%, #76d6ff 100%);
  --g-sky:     linear-gradient(135deg, var(--p3) 0%, var(--p2) 100%);
  --g-tab:     linear-gradient(135deg, var(--p1) 0%, var(--p2) 100%);
  --g-pts:     linear-gradient(135deg, var(--p1) 0%, #76d6ff 100%);

  /* Text */
  --t1: #001a3d;
  --t2: #2d4356;
  --t3: #5b7a9d;

  /* Accent */
  --accent:    #004aad;
  --accent-l:  #e0f2ff;

  /* Status */
  --ok:    #008be2;
  --ok-l:  #e0f7ff;
  --warn:  #76d6ff;
  --warn-l:#f0faff;
  --err:   #ff4d4d;
  --err-l: #fff0f0;

  --font:  'Outfit', sans-serif;
  --serif: 'Lora', serif;

  --r1: 24px;
  --r2: 16px;
  --r3: 10px;

  --sh1: 0 4px 12px rgba(0, 74, 173, 0.05);
  --sh2: 0 12px 30px rgba(0, 74, 173, 0.1);
  --sh3: 0 20px 50px rgba(0, 74, 173, 0.15);
}

/* ── Reset ── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
button { font-family: var(--font); cursor: pointer; border: none; }
input, select, textarea { font-family: var(--font); }

/* ── Root ── */
.pf {
  min-height: 100vh;
  background: var(--bg);
  font-family: var(--font);
  color: var(--t1);
  overflow-x: hidden;
}

/* ── Fade-in animation ── */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(22px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}
@keyframes slideRight {
  from { opacity: 0; transform: translateX(-18px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes pop {
  0%   { transform: scale(.92); opacity: 0; }
  100% { transform: scale(1);   opacity: 1; }
}
@keyframes shimmer {
  0%   { background-position: -600px 0; }
  100% { background-position:  600px 0; }
}
@keyframes spin {
  to { transform: rotate(360deg); }
}
@keyframes pulseRing {
  0%   { box-shadow: 0 0 0 0 rgba(0, 74, 173, 0.35); }
  70%  { box-shadow: 0 0 0 12px rgba(0, 74, 173, 0); }
  100% { box-shadow: 0 0 0 0 rgba(0, 74, 173, 0); }
}

.anim-fadeUp   { animation: fadeUp   .55s cubic-bezier(.22,1,.36,1) both; }
.anim-fadeIn   { animation: fadeIn   .4s  ease both; }
.anim-pop      { animation: pop      .35s cubic-bezier(.22,1,.36,1) both; }
.delay-1 { animation-delay: .08s; }
.delay-2 { animation-delay: .16s; }
.delay-3 { animation-delay: .24s; }
.delay-4 { animation-delay: .32s; }

.pf-layout {
  display: flex;
  min-height: 100vh;
  background: var(--bg);
}

/* ════════════════════════════════════
   SIDEBAR
════════════════════════════════════ */
.pf-sidebar {
  width: 280px;
  background: var(--p1);
  color: #fff;
  display: flex;
  flex-direction: column;
  padding: 32px 0 32px 24px;
  flex-shrink: 0;
  position: sticky;
  top: 0;
  height: 100vh;
  box-shadow: 4px 0 24px rgba(0, 0, 0, 0.05);
  z-index: 100;
}

.sb-logo {
  font-size: 1.5rem; font-weight: 900; letter-spacing: 1px; margin-bottom: 50px;
  display: flex; align-items: center; gap: 10px; text-decoration: none; color: #fff;
  padding-right: 24px;
}
.sb-logo em { color: var(--p3); font-style: normal; }

.sb-nav {
  display: flex; flex-direction: column; gap: 8px; flex: 1;
  position: relative;
}

/* Sliding active indicator with cutout */
.sb-active-bg {
  position: absolute; top: 0; left: 0; right: 0; height: 48px;
  background: var(--bg); border-radius: 24px 0 0 24px;
  transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1);
  z-index: 1;
}
.sb-active-bg::before, .sb-active-bg::after {
  content: ''; position: absolute; right: 0; width: 24px; height: 24px;
  background: transparent; pointer-events: none;
}
.sb-active-bg::before {
  top: -24px; border-bottom-right-radius: 20px;
  box-shadow: 10px 10px 0 10px var(--bg);
}
.sb-active-bg::after {
  bottom: -24px; border-top-right-radius: 20px;
  box-shadow: 10px -10px 0 10px var(--bg);
}

.sb-item {
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 20px 0 24px; height: 48px; border-radius: 24px 0 0 24px;
  color: rgba(255,255,255,0.7); font-size: .95rem; font-weight: 600;
  text-decoration: none; transition: color .3s, font-weight .3s; cursor: pointer;
  background: transparent; border: none; width: 100%;
  position: relative; z-index: 2;
}
.sb-item-left { display: flex; align-items: center; gap: 14px; }
.sb-ico { font-size: 1.15rem; }

.sb-item:hover { color: #fff; }
.sb-item.on { color: var(--t1); font-weight: 800; }
.sb-item.on .sb-badge { background: rgba(0, 74, 173, 0.1); color: var(--t1); }

.sb-badge {
  background: rgba(255,255,255,0.15); color: #fff; padding: 2px 8px;
  border-radius: 20px; font-size: .75rem; font-weight: 800; transition: all .3s;
}

.sb-bottom {
  margin-top: auto; text-align: center; padding-top: 30px; padding-right: 24px;
  position: relative; display: flex; flex-direction: column; align-items: center;
}
.sb-bird {
  width: 140px; opacity: 0.9; filter: drop-shadow(0 10px 15px rgba(0,0,0,0.2));
  transition: transform 0.3s ease;
}
.sb-bird:hover { transform: translateY(-5px) scale(1.05); }

.sb-visit {
  width: 100%; background: rgba(255,255,255,0.2); backdrop-filter: blur(10px);
  color: #fff; border: 1px solid rgba(255,255,255,0.3); border-radius: 16px;
  padding: 14px; font-size: 1.1rem; font-weight: 800; margin-top: -10px;
  cursor: pointer; transition: all .2s; position: relative; z-index: 10;
  display: flex; align-items: center; justify-content: center; gap: 8px;
}
.sb-visit:hover { background: #fff; color: var(--p1); box-shadow: 0 4px 15px rgba(0,0,0,0.1); }

/* ════════════════════════════════════
   MAIN CONTENT AREA
════════════════════════════════════ */
.pf-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0; /* allows grid to shrink */
  padding: 32px 40px;
}

.pf-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  background: #fff;
  padding: 14px 30px;
  border-radius: 100px;
  box-shadow: 0 4px 20px rgba(0, 74, 173, 0.06);
}

.pf-h-title {
  font-size: 1.6rem;
  font-weight: 800;
  color: var(--t1);
}

.pf-h-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.pf-search {
  display: flex;
  align-items: center;
  background: var(--bg);
  border-radius: 20px;
  padding: 8px 16px;
  width: 250px;
}
.pf-search input {
  border: none;
  background: transparent;
  outline: none;
  width: 100%;
  font-size: .85rem;
  color: var(--t1);
}
.pf-search input::placeholder { color: var(--t3); }
.pf-s-btn {
  background: var(--p1);
  color: #fff;
  border: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform .2s;
}
.pf-s-btn:hover { transform: scale(1.05); }

.pf-logout {
  background: transparent;
  border: none;
  color: var(--t3);
  font-size: 1.2rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  transition: all .2s;
}
.pf-logout:hover {
  background: rgba(255,0,0,0.05);
  color: var(--err);
}

.pw {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* ════════════════════════════════════
   DASHBOARD GRID & CARDS
════════════════════════════════════ */
.dash-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;
  margin-bottom: 24px;
}
@media (max-width: 900px) {
  .dash-grid { grid-template-columns: 1fr; }
}

.pf-card {
  background: var(--white);
  border: 1px solid var(--border);
  border-radius: var(--r1);
  box-shadow: var(--sh1);
  padding: 28px;
  position: relative;
  transition: box-shadow .2s;
}
.pf-card:hover { box-shadow: var(--sh2); }

.pf-card-title {
  font-size: 1.25rem; font-weight: 800; color: var(--t1); margin-bottom: 20px;
}

/* User Info Card */
.pf-user-wrap {
  display: flex; gap: 32px; align-items: center;
}
.pf-user-av {
  width: 150px; height: 150px; border-radius: 50%;
  background: var(--g-hero);
  color: #fff; font-size: 4rem; font-weight: 800;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 10px 24px rgba(0, 74, 173, 0.25);
  position: relative;
  overflow: hidden;
}
.pf-user-info { flex: 1; display: flex; flex-direction: column; gap: 12px; }
.pf-user-name { font-size: 1.8rem; font-weight: 900; color: var(--t1); }
.pf-user-data { font-size: .88rem; color: var(--t2); display: flex; flex-direction: column; gap: 8px; }
.pf-user-data strong { font-weight: 600; color: var(--t3); display: inline-block; width: 120px; }
.pf-user-edit {
  position: absolute; top: 24px; right: 24px;
  background: var(--bg); border: 1px solid var(--border);
  width: 36px; height: 36px; border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  font-size: .9rem; color: var(--t2); cursor: pointer;
  transition: all .2s;
}
.pf-user-edit:hover { background: var(--accent-l); color: var(--accent); border-color: var(--accent); }

.pf-badges { display: flex; gap: 8px; margin-top: 14px; flex-wrap: wrap; }
.badge {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 4px 12px; border-radius: 20px;
  font-size: .68rem; font-weight: 700; letter-spacing: .4px; text-transform: uppercase;
}
.b-gold   { background: linear-gradient(90deg,#fef9c3,#fef08a); color: #713f12; border: 1px solid #fde047; }
.b-blue   { background: var(--accent-l); color: var(--accent); border: 1px solid var(--p4); }
.b-green  { background: #d1fae5; color: #064e3b; border: 1px solid #6ee7b7; }

/* Payment Data Card */
.pay-num {
  background: var(--bg); border-radius: 8px; padding: 10px 14px;
  font-family: monospace; font-size: 1.1rem; color: var(--t2); font-weight: 700;
  letter-spacing: 2px; margin-bottom: 20px;
}
.pay-methods { display: flex; flex-wrap: wrap; gap: 12px; }
.pay-methods span {
  display: inline-flex; align-items: center; justify-content: center;
  height: 38px; padding: 0 16px; border-radius: 6px;
  border: 1px solid var(--border); background: #fff;
  font-size: 1.2rem; font-weight: 800; color: var(--t1);
  box-shadow: 0 2px 4px rgba(0,0,0,0.02);
}

/* Subscriptions / Premium Plan Card */
.premium-card {
  background: var(--g-hero);
  color: #fff;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.premium-card-title {
  font-size: 1.4rem; font-weight: 800; line-height: 1.3; margin-bottom: 24px;
}
.premium-features {
  display: flex; flex-direction: column; gap: 14px; font-size: .9rem; margin-bottom: 30px; flex: 1;
}
.premium-features li {
  display: flex; align-items: flex-start; gap: 8px;
}
.premium-features li::before {
  content: '•'; font-weight: bold; color: var(--p3); font-size: 1.2rem; line-height: 1;
}
.btn-premium {
  background: #fff; color: var(--accent); width: 100%; border-radius: 12px;
  padding: 14px; font-weight: 800; font-size: 1rem; border: none;
  cursor: pointer; transition: transform .2s;
  box-shadow: 0 8px 16px rgba(0,0,0,0.1);
}
.btn-premium:hover { transform: scale(1.02); }

/* Courses / Recent Bookings list */
.bk-item {
  background: var(--bg); border-radius: 16px; padding: 20px 24px;
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: 12px; border: 1px solid transparent; transition: all .2s;
}
.bk-item:hover { border-color: var(--border2); transform: translateX(4px); }
.bk-info-title { font-weight: 800; font-size: 1.05rem; color: var(--t1); margin-bottom: 6px; }
.bk-info-sub { font-size: .85rem; color: var(--t3); }
.bk-status {
  padding: 8px 16px; border-radius: 20px; font-size: .75rem; font-weight: 800;
  text-transform: uppercase; letter-spacing: .5px;
}
.bk-st-ok { background: #10b981; color: #fff; }
.bk-st-pend { background: #f59e0b; color: #fff; }

/* ════════════════════════════════════
   TABS
════════════════════════════════════ */
.tabs {
  background: var(--white); border: 1px solid var(--border);
  border-radius: var(--r2); box-shadow: var(--sh1);
  padding: 6px; display: flex; gap: 4px;
  margin-bottom: 28px; overflow-x: auto; scrollbar-width: none;
}
.tabs::-webkit-scrollbar { display: none; }
.tab {
  flex-shrink: 0; padding: 9px 20px; border-radius: 11px; border: none;
  background: transparent; color: var(--t2);
  font-size: .82rem; font-weight: 600;
  display: flex; align-items: center; gap: 7px; transition: all .22s;
  position: relative; white-space: nowrap;
}
.tab:hover { background: var(--accent-l); color: var(--accent); }
.tab.on {
  background: var(--g-tab); color: #fff;
  box-shadow: 0 4px 14px rgba(0, 74, 173, 0.4);
}

/* ════════════════════════════════════
   SECTION HEADING
════════════════════════════════════ */
.sh {
  font-size: .95rem; font-weight: 800; color: var(--t1);
  display: flex; align-items: center; gap: 9px; margin-bottom: 18px;
}
.sh::after { content: ''; flex: 1; height: 1.5px; background: var(--border); border-radius: 2px; }

/* ════════════════════════════════════
   GRID
════════════════════════════════════ */
.g2 { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; }
.g3 { display: grid; grid-template-columns: repeat(3,1fr); gap: 20px; }
.g4 { display: grid; grid-template-columns: repeat(4,1fr); gap: 20px; }

@media (max-width: 1100px) { .g4 { grid-template-columns: repeat(2,1fr); } }
@media (max-width:  860px) { .g3 { grid-template-columns: 1fr 1fr; } .g2 { grid-template-columns: 1fr; } }
@media (max-width:  560px) { .g4, .g3 { grid-template-columns: 1fr; } .hero-body { padding: 0 20px 22px; } }

/* ════════════════════════════════════
   WHITE CARD
════════════════════════════════════ */
.wc {
  background: var(--white); border: 1px solid var(--border);
  border-radius: var(--r1); box-shadow: var(--sh1);
  transition: border-color .22s, box-shadow .22s;
}
.wc:hover { border-color: var(--border2); box-shadow: var(--sh2); }
.wcp { padding: 26px; }

/* ════════════════════════════════════
   STAT CARDS
════════════════════════════════════ */
.sc {
  border-radius: var(--r2); padding: 22px 20px;
  display: flex; align-items: center; gap: 16px;
  box-shadow: var(--sh1); border: 1px solid transparent;
  transition: transform .22s, box-shadow .22s;
  overflow: hidden; position: relative;
}
.sc:hover { transform: translateY(-4px); box-shadow: var(--sh3); }
.sc::before {
  content: ''; position: absolute; top: -30px; right: -30px;
  width: 90px; height: 90px; border-radius: 50%;
  background: rgba(255,255,255,.22);
}
.sc-1 { background: linear-gradient(135deg,#667eea,#764ba2); }
.sc-3 { background: var(--g-green); }
.sc-4 { background: linear-gradient(135deg,#4facfe,#00f2fe); }
.sc-ico { font-size: 2rem; }
.sc-val { font-size: 1.7rem; font-weight: 900; color: #fff; line-height: 1; }
.sc-lbl { font-size: .65rem; font-weight: 700; color: rgba(255,255,255,.78); margin-top: 3px; text-transform: uppercase; letter-spacing: .6px; }

/* ════════════════════════════════════
   PROFILE INFO TABLE
════════════════════════════════════ */
.ir {
  display: flex; justify-content: space-between; align-items: center;
  padding: 10px 0; border-bottom: 1px solid rgba(0, 74, 173, 0.08);
}
.ir:last-child { border-bottom: none; }
.ir-k { font-size: .76rem; color: var(--t3); font-weight: 500; }
.ir-v { font-size: .85rem; font-weight: 700; color: var(--t1); }

/* ════════════════════════════════════
   PROGRESS BAR
════════════════════════════════════ */
.pb-wrap { margin: 12px 0; }


/* ════════════════════════════════════
   OFFER CARDS  (with image)
════════════════════════════════════ */
.oc {
  background: var(--white); border: 1px solid var(--border);
  border-radius: var(--r1); overflow: hidden;
  box-shadow: var(--sh1); display: flex; flex-direction: column;
  transition: transform .28s cubic-bezier(.22,1,.36,1), box-shadow .28s, border-color .22s;
}
.oc:hover { transform: translateY(-6px); box-shadow: var(--sh3); border-color: var(--border2); }

.oc-img-wrap { position: relative; width: 100%; height: 200px; overflow: hidden; flex-shrink: 0; }
.oc-img {
  width: 100%; height: 100%; object-fit: cover;
  transition: transform .5s cubic-bezier(.22,1,.36,1);
  display: block;
}
.oc:hover .oc-img { transform: scale(1.08); }
.oc-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(to bottom, transparent 40%, rgba(20,10,40,.7) 100%);
}
.oc-disc {
  position: absolute; top: 12px; left: 12px;
  background: linear-gradient(90deg,#10b981,#34d399);
  color: #fff; font-size: .63rem; font-weight: 800;
  padding: 4px 10px; border-radius: 6px; letter-spacing: .4px; text-transform: uppercase;
  box-shadow: 0 2px 8px rgba(16,185,129,.4);
}
.oc-rating {
  position: absolute; top: 12px; right: 12px;
  background: rgba(255,255,255,.22); backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,.35);
  color: #fff; font-size: .72rem; font-weight: 700;
  padding: 4px 9px; border-radius: 8px;
  display: flex; align-items: center; gap: 4px;
}
.oc-rating-star { color: #fbbf24; }
.oc-img-title {
  position: absolute; bottom: 14px; left: 14px; right: 14px;
  color: #fff; font-size: .72rem; font-weight: 600; opacity: .88;
}

.oc-body { padding: 18px 18px 20px; display: flex; flex-direction: column; flex: 1; }
.oc-cat  { font-size: .63rem; font-weight: 800; text-transform: uppercase; letter-spacing: .7px; color: var(--accent); margin-bottom: 6px; }
.oc-title { font-size: 1rem; font-weight: 800; color: var(--t1); line-height: 1.3; margin-bottom: 5px; }
.oc-meta  { font-size: .74rem; color: var(--t3); margin-bottom: 16px; line-height: 1.5; flex: 1; }
.oc-footer { display: flex; justify-content: space-between; align-items: flex-end; margin-top: auto; }
.oc-price-box {}
.oc-price { font-size: 1.2rem; font-weight: 900; color: var(--t1); }
.oc-old   { font-size: .7rem; color: var(--t3); text-decoration: line-through; margin-top: 1px; }

/* ════════════════════════════════════
   CAT TABS (offers)
════════════════════════════════════ */
.ctabs { display: flex; gap: 12px; margin-bottom: 32px; flex-wrap: wrap; justify-content: center; }
.ctab {
  padding: 12px 32px; border-radius: 40px;
  border: none; background: #ffffff;
  color: #1c3150; font-size: 0.95rem; font-weight: 800;
  display: flex; align-items: center; gap: 8px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.04);
  transition: all .2s cubic-bezier(.22,1,.36,1);
  cursor: pointer;
}
.ctab.on { background: #007bff; color: #fff; box-shadow: 0 8px 24px rgba(0, 123, 255, 0.35); }
.ctab:hover:not(.on) { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08); }

/* ════════════════════════════════════
   REVIEWS
════════════════════════════════════ */

/* Write review form - always visible, sits at top */
.rv-form {
  background: linear-gradient(135deg, #f8f7ff 0%, #f0f4ff 100%);
  border: 1.5px solid var(--border);
  border-radius: var(--r1); padding: 28px;
  box-shadow: var(--sh1); margin-bottom: 28px;
  position: relative; overflow: hidden;
}
.rv-form::before {
  content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
  background: var(--g-tab);
}
.rv-form-title { font-size: 1rem; font-weight: 800; color: var(--t1); margin-bottom: 20px; display: flex; align-items: center; gap: 8px; }

.rv-star-row { display: flex; gap: 6px; margin-bottom: 4px; }
.rv-star {
  font-size: 2rem; background: none; border: none;
  cursor: pointer; padding: 0; line-height: 1;
  transition: transform .15s, color .12s;
  color: #e5e7eb;
}
.rv-star.lit  { color: #fbbf24; }
.rv-star:hover { transform: scale(1.25); }

/* Review cards list */
.rv-list { display: flex; flex-direction: column; gap: 16px; }

.rv-card {
  background: var(--white); border: 1px solid var(--border);
  border-radius: var(--r1); padding: 22px 24px;
  box-shadow: var(--sh1); position: relative;
  transition: transform .22s, box-shadow .22s, border-color .2s;
}
.rv-card:hover { transform: translateY(-3px); box-shadow: var(--sh2); border-color: var(--border2); }
.rv-card-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 10px; }
.rv-card-av {
  width: 42px; height: 42px; border-radius: 50%;
  background: var(--g-tab); display: flex; align-items: center;
  justify-content: center; font-size: 1rem; font-weight: 800; color: #fff;
  flex-shrink: 0; box-shadow: 0 2px 8px rgba(0, 74, 173, 0.3);
}
.rv-card-meta { flex: 1; padding-left: 12px; }
.rv-card-name { font-weight: 800; font-size: .92rem; color: var(--t1); }
.rv-card-sub  { font-size: .72rem; color: var(--t3); margin-top: 2px; display: flex; gap: 10px; }
.rv-card-stars { color: #fbbf24; font-size: .88rem; letter-spacing: 2px; }
.rv-card-place { font-size: .75rem; font-weight: 600; color: var(--accent); margin-bottom: 10px; display: flex; align-items: center; gap: 5px; }
.rv-card-body  { font-size: .85rem; color: var(--t2); line-height: 1.7; font-family: var(--serif); }
.rv-card-imgs  { display: flex; gap: 8px; margin-top: 14px; flex-wrap: wrap; }
.rv-card-img   { width: 72px; height: 72px; border-radius: 10px; object-fit: cover; border: 1.5px solid var(--border); }
.rv-card-footer { display: flex; gap: 8px; align-items: center; margin-top: 14px; padding-top: 14px; border-top: 1px solid var(--border); }
.rv-helpful-ct  { font-size: .72rem; color: var(--t3); margin-left: 4px; }
.rv-tag {
  padding: 2px 10px; border-radius: 12px; font-size: .62rem; font-weight: 700;
  text-transform: uppercase; letter-spacing: .4px;
  background: var(--accent-l); color: #783562; border: 1px solid #e0c2d6;
}

/* Empty reviews */
.rv-empty {
  text-align: center; padding: 60px 20px; color: var(--t3);
}
.rv-empty-icon { font-size: 3rem; margin-bottom: 12px; }
.rv-empty p    { font-size: .88rem; }

/* ════════════════════════════════════
   BOOKING HISTORY
════════════════════════════════════ */
.bi {
  display: grid; grid-template-columns: 50px 1fr 130px 110px;
  align-items: center; gap: 16px; padding: 15px 18px;
  background: var(--white); border: 1px solid var(--border);
  border-radius: var(--r2); box-shadow: var(--sh1);
  transition: transform .2s, box-shadow .2s, border-color .2s;
}
.bi:hover { transform: translateX(4px); box-shadow: var(--sh2); border-color: var(--border2); }
.bi-ico {
  width: 50px; height: 50px; border-radius: 14px;
  display: flex; align-items: center; justify-content: center; font-size: 1.4rem;
}
.bi-flight  { background: var(--g-blue); color: #fff; }
.bi-hotel   { background: var(--g-sky); color: #fff; }
.bi-package { background: var(--g-green); color: #fff; }
.bi-train   { background: var(--g-purple); color: #fff; }
.bi-name { font-weight: 800; font-size: .9rem; color: var(--t1); }
.bi-sub  { font-size: .72rem; color: var(--t3); margin-top: 2px; }
.bi-amt  { font-weight: 900; font-size: .94rem; color: var(--t1); text-align: right; }
.bi-dt   { font-size: .7rem; color: var(--t3); text-align: right; margin-top: 2px; }

.pill {
  display: inline-flex; align-items: center; justify-content: center;
  padding: 4px 12px; border-radius: 20px;
  font-size: .65rem; font-weight: 800; text-transform: uppercase; letter-spacing: .5px; white-space: nowrap;
}
.pill-ok   { background: #d1fae5; color: #064e3b; border: 1px solid #6ee7b7; }
.pill-warn { background: #fef3c7; color: #78350f; border: 1px solid #fcd34d; }
.pill-err  { background: #fee2e2; color: #7f1d1d; border: 1px solid #fca5a5; }

@media (max-width: 680px) {
  .bi { grid-template-columns: 44px 1fr auto; }
  .bi-amt { display: none; }
}

/* ════════════════════════════════════
   BUTTONS
════════════════════════════════════ */
.btn {
  display: inline-flex; align-items: center; gap: 7px;
  padding: 10px 20px; border-radius: 10px; border: none;
  font-size: .83rem; font-weight: 700; transition: all .2s;
  letter-spacing: .1px;
}
.btn-g {
  background: var(--g-tab); color: #fff;
  box-shadow: 0 4px 14px rgba(0, 74, 173, 0.38);
}
.btn-g:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0, 74, 173, 0.48); }
.btn-out {
  background: transparent; border: 1.5px solid var(--border2); color: var(--t2);
}
.btn-out:hover { border-color: var(--accent); color: var(--accent); background: var(--accent-l); }
.btn-del {
  background: #fee2e2; border: 1.5px solid #fca5a5; color: var(--err);
}
.btn-del:hover { background: #fecaca; }
.btn-like {
  background: var(--accent-l); border: 1.5px solid #c7d2fe; color: var(--accent);
}
.btn-like:hover { background: #e0e7ff; }
.btn-sm { padding: 7px 15px; font-size: .77rem; border-radius: 8px; }
.btn-xs { padding: 5px 12px; font-size: .72rem; border-radius: 7px; }
.btn-full { width: 100%; justify-content: center; }

/* ════════════════════════════════════
   FORM
════════════════════════════════════ */
.fg { display: flex; flex-direction: column; gap: 5px; }
.fl {
  font-size: .7rem; font-weight: 800; color: var(--t2);
  letter-spacing: .5px; text-transform: uppercase;
}
.fi {
  background: var(--bg); border: 1.5px solid var(--border);
  border-radius: 9px; padding: 10px 14px;
  color: var(--t1); font-size: .87rem; outline: none; width: 100%;
  transition: border-color .2s, box-shadow .2s, background .2s;
}
.fi:focus {
  border-color: var(--accent); background: #fff;
  box-shadow: 0 0 0 3px rgba(0, 74, 173, 0.12);
}
.fi::placeholder { color: var(--t3); }

/* ════════════════════════════════════
   MODAL
════════════════════════════════════ */
.mo-bg {
  position: fixed; inset: 0; z-index: 999;
  background: rgba(26,16,53,.5); backdrop-filter: blur(6px);
  display: flex; align-items: center; justify-content: center; padding: 24px;
  animation: fadeIn .2s ease;
}
.mo {
  background: #fff; border-radius: var(--r1);
  padding: 32px 30px; width: 100%; max-width: 520px;
  box-shadow: 0 40px 100px rgba(26,16,53,.25); position: relative;
  animation: pop .3s cubic-bezier(.22,1,.36,1);
  max-height: 90vh; overflow-y: auto;
}
.mo-title { font-size: 1.1rem; font-weight: 900; color: var(--t1); margin-bottom: 22px; }
.mo-close {
  position: absolute; top: 16px; right: 18px;
  width: 30px; height: 30px; border-radius: 8px;
  background: var(--bg); border: 1.5px solid var(--border); color: var(--t2);
  display: flex; align-items: center; justify-content: center; font-size: .9rem;
  transition: all .18s;
}
.mo-close:hover { background: var(--accent-l); color: var(--accent); border-color: var(--accent); }
.mo-foot { display: flex; gap: 10px; justify-content: flex-end; margin-top: 24px; }

/* ════════════════════════════════════
   TOAST
════════════════════════════════════ */
.toast {
  position: fixed; bottom: 28px; right: 28px; z-index: 9999;
  background: var(--g-tab); color: #fff;
  border-radius: 12px; padding: 13px 22px;
  font-size: .84rem; font-weight: 600;
  box-shadow: 0 10px 36px rgba(0, 74, 173, 0.4);
  display: flex; align-items: center; gap: 9px;
  animation: pop .32s cubic-bezier(.22,1,.36,1);
}

/* ════════════════════════════════════
   MISC UTILS
════════════════════════════════════ */
.divider { height: 1px; background: var(--border); margin: 20px 0; border-radius: 2px; }
.sb   { display: flex; justify-content: space-between; align-items: center; }
.row  { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; }
.mt16 { margin-top: 16px; }
.mt20 { margin-top: 20px; }
.gap16{ display: flex; flex-direction: column; gap: 16px; }
.tip  {
  background: linear-gradient(90deg,var(--p5),var(--bg)); border: 1px solid var(--p4);
  border-radius: var(--r3); padding: 12px 16px;
  display: flex; align-items: center; gap: 10px;
  font-size: .8rem; color: var(--accent); margin-top: 20px; font-weight: 500;
}

/* Summary strip */
.summ-strip {
  display: flex; justify-content: center; gap: 56px; padding: 6px 0;
}
.summ-item { text-align: center; }
.summ-num  { font-size: 1.7rem; font-weight: 900; line-height: 1; }
.summ-lbl  { font-size: .67rem; font-weight: 700; color: var(--t3); margin-top: 3px; text-transform: uppercase; letter-spacing: .5px; }
`;

/* ═══════════════════════════════════
   IMAGES — Unsplash
═══════════════════════════════════ */
const PKG_IMGS = [
  "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&q=80",
  "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600&q=80",
  "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&q=80",
  "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600&q=80",
];
const HTL_IMGS = [
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&q=80",
  "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&q=80",
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80",
  "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&q=80",
];
const FLT_IMGS = [
  "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=80",
  "https://images.unsplash.com/photo-1569629743817-70d8db6c323b?w=600&q=80",
  "https://images.unsplash.com/photo-1600339674234-42a232a14a48?w=600&q=80",
  "https://images.unsplash.com/photo-1529074963764-98f45c47344b?w=600&q=80",
];
const TRN_IMGS = [
  "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=600&q=80",
  "https://images.unsplash.com/photo-1520338661134-f5c59da6b3fd?w=600&q=80",
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
];

/* ═══════════════════════════════════
   DATA
═══════════════════════════════════ */
const PACKAGES = [
  { id: 1, img: PKG_IMGS[0], cat: "Beach Holiday", title: "Goa Beach Bliss", meta: "5N · 6D  ·  All Inclusive  ·  Double Occupancy", price: "₹28,999", old: "₹38,000", disc: "24% OFF", rating: "4.8" },
  { id: 2, img: PKG_IMGS[1], cat: "Mountain Getaway", title: "Manali Snow Peak", meta: "4N · 5D  ·  Semi Inclusive  ·  Couple Friendly", price: "₹22,500", old: "₹28,000", disc: "20% OFF", rating: "4.7" },
  { id: 3, img: PKG_IMGS[2], cat: "Heritage & Culture", title: "Rajasthan Royal Tour", meta: "6N · 7D  ·  Heritage Hotels  ·  Private Transfers", price: "₹45,000", old: "₹54,000", disc: "17% OFF", rating: "4.9" },
  { id: 4, img: PKG_IMGS[3], cat: "Nature & Wellness", title: "Kerala Backwaters", meta: "3N · 4D  ·  Houseboat Stay  ·  Ayurveda Included", price: "₹19,999", old: "₹25,000", disc: "20% OFF", rating: "4.8" },
];
const HOTELS = [
  { id: 1, img: HTL_IMGS[0], cat: "5-Star Luxury", title: "The Leela Palace", meta: "New Delhi  ·  2 Nights  ·  Deluxe Room  ·  Breakfast", price: "₹12,400", old: "₹16,000", disc: "Bestseller", rating: "4.9" },
  { id: 2, img: HTL_IMGS[1], cat: "5-Star Resort", title: "Taj Exotica Resort", meta: "Goa  ·  3 Nights  ·  Pool Villa  ·  All Meals", price: "₹18,900", old: "₹24,000", disc: "Popular", rating: "4.9" },
  { id: 3, img: HTL_IMGS[2], cat: "5-Star Resort", title: "Oberoi Wildflower", meta: "Shimla  ·  2 Nights  ·  Mountain View  ·  Breakfast", price: "₹15,600", old: "₹20,000", disc: "22% OFF", rating: "4.8" },
  { id: 4, img: HTL_IMGS[3], cat: "Heritage Hotel", title: "Umaid Bhawan Palace", meta: "Jodhpur  ·  2 Nights  ·  Royal Suite  ·  Butler", price: "₹38,000", old: "₹48,000", disc: "21% OFF", rating: "4.9" },
];
const FLIGHTS = [
  { id: 1, img: FLT_IMGS[0], cat: "Domestic Flight", title: "Delhi → Mumbai", meta: "IndiGo 6E-204  ·  Non-Stop  ·  2h 10m  ·  Economy", price: "₹3,499", old: "₹5,200", disc: "Low Fare", rating: "4.5" },
  { id: 2, img: FLT_IMGS[1], cat: "Domestic Flight", title: "Bangalore → Goa", meta: "Air India AI-702  ·  Direct  ·  1h 20m  ·  Economy", price: "₹2,899", old: "₹4,100", disc: "Deal", rating: "4.6" },
  { id: 3, img: FLT_IMGS[2], cat: "Domestic Flight", title: "Mumbai → Kolkata", meta: "Vistara UK-880  ·  1 Stop  ·  3h 45m  ·  Economy", price: "₹4,200", old: "₹5,800", disc: "Popular", rating: "4.4" },
  { id: 4, img: FLT_IMGS[3], cat: "International Flight", title: "Chennai → Singapore", meta: "Singapore Airlines  ·  Non-Stop  ·  3h 40m  ·  Business", price: "₹14,200", old: "₹19,000", disc: "Intl Deal", rating: "4.8" },
];
const TRAINS = [
  { id: 1, img: TRN_IMGS[0], cat: "Premium Train", title: "Rajdhani Express", meta: "New Delhi → Mumbai  ·  16 hrs  ·  2AC  ·  Meals Included", price: "₹1,850", old: "₹2,400", disc: "Fast", rating: "4.6" },
  { id: 2, img: TRN_IMGS[1], cat: "Day Train", title: "Shatabdi Express", meta: "New Delhi → Agra  ·  2h 10m  ·  CC Chair  ·  Breakfast", price: "₹680", old: "₹850", disc: "Quick", rating: "4.5" },
  { id: 3, img: TRN_IMGS[2], cat: "Express Train", title: "Duronto Express", meta: "Mumbai → Goa  ·  11 hrs  ·  Sleeper  ·  Dynamic Fare", price: "₹1,320", old: "₹1,700", disc: "Budget", rating: "4.3" },
  { id: 4, img: TRN_IMGS[3], cat: "Semi-HSR", title: "Vande Bharat Exp.", meta: "Chennai → Bengaluru  ·  5 hrs  ·  Executive  ·  Snacks", price: "₹1,100", old: "₹1,400", disc: "Premium", rating: "4.9" },
];
const ALL_OFFERS = { pkg: PACKAGES, htl: HOTELS, flt: FLIGHTS, trn: TRAINS };

const BOOKINGS = [
  { id: 1, type: "flight", icon: "✈️", name: "Delhi → Mumbai", sub: "IndiGo 6E-204 · Economy Class", date: "12 Feb 2025", amt: "₹3,499", st: "confirmed" },
  { id: 2, type: "hotel", icon: "🏨", name: "Taj Exotica, Goa", sub: "Deluxe Suite · 3 Nights", date: "20 Jan 2025", amt: "₹18,900", st: "confirmed" },
  { id: 3, type: "package", icon: "📦", name: "Manali Snow Package", sub: "4N/5D · Semi Inclusive", date: "30 Dec 2024", amt: "₹22,500", st: "pending" },
  { id: 4, type: "train", icon: "🚄", name: "Rajdhani Express", sub: "Delhi → Mumbai · 2AC Class", date: "15 Nov 2024", amt: "₹1,850", st: "confirmed" },
  { id: 5, type: "flight", icon: "✈️", name: "Mumbai → Bangkok", sub: "Air India AI-131 · Business", date: "05 Oct 2024", amt: "₹18,200", st: "cancelled" },
  { id: 6, type: "hotel", icon: "🏩", name: "The Leela, New Delhi", sub: "Premier Room · 2 Nights", date: "22 Sep 2024", amt: "₹12,400", st: "confirmed" },
  { id: 7, type: "package", icon: "📦", name: "Kerala Backwaters Tour", sub: "3N/4D · Houseboat Stay", date: "10 Aug 2024", amt: "₹19,999", st: "confirmed" },
];

const SEED_REVIEWS = [
  {
    id: 1, user: "Priya Sharma", initials: "PS", stars: 5, date: "10 Feb 2025",
    place: "Taj Exotica, Goa", type: "Hotel",
    body: "Absolutely breathtaking resort. The private pool villa exceeded every expectation. Staff anticipated every need — the sunset dinner on the beach was unforgettable. Will return for our next anniversary without a doubt.",
    helpful: 18, imgs: [HTL_IMGS[1]],
  },
  {
    id: 2, user: "Rohit Malhotra", initials: "RM", stars: 4, date: "05 Jan 2025",
    place: "Manali Snow Package", type: "Package",
    body: "An incredible snow adventure. Solang Valley skiing was the highlight of the trip. The itinerary was well-planned — only minor delays on day two kept it from being perfect. Accommodation was cozy and warm.",
    helpful: 11, imgs: [PKG_IMGS[1]],
  },
  {
    id: 3, user: "Sneha Kulkarni", initials: "SK", stars: 5, date: "18 Dec 2024",
    place: "Kerala Backwaters Houseboat", type: "Package",
    body: "A dream come true. Watching the sun melt into the backwaters from our private deck was pure magic. The food prepared onboard was incredibly authentic Kerala cuisine. Absolutely worth every rupee.",
    helpful: 24, imgs: [PKG_IMGS[3]],
  },
];

const CATS_NAV = [
  { id: "pkg", icon: "🏖️", label: "Tour Packages" },
  { id: "htl", icon: "🏨", label: "Hotels" },
  { id: "flt", icon: "✈️", label: "Flights" },
  { id: "trn", icon: "🚄", label: "Trains" },
];
const TABS_NAV = [
  { id: "overview", icon: "🏠", label: "Overview" },
  { id: "offers", icon: "🎯", label: "Offers" },
  { id: "reviews", icon: "⭐", label: "Reviews" },
  { id: "history", icon: "📋", label: "Booking History" },
  { id: "payments", icon: "💳", label: "Payments" },
];
const typeIco = { flight: "bi-flight", hotel: "bi-hotel", package: "bi-package", train: "bi-train" };
const stPill = { confirmed: "pill-ok", pending: "pill-warn", cancelled: "pill-err" };
const Starz = ({ n }) => "★".repeat(n) + "☆".repeat(5 - n);

/* ═══════════════════════════════════
   COMPONENT
═══════════════════════════════════ */
export default function Profile() {
  const [tab, setTab] = useState("overview");
  const [cat, setCat] = useState("pkg");
  const [editOpen, setEditOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState(null);
  const [reviews, setReviews] = useState(SEED_REVIEWS);
  const [helpfulSet, setHelpfulSet] = useState(new Set());

  // Live offers fetched from backend
  const [liveOffers, setLiveOffers] = useState([]);
  const [offersLoading, setOffersLoading] = useState(true);

  // Live bookings fetched from backend
  const [liveBookings, setLiveBookings] = useState([]);

  useEffect(() => {
    // Fetch live offers
    axios.get("http://localhost:5000/api/offers")
      .then(res => setLiveOffers(res.data.filter(o => o.isActive)))
      .catch(err => console.error("Offers fetch error:", err))
      .finally(() => setOffersLoading(false));

    // Fetch user bookings (latest 10)
    axios.get("http://localhost:5000/api/bookings")
      .then(res => setLiveBookings(res.data.slice(0, 10)))
      .catch(err => console.error("Bookings fetch error:", err));

    // Load saved user info from localStorage
    const stored = localStorage.getItem("userProfile");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setProfile(p => ({ ...p, ...parsed }));
      } catch { }
    }
  }, []);

  /* New review form state */
  const [rv, setRv] = useState({ place: "", type: "Hotel", stars: 0, body: "" });
  const [hovered, setHovered] = useState(0);
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [userReviews, setUserReviews] = useState([]);

  const [profile, setProfile] = useState({
    name: "Arjun Mehta", email: "arjun.mehta@gmail.com",
    phone: "+91 98765 43210", city: "Mumbai",
    dob: "1992-07-14", gender: "Male",
    passport: "Z1234567", nationality: "Indian",
  });
  const [draft, setDraft] = useState({ ...profile });

  const toast = (m) => { setToastMsg(m); setTimeout(() => setToastMsg(null), 3200); };

  const saveProfile = () => {
    setProfile({ ...draft });
    localStorage.setItem("userProfile", JSON.stringify(draft));
    setEditOpen(false);
    toast("✅ Profile updated successfully!");
  };



  const toggleHelpful = (id) => {
    setHelpfulSet(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        setReviews(r => r.map(x => x.id === id ? { ...x, helpful: x.helpful - 1 } : x));
      } else {
        next.add(id);
        setReviews(r => r.map(x => x.id === id ? { ...x, helpful: x.helpful + 1 } : x));
      }
      return next;
    });
  };

  // Submit review to backend
  const submitReview = async () => {
    if (!rv.place.trim() || rv.stars === 0 || !rv.body.trim()) {
      toast("⚠️ Please fill all fields and add a star rating");
      return;
    }
    setReviewSubmitting(true);
    try {
      const payload = {
        userName: profile.name,
        userEmail: profile.email,
        packageName: rv.place,
        rating: rv.stars,
        comment: rv.body,
        status: "pending",
      };
      await axios.post("http://localhost:5000/api/reviews", payload);
      setRv({ place: "", type: "Hotel", stars: 0, body: "" });
      setHovered(0);
      toast("🌟 Review submitted for approval!");
    } catch (err) {
      console.error(err);
      toast("❌ Failed to submit review. Please try again.");
    } finally {
      setReviewSubmitting(false);
    }
  };

  const deleteReview = (id) => {
    setReviews(r => r.filter(x => x.id !== id));
    toast("🗑️ Review deleted");
  };

  const bookNow = () => {
    toast("🎉 Booked successfully!");
  };

  // Use live bookings if available, else fall back to static
  const displayBookings = liveBookings.length > 0 ? liveBookings : BOOKINGS;
  const confirmed = displayBookings.filter(b => (b.st || b.paymentStatus) === "confirmed" || b.paymentStatus === "paid").length;
  const pending = displayBookings.filter(b => (b.st || b.paymentStatus) === "pending").length;
  const cancelled = displayBookings.filter(b => (b.st || b.paymentStatus) === "cancelled").length;

  // Use live reviews if available
  const displayReviews = userReviews.length > 0 ? userReviews : reviews;

  /* animate on tab change */
  const [animKey, setAnimKey] = useState(0);
  const switchTab = (id) => { setTab(id); setAnimKey(k => k + 1); };

  return (
    <>
      <style>{CSS}</style>
      <div className="pf-layout">

        {/* ─── NEW SIDEBAR ─── */}
        <aside className="pf-sidebar">
          <a href="/" className="sb-logo">
            TRAVEL<em>GO</em>
          </a>

          <div className="sb-nav">
            {/* Sliding Background Indicator */}
            <div className="sb-active-bg" style={{ transform: `translateY(${["overview", "history", "offers", "reviews", "payments"].indexOf(tab) * 56}px)` }} />

            <button className={`sb-item ${tab === "overview" ? "on" : ""}`} onClick={() => switchTab("overview")}>
              <div className="sb-item-left">
                <span className="sb-ico">👤</span>
                Profile
              </div>
            </button>

            <button className={`sb-item ${tab === "history" ? "on" : ""}`} onClick={() => switchTab("history")}>
              <div className="sb-item-left">
                <span className="sb-ico">📋</span>
                My Bookings
              </div>
              <span className="sb-badge">{displayBookings.length}</span>
            </button>

            <button className={`sb-item ${tab === "offers" ? "on" : ""}`} onClick={() => switchTab("offers")}>
              <div className="sb-item-left">
                <span className="sb-ico">🎯</span>
                Exclusive Offers
              </div>
              {liveOffers.length > 0 && <span className="sb-badge" style={{ background: 'var(--err)', color: '#fff' }}>{liveOffers.length}</span>}
            </button>

            <button className={`sb-item ${tab === "reviews" ? "on" : ""}`} onClick={() => switchTab("reviews")}>
              <div className="sb-item-left">
                <span className="sb-ico">⭐</span>
                My Reviews
              </div>
              <span className="sb-badge">{displayReviews.length}</span>
            </button>

            <button className={`sb-item ${tab === "payments" ? "on" : ""}`} onClick={() => switchTab("payments")}>
              <div className="sb-item-left">
                <span className="sb-ico">💳</span>
                Payment History
              </div>
            </button>
            <button className="sb-item" style={{ marginTop: 'auto', color: '#ffafaf' }} onClick={() => window.location.href = "/"}>
              <div className="sb-item-left">
                <span className="sb-ico">
                  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ transform: "rotate(180deg)" }}>
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                    <polyline points="16 17 21 12 16 7"></polyline>
                    <line x1="21" y1="12" x2="9" y2="12"></line>
                  </svg>
                </span>
                Logout
              </div>
            </button>
          </div>

          <div className="sb-bottom">
            {/* Earth Emoji */}
            <div className="sb-bird" style={{ fontSize: '100px', lineHeight: 1, marginBottom: '15px' }}>
              🌍
            </div>
          </div>
        </aside>

        {/* ─── MAIN CONTENT ─── */}
        <main className="pf-main">

          {/* Header Strip resembling the screenshot */}
          <div className="pf-header">
            <div className="pf-h-title">Profile</div>
            <div className="pf-h-actions">
              <div className="pf-search">
                <input type="text" placeholder="Search..." />
                <button className="pf-s-btn">🔍</button>
              </div>
            </div>
          </div>

          <div className="pw">

            {/* ═══════════════════════════════
              OVERVIEW
          ═══════════════════════════════ */}
            {tab === "overview" && (
              <div key={animKey} className="anim-fadeUp">

                {/* TOP ROW: Profile Info + Payment */}
                <div className="dash-grid">

                  {/* Left: Profile Card */}
                  <div className="pf-card" style={{ padding: 32 }}>
                    <button className="pf-user-edit" title="Edit Profile" onClick={() => { setDraft({ ...profile }); setEditOpen(true); }}>✏️</button>

                    <div className="pf-user-wrap">
                      <div className="pf-user-av">
                        {profile.name.charAt(0)}
                      </div>

                      <div className="pf-user-info">
                        <div className="pf-user-name">{profile.name}</div>
                        <div className="pf-user-data">
                          <span><strong>Registration :</strong> {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                          <span><strong>City :</strong> {profile.city || "Not Provided"}</span>
                          <span><strong>E-mail :</strong> {profile.email}</span>
                          <span><strong>Phone :</strong> {profile.phone || "Not Provided"}</span>
                        </div>
                        <div className="pf-badges">
                          <span className="badge b-gold">🏅 Gold Member</span>
                          <span className="badge b-blue">✈️ Frequent Flyer</span>
                          <span className="badge b-green">✓ Verified</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right: Payment Data */}
                  <div className="pf-card">
                    <div className="pf-card-title">Payment Data</div>
                    <div style={{ fontSize: '.8rem', color: 'var(--t3)', marginBottom: 8, fontWeight: 700 }}>Primary Card:</div>
                    <div className="pay-num">
                      4312 *** *** 9845
                    </div>
                    <div className="pay-methods">
                      <span><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png" style={{ height: 20 }} alt="Mastercard" /></span>
                      <span><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" style={{ height: 18 }} alt="Visa" /></span>
                      <span style={{ fontSize: "1rem", border: "1.5px dashed var(--border)", color: "var(--t3)", cursor: "pointer", background: "transparent", padding: "0 12px" }}>+ Add</span>
                    </div>
                  </div>

                </div>

                {/* BOTTOM ROW: Bookings + Subscription */}
                <div className="dash-grid">

                  {/* Left: Recent Bookings (like Courses) */}
                  <div className="pf-card">
                    <div className="pf-card-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
                      My Bookings
                      <button className="btn btn-out btn-xs" onClick={() => switchTab("history")} style={{ fontSize: '.75rem', padding: '6px 12px', borderRadius: 8 }}>View All</button>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column" }}>
                      {(liveBookings.length > 0 ? liveBookings : BOOKINGS).slice(0, 3).map((b, idx) => {
                        const bookingName = b.packageName || b.trainName || b.hotelName || b.flightName || b.name || "Booking";
                        const bookingDate = b.date || b.checkIn || b.departureDate || b.createdAt;
                        const bookingStatus = b.paymentStatus || b.st || "pending";
                        const bookingType = b.bookingType || b.type || "package";

                        return (
                          <div key={idx} className="bk-item">
                            <div>
                              <div className="bk-info-title">{bookingName}</div>
                              <div className="bk-info-sub">{bookingType.toUpperCase()} {bookingDate ? `• ${new Date(bookingDate).toLocaleDateString("en-IN")}` : ""}</div>
                            </div>
                            <div className={`bk-status ${bookingStatus === "paid" || bookingStatus === "confirmed" ? "bk-st-ok" : "bk-st-pend"}`}>
                              {bookingStatus === "paid" ? "Confirmed" : bookingStatus}
                            </div>
                          </div>
                        );
                      })}
                      {displayBookings.length === 0 && <div style={{ color: "var(--t3)", fontStyle: "italic", textAlign: "center", padding: "20px 0" }}>No active bookings found.</div>}
                    </div>
                  </div>

                  {/* Right: Premium Plan */}
                  <div className="pf-card premium-card">
                    <div className="premium-card-title">
                      Individual<br />Subscription<br />TravelGo Premium
                    </div>
                    <ul className="premium-features" style={{ listStyle: "none", padding: 0 }}>
                      <li>1 month Premium free</li>
                      <li>Cancellation at any time</li>
                      <li>Best promotions & discounts every month</li>
                      <li>Free airport lounge access</li>
                    </ul>
                    <button className="btn-premium">Subscribe Now</button>
                  </div>

                </div>

              </div>
            )}

            {/* ═══════════════════════════════
              OFFERS
          ═══════════════════════════════ */}
            {tab === "offers" && (
              <div key={animKey} className="anim-fadeUp">

                {/* Category filter - only show if we have live offers */}
                {liveOffers.length > 0 && (
                  <div className="ctabs">
                    <button className={`ctab${cat === "all" ? " on" : ""}`} onClick={() => setCat("all")}>
                      🎯 All Offers
                    </button>
                    {[...new Set(liveOffers.map(o => o.category))].map(c => (
                      <button key={c} className={`ctab${cat === c ? " on" : ""}`} onClick={() => setCat(c)}>
                        {c}
                      </button>
                    ))}
                  </div>
                )}

                {offersLoading ? (
                  <div style={{ textAlign: "center", padding: "60px 20px", color: "var(--t3)" }}>
                    <div style={{ fontSize: "2rem", marginBottom: 12 }}>⏳</div>
                    <p>Loading exclusive offers for you...</p>
                  </div>
                ) : liveOffers.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "60px 20px", color: "var(--t3)" }}>
                    <div style={{ fontSize: "3.5rem", marginBottom: 12 }}>🎁</div>
                    <p style={{ fontWeight: 700, fontSize: "1rem", color: "var(--t2)" }}>No active offers right now</p>
                    <p style={{ fontSize: "0.85rem", marginTop: 8 }}>Check back soon — exclusive deals are on the way!</p>
                  </div>
                ) : (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", gap: "30px" }}>
                    {(cat === "all" ? liveOffers : liveOffers.filter(o => o.category === cat)).map((offer, i) => {
                      const disc = offer.discountType === "percentage"
                        ? `${offer.discountValue}% OFF`
                        : `₹${offer.discountValue} OFF`;
                      const expires = new Date(offer.expiryDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

                      const lcat = (offer.category || "").toLowerCase();
                      let bgImg = "https://images.unsplash.com/photo-1542314831-c6b4d0ebce04?q=80&w=2000&auto=format&fit=crop"; // Hotel generic
                      if (lcat.includes("train")) bgImg = "https://images.unsplash.com/photo-1474487548417-781cb71495f3?q=80&w=2000&auto=format&fit=crop";
                      else if (lcat.includes("flight")) bgImg = "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2000&auto=format&fit=crop";
                      else if (lcat.includes("package")) bgImg = "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2000&auto=format&fit=crop";

                      return (
                        <div key={offer._id || offer.promoCode || i} className={`anim-fadeUp delay-${(i % 4) + 1}`} style={{
                          position: "relative",
                          borderRadius: "24px",
                          overflow: "hidden",
                          boxShadow: "0 20px 40px rgba(0, 0, 0, 0.2)",
                          minHeight: "410px",
                          display: "flex",
                          flexDirection: "column",
                          background: `url(${bgImg}) center/cover no-repeat`,
                          transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                          cursor: "pointer",
                          border: "1px solid rgba(255,255,255,0.08)"
                        }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = "translateY(-8px) scale(1.02)";
                            e.currentTarget.style.boxShadow = "0 25px 50px rgba(0, 0, 0, 0.3)";
                            const imgOverlay = e.currentTarget.querySelector('.img-overlay');
                            if (imgOverlay) imgOverlay.style.background = "linear-gradient(to top, rgba(15, 23, 42, 0.98) 0%, rgba(15, 23, 42, 0.7) 45%, rgba(15, 23, 42, 0.1) 100%)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = "translateY(0) scale(1)";
                            e.currentTarget.style.boxShadow = "0 20px 40px rgba(0, 0, 0, 0.2)";
                            const imgOverlay = e.currentTarget.querySelector('.img-overlay');
                            if (imgOverlay) imgOverlay.style.background = "linear-gradient(to top, rgba(15, 23, 42, 0.95) 0%, rgba(15, 23, 42, 0.5) 60%, rgba(15, 23, 42, 0) 100%)";
                          }}
                        >
                          {/* Rich Dark Gradient Overlay */}
                          <div className="img-overlay" style={{
                            position: "absolute",
                            inset: 0,
                            background: "linear-gradient(to top, rgba(15, 23, 42, 0.95) 0%, rgba(15, 23, 42, 0.5) 60%, rgba(15, 23, 42, 0) 100%)",
                            transition: "background 0.4s ease",
                            zIndex: 1
                          }} />

                          {/* Top Tag & Discount Ribbon */}
                          <div style={{ position: "relative", zIndex: 2, padding: "24px 24px 0 24px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                            <div style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "8px",
                              background: "rgba(255, 255, 255, 0.15)",
                              backdropFilter: "blur(12px)",
                              WebkitBackdropFilter: "blur(12px)",
                              border: "1px solid rgba(255, 255, 255, 0.3)",
                              padding: "6px 14px",
                              borderRadius: "20px",
                              color: "#fff",
                              fontWeight: 700,
                              fontSize: "0.85rem",
                              letterSpacing: "0.5px",
                              textTransform: "uppercase"
                            }}>
                              <span style={{ fontSize: "1.1rem" }}>
                                {lcat.includes("train") ? "🚆" : lcat.includes("flight") ? "✈️" : lcat.includes("package") ? "🎒" : "🏨"}
                              </span>
                              {offer.category}
                            </div>

                            <div style={{
                              background: "linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)",
                              color: "#fff",
                              padding: "6px 16px",
                              borderRadius: "16px",
                              fontWeight: 900,
                              fontSize: "0.9rem",
                              boxShadow: "0 8px 20px rgba(255, 107, 107, 0.4)",
                            }}>
                              {disc}
                            </div>
                          </div>

                          <div style={{ flex: 1 }} />

                          {/* Detail & Ticket Action Body */}
                          <div style={{ position: "relative", zIndex: 2, padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>

                            {/* Main Title Info */}
                            <div>
                              <h3 style={{
                                color: "#ffffff",
                                fontSize: "1.8rem",
                                fontWeight: 800,
                                lineHeight: 1.2,
                                margin: "0 0 8px 0",
                                letterSpacing: "-0.5px"
                              }}>
                                {offer.title || "Exclusive Travel Deal"}
                              </h3>
                              <p style={{
                                color: "rgba(255, 255, 255, 0.8)",
                                fontSize: "0.95rem",
                                lineHeight: 1.5,
                                margin: 0,
                                display: "-webkit-box",
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: "vertical",
                                overflow: "hidden"
                              }}>
                                {offer.description || "Unpack extra savings with this special code. Enter it during checkout to redeem instantly."}
                              </p>
                            </div>

                            {/* Ticket Tear Divider */}
                            <div style={{
                              width: "100%",
                              borderTop: "2px dashed rgba(255,255,255,0.2)",
                              position: "relative"
                            }}>
                              <div style={{ position: "absolute", left: "-36px", top: "-12px", width: "24px", height: "24px", borderRadius: "50%", background: "#f5f8fa", boxShadow: "inset -4px 0 8px rgba(0,0,0,0.1)" }} />
                              <div style={{ position: "absolute", right: "-36px", top: "-12px", width: "24px", height: "24px", borderRadius: "50%", background: "#f5f8fa", boxShadow: "inset 4px 0 8px rgba(0,0,0,0.1)" }} />
                            </div>

                            {/* Copy Code Bar */}
                            <div style={{
                              background: "rgba(255, 255, 255, 0.1)",
                              backdropFilter: "blur(16px)",
                              WebkitBackdropFilter: "blur(16px)",
                              border: "1px solid rgba(255, 255, 255, 0.2)",
                              borderRadius: "16px",
                              padding: "6px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between"
                            }}>
                              <div style={{ padding: "0 16px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                                <span style={{ fontSize: "0.65rem", color: "rgba(255,255,255,0.6)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", marginBottom: "2px" }}>Secret Code</span>
                                <span style={{ color: "#fff", fontWeight: 800, fontSize: "1.2rem", fontFamily: "monospace", letterSpacing: "1.5px" }}>
                                  {offer.promoCode}
                                </span>
                              </div>

                              <button style={{
                                background: "#fff",
                                color: "#0f172a",
                                border: "none",
                                borderRadius: "12px",
                                padding: "14px 22px",
                                fontWeight: 800,
                                fontSize: "0.9rem",
                                cursor: "pointer",
                                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                                transition: "all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)"
                              }}
                                onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.background = "#f8fafc"; }}
                                onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.background = "#fff"; }}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  navigator.clipboard.writeText(offer.promoCode);
                                  toast(`✨ Code "${offer.promoCode}" copied!`);
                                }}>
                                Copy
                              </button>
                            </div>

                            {/* Contextual Meta row */}
                            <div style={{ display: "flex", justifyContent: "space-between", color: "rgba(255, 255, 255, 0.6)", fontSize: "0.75rem", fontWeight: 600 }}>
                              <span>{offer.minBookingAmount > 0 ? `Min. ₹${Number(offer.minBookingAmount).toLocaleString()}` : "No Min. booking"}</span>
                              <span>Exp: {expires}</span>
                            </div>

                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="tip">
                  <span style={{ fontSize: "1.15rem" }}>💡</span>
                  Earn <strong>+150 Reward Points</strong> on every booking — redeem for free nights, lounge access & more!
                </div>
              </div>
            )}

            {/* ═══════════════════════════════
              REVIEWS
          ═══════════════════════════════ */}
            {tab === "reviews" && (
              <div key={animKey} className="anim-fadeUp">

                {/* ── WRITE A REVIEW FORM ── */}
                <div className="rv-form">
                  <div className="rv-form-title">✍️ Share Your Experience</div>

                  <div className="g2" style={{ marginBottom: 14 }}>
                    <div className="fg">
                      <label className="fl">Destination / Property</label>
                      <input
                        className="fi"
                        placeholder="e.g. Taj Exotica, Goa or Manali Package"
                        value={rv.place}
                        onChange={e => setRv(r => ({ ...r, place: e.target.value }))}
                      />
                    </div>
                    <div className="fg">
                      <label className="fl">Category</label>
                      <select
                        className="fi"
                        style={{ cursor: "pointer" }}
                        value={rv.type}
                        onChange={e => setRv(r => ({ ...r, type: e.target.value }))}
                      >
                        {["Hotel", "Package", "Flight", "Train", "Restaurant", "Activity"].map(t => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Star rating */}
                  <div className="fg" style={{ marginBottom: 14 }}>
                    <label className="fl">Your Rating</label>
                    <div className="rv-star-row">
                      {[1, 2, 3, 4, 5].map(n => (
                        <button
                          key={n}
                          className={`rv-star${(hovered || rv.stars) >= n ? " lit" : ""}`}
                          onMouseEnter={() => setHovered(n)}
                          onMouseLeave={() => setHovered(0)}
                          onClick={() => setRv(r => ({ ...r, stars: n }))}
                        >★</button>
                      ))}
                      {rv.stars > 0 && (
                        <span style={{ marginLeft: 8, fontSize: ".82rem", color: "var(--t2)", alignSelf: "center", fontWeight: 600 }}>
                          {["", "Poor", "Fair", "Good", "Very Good", "Excellent"][rv.stars]}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="fg" style={{ marginBottom: 18 }}>
                    <label className="fl">Your Review</label>
                    <textarea
                      className="fi"
                      rows={4}
                      placeholder="Tell others about your experience — what you loved, what surprised you, tips for future travellers..."
                      value={rv.body}
                      onChange={e => setRv(r => ({ ...r, body: e.target.value }))}
                      style={{ resize: "vertical" }}
                    />
                    <span style={{ fontSize: ".7rem", color: "var(--t3)", marginTop: 4, textAlign: "right" }}>
                      {rv.body.length} / 500 characters
                    </span>
                  </div>

                  <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
                    <button className="btn btn-out btn-sm" onClick={() => setRv({ place: "", type: "Hotel", stars: 0, body: "" })}>
                      Reset
                    </button>
                    <button className="btn btn-g btn-sm" onClick={submitReview} disabled={reviewSubmitting}>
                      {reviewSubmitting ? "⏳ Submitting..." : "🚀 Submit Review"}
                    </button>
                  </div>
                </div>

                {/* ── REVIEWS COUNT ── */}
                <div className="sb" style={{ marginBottom: 20 }}>
                  <div style={{ fontWeight: 800, fontSize: "1rem", color: "var(--t1)" }}>
                    {reviews.length} Review{reviews.length !== 1 ? "s" : ""} &nbsp;
                    <span style={{ fontWeight: 400, color: "var(--t3)", fontSize: ".82rem" }}>· Sorted by most recent</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: ".82rem", color: "var(--t2)" }}>
                    <span>⭐</span>
                    <strong>{reviews.length ? (reviews.reduce((a, r) => a + r.stars, 0) / reviews.length).toFixed(1) : "—"}</strong>
                    <span style={{ color: "var(--t3)" }}>avg rating</span>
                  </div>
                </div>

                {/* ── REVIEWS LIST ── */}
                {displayReviews.length === 0 ? (
                  <div className="rv-empty">
                    <div className="rv-empty-icon">💬</div>
                    <p>No reviews yet. Use the form above to share your first experience!</p>
                  </div>
                ) : (
                  <div className="rv-list">
                    {displayReviews.map((r, i) => {
                      const name = r.userName || r.user || profile.name;
                      const initials = name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);
                      const rating = r.rating || r.stars || 0;
                      const dateStr = r.createdAt ? new Date(r.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : (r.date || "");
                      const place = r.packageName || r.place || "";
                      const body = r.comment || r.body || "";
                      const status = r.status || "approved";
                      return (
                        <div key={r._id || r.id} className={`rv-card anim-fadeUp delay-${(i % 4) + 1}`}>
                          <div className="rv-card-top">
                            <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                              <div className="rv-card-av">{initials}</div>
                              <div className="rv-card-meta">
                                <div className="rv-card-name">{name}</div>
                                <div className="rv-card-sub">
                                  <span>{dateStr}</span>
                                  <span className="rv-tag">{r.type || "Experience"}</span>
                                </div>
                              </div>
                            </div>
                            <div style={{ textAlign: "right" }}>
                              <div className="rv-card-stars"><Starz n={rating} /></div>
                              <div style={{ fontSize: ".68rem", color: "var(--t3)", marginTop: 2 }}>
                                {["", "Poor", "Fair", "Good", "Very Good", "Excellent"][rating]}
                              </div>
                              {/* Status badge */}
                              <span style={{
                                fontSize: ".6rem", fontWeight: 700, padding: "2px 8px", borderRadius: 10,
                                background: status === "approved" ? "#d1fae5" : status === "rejected" ? "#fee2e2" : "#fef3c7",
                                color: status === "approved" ? "#064e3b" : status === "rejected" ? "#7f1d1d" : "#78350f",
                                marginTop: 4, display: "inline-block", textTransform: "uppercase"
                              }}>
                                {status === "approved" ? "✓ Approved" : status === "rejected" ? "✕ Rejected" : "⏳ Pending"}
                              </span>
                            </div>
                          </div>

                          <div className="rv-card-place">📍 {place}</div>
                          <div className="rv-card-body">{body}</div>

                          <div className="rv-card-footer">
                            <span style={{ fontSize: ".78rem", color: "var(--t3)", fontStyle: "italic" }}>
                              {status === "pending" ? "⏳ Your review is pending admin approval before it appears publicly." : ""}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* ═══════════════════════════════
              BOOKING HISTORY
          ═══════════════════════════════ */}
            {tab === "history" && (
              <div key={animKey} className="wc anim-fadeUp">
                <div className="wcp">
                  {/* Header */}
                  <div className="sb" style={{ marginBottom: 22 }}>
                    <div className="sh" style={{ marginBottom: 0 }}>📋 Booking History</div>
                    <div className="row">
                      <button className="btn btn-out btn-sm">Filter ▾</button>
                      <button className="btn btn-out btn-sm" onClick={() => toast("📥 Export started!")}>⬇️ Export</button>
                    </div>
                  </div>

                  {/* List */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {displayBookings.length === 0 ? (
                      <div style={{ textAlign: "center", padding: "40px 20px", color: "var(--t3)" }}>
                        <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>📋</div>
                        <p>No bookings found yet.</p>
                      </div>
                    ) : displayBookings.map((b, i) => {
                      const bookingName = b.packageName || b.trainName || b.hotelName || b.flightName || b.name || "Booking";
                      const bookingDate = b.date || b.checkIn || b.departureDate || b.createdAt;
                      const bookingStatus = b.paymentStatus || b.st || "pending";
                      const bookingType = b.bookingType || b.type || "package";
                      const bookingAmt = b.totalAmount ? `₹${Number(b.totalAmount).toLocaleString()}` : (b.amt || "₹—");
                      const bookingId = b.bookingId || b.id || b._id || "";
                      const icons = { package: "📦", hotel: "🏨", flight: "✈️", train: "🚄" };
                      const typeIcon = icons[bookingType] || "📋";
                      return (
                        <div key={b._id || b.id || i} className={`bi anim-fadeUp delay-${(i % 4) + 1}`}>
                          <div className={`bi-ico bi-${bookingType}`}>{typeIcon}</div>
                          <div>
                            <div className="bi-name">{bookingName}</div>
                            <div className="bi-sub">{bookingId}</div>
                          </div>
                          <div>
                            <div className="bi-amt">{bookingAmt}</div>
                            <div className="bi-dt">{bookingDate ? new Date(bookingDate).toLocaleDateString("en-IN") : ""}</div>
                          </div>
                          <span className={`pill ${bookingStatus === "paid" || bookingStatus === "confirmed" ? "pill-ok" : bookingStatus === "cancelled" ? "pill-err" : "pill-warn"}`}>
                            {bookingStatus === "paid" ? "Confirmed" : bookingStatus}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Summary */}
                  <div className="divider" />
                  <div className="summ-strip">
                    {[
                      { lbl: "Confirmed", val: confirmed, clr: "var(--ok)" },
                      { lbl: "Pending", val: pending, clr: "var(--warn)" },
                      { lbl: "Cancelled", val: cancelled, clr: "var(--err)" },
                      { lbl: "Total", val: displayBookings.length, clr: "var(--accent)" },
                    ].map((s, i) => (
                      <div key={i} className="summ-item">
                        <div className="summ-num" style={{ color: s.clr }}>{s.val}</div>
                        <div className="summ-lbl">{s.lbl}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ═══════════════════════════════
              PAYMENTS
          ═══════════════════════════════ */}
            {tab === "payments" && (
              <div key={animKey} className="anim-fadeUp">
                <div className="wc">
                  <div className="wcp">
                    <div className="sh">💳 Payment Transactions</div>

                    <div style={{ overflowX: "auto" }}>
                      <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 800 }}>
                        <thead>
                          <tr style={{ borderBottom: "2px solid var(--border)", textAlign: "left" }}>
                            <th style={{ padding: "12px 10px", fontSize: ".72rem", color: "var(--t3)", textTransform: "uppercase" }}>Service</th>
                            <th style={{ padding: "12px 10px", fontSize: ".72rem", color: "var(--t3)", textTransform: "uppercase" }}>Date</th>
                            <th style={{ padding: "12px 10px", fontSize: ".72rem", color: "var(--t3)", textTransform: "uppercase" }}>Method</th>
                            <th style={{ padding: "12px 10px", fontSize: ".72rem", color: "var(--t3)", textTransform: "uppercase" }}>Amount</th>
                            <th style={{ padding: "12px 10px", fontSize: ".72rem", color: "var(--t3)", textTransform: "uppercase", textAlign: "right" }}>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {displayBookings.map((b, i) => {
                            const txId = b.transactionId || b.id?.slice(-8) || "TX-N/A";
                            const name = b.packageName || b.trainName || b.hotelName || b.flightName || b.name || "Service";
                            const date = b.date || b.createdAt || b.departureDate;
                            const method = b.paymentMethod || "Credit Card";
                            const amt = b.amt || b.price || b.totalAmount || "0";
                            const status = b.paymentStatus || b.st || "pending";

                            return (
                              <tr key={b._id || b.id || i} style={{ borderBottom: "1px solid var(--border)", transition: "background .2s" }} onMouseEnter={e => e.currentTarget.style.background = "rgba(0, 74, 173, .02)"} onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                                <td style={{ padding: "16px 10px" }}>
                                  <div style={{ fontSize: ".85rem", fontWeight: 700, color: "var(--t1)" }}>{name}</div>
                                  <div style={{ fontSize: ".68rem", color: "var(--t3)", textTransform: "capitalize" }}>{b.bookingType || b.type}</div>
                                </td>
                                <td style={{ padding: "16px 10px", fontSize: ".8rem", color: "var(--t2)" }}>
                                  {date ? new Date(date).toLocaleDateString("en-IN", { day: '2-digit', month: 'short', year: 'numeric' }) : "--"}
                                </td>
                                <td style={{ padding: "16px 10px" }}>
                                  <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: ".78rem", fontWeight: 600, color: "var(--t2)" }}>
                                    <span style={{ fontSize: "1rem" }}>{method.toLowerCase().includes('card') ? '💳' : method.toLowerCase().includes('upi') ? '📱' : '🏦'}</span>
                                    {method}
                                  </div>
                                </td>
                                <td style={{ padding: "16px 10px", fontSize: ".9rem", fontWeight: 900, color: "var(--t1)" }}>{amt}</td>
                                <td style={{ padding: "16px 10px", textAlign: "right" }}>
                                  <span className={`pill ${status === "paid" || status === "confirmed" ? "pill-ok" : status === "cancelled" ? "pill-err" : "pill-warn"}`} style={{ fontSize: ".6rem" }}>
                                    {status}
                                  </span>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>

                    {displayBookings.length === 0 && (
                      <div style={{ textAlign: "center", padding: "40px 0" }}>
                        <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>💸</div>
                        <div style={{ fontWeight: 700, color: "var(--t1)" }}>No transactions yet</div>
                        <div style={{ fontSize: ".8rem", color: "var(--t3)", marginTop: 4 }}>Your payment history will appear here once you make a booking.</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

          </div>{/* /pw */}
        </main>{/* /pf-main */}
      </div>{/* /pf-layout */}

      {/* ═══════════════════════════
            EDIT PROFILE MODAL
        ═══════════════════════════ */}
      {editOpen && (
        <div className="mo-bg" onClick={e => e.target.classList.contains("mo-bg") && setEditOpen(false)}>
          <div className="mo">
            <button className="mo-close" onClick={() => setEditOpen(false)}>✕</button>
            <div className="mo-title">✏️ Edit Profile</div>

            <div className="g2" style={{ gap: 14 }}>
              {[
                { k: "name", l: "Full Name", t: "text" },
                { k: "email", l: "Email Address", t: "email" },
                { k: "phone", l: "Phone Number", t: "tel" },
                { k: "city", l: "City", t: "text" },
                { k: "dob", l: "Date of Birth", t: "date" },
                { k: "passport", l: "Passport No.", t: "text" },
                { k: "nationality", l: "Nationality", t: "text" },
              ].map(({ k, l, t }) => (
                <div key={k} className="fg">
                  <label className="fl">{l}</label>
                  <input className="fi" type={t} value={draft[k]} onChange={e => setDraft(d => ({ ...d, [k]: e.target.value }))} />
                </div>
              ))}
              <div className="fg">
                <label className="fl">Gender</label>
                <select className="fi" style={{ cursor: "pointer" }} value={draft.gender} onChange={e => setDraft(d => ({ ...d, gender: e.target.value }))}>
                  {["Male", "Female", "Non-binary", "Prefer not to say"].map(g => <option key={g}>{g}</option>)}
                </select>
              </div>
            </div>

            <div className="mo-foot">
              <button className="btn btn-out" onClick={() => setEditOpen(false)}>Cancel</button>
              <button className="btn btn-g" onClick={saveProfile}>💾 Save Changes</button>
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════════
            TOAST
        ═══════════════════════════ */}
      {toastMsg && <div className="toast">{toastMsg}</div>}

    </>
  );
}
