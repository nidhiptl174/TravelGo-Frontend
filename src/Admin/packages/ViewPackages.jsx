// import { useState } from "react";
// import { G, font, Icon, Card, Badge, Btn, Input, Table } from "../shared";

// const ViewPackages = () => {
//   const [search, setSearch] = useState("");
 
//   const allRows = [
//     ["Goa Beach Escape",       "Goa",        "4N/5D", "₹35,000", <Badge color={G.teal}  bg={G.tealSoft}>Active</Badge>],
//     ["Rajasthan Royal Tour",   "Jaipur",     "6N/7D", "₹78,000", <Badge color={G.teal}  bg={G.tealSoft}>Active</Badge>],
//     ["Kerala Backwaters",      "Kerala",     "5N/6D", "₹52,000", <Badge color={G.amber} bg={G.amberSoft}>Draft</Badge>],
//     ["Manali Snow Adventure",  "Manali",     "4N/5D", "₹38,000", <Badge color={G.teal}  bg={G.tealSoft}>Active</Badge>],
//     ["Andaman Islands Escape", "Port Blair", "6N/7D", "₹92,000", <Badge color={G.rose}  bg={G.roseSoft}>Inactive</Badge>],
//     ["Leh Ladakh Expedition",  "Ladakh",     "7N/8D", "₹65,000", <Badge color={G.teal}  bg={G.tealSoft}>Active</Badge>],
//     ["Coorg Coffee Trail",     "Karnataka",  "3N/4D", "₹28,000", <Badge color={G.amber} bg={G.amberSoft}>Draft</Badge>],
//   ];

//   const filtered = allRows.filter(r => String(r[0]).toLowerCase().includes(search.toLowerCase()));

//   const actionCell = (
//     <div style={{ display: "flex", gap: 6 }}>
//       <button style={{ background: G.violetSoft, border: "none", borderRadius: 7, padding: "5px 11px",
//         cursor: "pointer", color: G.violet, fontFamily: font, fontSize: 11, fontWeight: 600 }}>Edit</button>
//       <button style={{ background: G.roseSoft, border: "none", borderRadius: 7, padding: "5px 11px",
//         cursor: "pointer", color: G.rose, fontFamily: font, fontSize: 11, fontWeight: 600 }}>Delete</button>
//     </div>
//   );

//   return (
//     <div style={{ padding: "24px 28px" }}>
//       <div className="fade-up">

//         <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
//           <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
//             <div style={{ width: 52, height: 52, borderRadius: 16, background: G.grad1,
//               display: "flex", alignItems: "center", justifyContent: "center" }}>
//               <Icon name="packages" size={24} color="#fff" />
//             </div>
//             <div>
//               <h2 style={{ fontFamily: font, fontWeight: 800, fontSize: 22, color: G.text }}>All Packages</h2>
//               <p style={{ color: G.muted, fontSize: 13, marginTop: 2 }}>{filtered.length} records found</p>
//             </div>
//           </div>
//           <div style={{ display: "flex", gap: 12, alignItems: "flex-end" }}>
//             <Input placeholder="Search packages..." icon="search" value={search}
//               onChange={e => setSearch(e.target.value)} style={{ marginBottom: 0 }} />
//             <Btn gradient={G.grad1}><Icon name="add" size={14} /> Add Package</Btn>
//           </div>
//         </div>

//         <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
//           {[
//             { label: "Total Packages", val: "248", color: G.violet, bg: G.violetSoft },
//             { label: "Active",         val: "192", color: G.teal,   bg: G.tealSoft   },
//             { label: "Draft",          val: "41",  color: G.amber,  bg: G.amberSoft  },
//             { label: "Inactive",       val: "15",  color: G.rose,   bg: G.roseSoft   },
//           ].map((s, i) => (
//             <Card key={i} style={{ padding: 18 }}>
//               <p style={{ fontSize: 11, color: G.muted, fontFamily: font, fontWeight: 600,
//                 letterSpacing: .7, textTransform: "uppercase" }}>{s.label}</p>
//               <p style={{ fontSize: 26, fontFamily: font, fontWeight: 800, color: s.color, marginTop: 4 }}>{s.val}</p>
//             </Card>
//           ))}
//         </div>

//         <Card>
//           <Table
//             cols={["Package Name", "Destination", "Duration", "Price", "Status", "Actions"]}
//             accents={[G.grad1, G.grad2, G.grad3, G.grad4]}
//             rows={filtered.map(r => [...r, actionCell])}
//           />
//           {filtered.length === 0 && (
//             <div style={{ textAlign: "center", padding: "48px", color: G.muted }}>
//               <p style={{ fontFamily: font, fontSize: 16 }}>No packages found</p>
//             </div>
//           )}
//         </Card>
//       </div>
//     </div>
//   );
// };

// export default ViewPackages;

import { useState, useEffect } from "react";
import axios from "axios";
import { G, font, Icon, Card, Badge, Btn, Input, Table } from "../shared";

const ViewPackages = () => {
  const [search, setSearch] = useState("");
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔥 Fetch from backend
  useEffect(() => {
    const fetchPackages = async () => {
      try {
        setLoading(true);
        const res = await axios.get("http://localhost:5000/api/packages");
        setPackages(res.data);
      } catch (err) {
        console.error("Error fetching packages:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, []);

  // 🔎 Filter logic
  const filtered = packages.filter(pkg =>
    pkg.name?.toLowerCase().includes(search.toLowerCase())
  );

  // 🎨 Status Badge Logic (auto color)
  const getStatusBadge = (status = "Active") => {
    switch (status.toLowerCase()) {
      case "draft":
        return <Badge color={G.amber} bg={G.amberSoft}>Draft</Badge>;
      case "inactive":
        return <Badge color={G.rose} bg={G.roseSoft}>Inactive</Badge>;
      default:
        return <Badge color={G.teal} bg={G.tealSoft}>Active</Badge>;
    }
  };

  // 🔥 Convert DB data to Table rows
  const rows = filtered.map(pkg => [
    pkg.name,
    pkg.destination || pkg.location || "-",
    `${pkg.days}D/${pkg.days - 1}N`,
    `₹${pkg.price}`,
    getStatusBadge(pkg.status),
    <div style={{ display: "flex", gap: 6 }}>
      <button
        style={{
          background: G.violetSoft,
          border: "none",
          borderRadius: 7,
          padding: "5px 11px",
          cursor: "pointer",
          color: G.violet,
          fontFamily: font,
          fontSize: 11,
          fontWeight: 600
        }}
      >
        Edit
      </button>

      <button
        style={{
          background: G.roseSoft,
          border: "none",
          borderRadius: 7,
          padding: "5px 11px",
          cursor: "pointer",
          color: G.rose,
          fontFamily: font,
          fontSize: 11,
          fontWeight: 600
        }}
      >
        Delete
      </button>
    </div>
  ]);

  return (
    <div style={{ padding: "24px 28px" }}>
      <div className="fade-up">

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{
              width: 52,
              height: 52,
              borderRadius: 16,
              background: G.grad1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <Icon name="packages" size={24} color="#fff" />
            </div>
            <div>
              <h2 style={{ fontFamily: font, fontWeight: 800, fontSize: 22, color: G.text }}>
                All Packages
              </h2>
              <p style={{ color: G.muted, fontSize: 13, marginTop: 2 }}>
                {filtered.length} records found
              </p>
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, alignItems: "flex-end" }}>
            <Input
              placeholder="Search packages..."
              icon="search"
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ marginBottom: 0 }}
            />
            <Btn gradient={G.grad1}>
              <Icon name="add" size={14} /> Add Package
            </Btn>
          </div>
        </div>

        {/* Stats Section (Dynamic Count) */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
          {[
            {
              label: "Total Packages",
              val: packages.length,
              color: G.violet,
              bg: G.violetSoft
            },
            {
              label: "Active",
              val: packages.filter(p => p.status !== "Draft" && p.status !== "Inactive").length,
              color: G.teal,
              bg: G.tealSoft
            },
            {
              label: "Draft",
              val: packages.filter(p => p.status === "Draft").length,
              color: G.amber,
              bg: G.amberSoft
            },
            {
              label: "Inactive",
              val: packages.filter(p => p.status === "Inactive").length,
              color: G.rose,
              bg: G.roseSoft
            }
          ].map((s, i) => (
            <Card key={i} style={{ padding: 18 }}>
              <p style={{
                fontSize: 11,
                color: G.muted,
                fontFamily: font,
                fontWeight: 600,
                letterSpacing: .7,
                textTransform: "uppercase"
              }}>
                {s.label}
              </p>
              <p style={{
                fontSize: 26,
                fontFamily: font,
                fontWeight: 800,
                color: s.color,
                marginTop: 4
              }}>
                {s.val}
              </p>
            </Card>
          ))}
        </div>

        {/* Table */}
        <Card>
          <Table
            cols={["Package Name", "Destination", "Duration", "Price", "Status", "Actions"]}
            accents={[G.grad1, G.grad2, G.grad3, G.grad4]}
            rows={rows}
          />

          {loading && (
            <div style={{ textAlign: "center", padding: "40px" }}>
              Loading packages...
            </div>
          )}

          {!loading && filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "48px", color: G.muted }}>
              <p style={{ fontFamily: font, fontSize: 16 }}>
                No packages found
              </p>
            </div>
          )}
        </Card>

      </div>
    </div>
  );
};

export default ViewPackages;