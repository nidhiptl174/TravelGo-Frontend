import { useState, useEffect } from "react";
import axios from "axios";
import { G, font, Icon, Card, Badge, Btn } from "../shared";

const ReviewCard = ({ review, delay = 0, onStatusChange, onDelete }) => (
  <div className="fade-up" style={{ animationDelay: `${delay}s` }}>
    <Card>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <div style={{
            width: 42, height: 42, borderRadius: "50%", background: G[review.avatarGrad] || G.grad1,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 16, fontWeight: 800, color: "#fff", fontFamily: font, flexShrink: 0,
          }}>
            {(review.userName || "U").charAt(0).toUpperCase()}
          </div>
          <div>
            <p style={{ fontFamily: font, fontWeight: 700, fontSize: 14, color: G.text }}>{review.userName}</p>
            <p style={{ fontSize: 11, color: G.muted, marginTop: 1 }}>{review.packageName}</p>
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ display: "flex", gap: 1, justifyContent: "flex-end" }}>
            {Array(5).fill(0).map((_, i) => (
              <span key={i} style={{ color: i < review.rating ? "#f5a623" : G.light, fontSize: 14 }}>★</span>
            ))}
          </div>
          <p style={{ fontSize: 10, color: G.muted, marginTop: 2 }}>{new Date(review.createdAt).toLocaleDateString()}</p>
        </div>
      </div>
      <p style={{ fontSize: 13, color: G.body, lineHeight: 1.65, fontStyle: "italic" }}>"{review.comment}"</p>

      <div style={{ marginTop: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Badge color={review.status === "approved" ? G.teal : review.status === "rejected" ? G.rose : G.amber}
          bg={review.status === "approved" ? G.tealSoft : review.status === "rejected" ? G.roseSoft : G.amberSoft}>
          {review.status.toUpperCase()}
        </Badge>

        <div style={{ display: "flex", gap: 8 }}>
          {review.status !== "approved" && (
            <Btn small gradient={G.grad3} onClick={() => onStatusChange(review._id, "approved")}><Icon name="check" size={11} /> Approve</Btn>
          )}
          {review.status !== "rejected" && (
            <Btn small outline onClick={() => onStatusChange(review._id, "rejected")} style={{ borderColor: G.rose, color: G.rose }}><Icon name="close" size={11} /> Reject</Btn>
          )}
          <Btn small outline onClick={() => onDelete(review._id)}><Icon name="trash" size={11} /></Btn>
        </div>
      </div>
    </Card>
  </div>
);

const ViewReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/reviews");
      setReviews(res.data);
    } catch (error) {
      console.error("Error fetching reviews:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/api/reviews/${id}/status`, { status });
      setReviews(reviews.map(r => r._id === id ? { ...r, status } : r));
    } catch (error) {
      console.error(`Error updating status to ${status}:`, error);
      alert("Failed to update status");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this review?")) {
      try {
        await axios.delete(`http://localhost:5000/api/reviews/${id}`);
        setReviews(reviews.filter(r => r._id !== id));
      } catch (error) {
        console.error("Error deleting review:", error);
        alert("Failed to delete review");
      }
    }
  };

  const pendingCount = reviews.filter(r => r.status === "pending").length;
  const approvedCount = reviews.filter(r => r.status === "approved").length;
  const avgRating = reviews.length > 0
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : "0.0";

  return (
    <div style={{ padding: "24px 28px" }}>
      <div className="fade-up" style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
          <h2 style={{ fontFamily: font, fontWeight: 800, fontSize: 22, color: G.text }}>Customer Reviews</h2>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <Badge color={G.amber} bg={G.amberSoft}>{pendingCount} Pending</Badge>
            <Btn small gradient={G.grad1}>Export CSV</Btn>
          </div>
        </div>
        <p style={{ color: G.muted, fontSize: 13 }}>Manage and respond to customer feedback across all packages.</p>
      </div>

      {/* Summary Stats */}
      <div className="fade-up" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
        {[
          { label: "Total Reviews", val: reviews.length, color: G.violet, bg: G.violetSoft },
          { label: "Avg Rating", val: `${avgRating} ★`, color: G.amber, bg: G.amberSoft },
          { label: "Pending", val: pendingCount, color: G.rose, bg: G.roseSoft },
          { label: "Approved", val: approvedCount, color: G.teal, bg: G.tealSoft },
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

      {loading ? (
        <div style={{ padding: 40, textAlign: 'center' }}>Loading reviews...</div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(340px,1fr))", gap: 18 }}>
          {reviews.map((r, i) => (
            <ReviewCard key={r._id} review={r} delay={i * .07} onStatusChange={handleStatusChange} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ViewReviews;
