import { useState, useEffect } from "react";
import axios from "axios";
import { G, font, Card, Badge, Btn, Table, Icon } from "./shared";

const ViewPayments = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPayments = async () => {
            try {
                const res = await axios.get("http://localhost:5000/api/bookings/payments/all");
                setBookings(res.data);
            } catch (err) {
                console.error("Fetch Payments Error:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchPayments();
    }, []);

    const getTypeColor = (type) => {
        switch (type) {
            case 'flight': return G.teal;
            case 'train': return G.indigo;
            case 'hotel': return G.rose;
            default: return G.violet;
        }
    };

    const getTypeBg = (type) => {
        switch (type) {
            case 'flight': return G.tealSoft;
            case 'train': return G.indigoSoft;
            case 'hotel': return G.roseSoft;
            default: return G.violetSoft;
        }
    };

    return (
        <div className="fade-up">
            <Card noPadding>
                <div style={{ padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${G.border}` }}>
                    <div>
                        <h3 style={{ fontFamily: font, fontWeight: 800, fontSize: 18, color: G.text }}>Payment Transactions</h3>
                        <p style={{ fontSize: 13, color: G.muted, marginTop: 4 }}>Total of {bookings.length} transactions across all services</p>
                    </div>
                    <Btn small outline>Export CSV</Btn>
                </div>

                {loading ? (
                    <div style={{ padding: 40, textAlign: 'center' }}>Loading transactions...</div>
                ) : (
                    <Table
                        cols={["Transaction ID", "Booking ID", "Service", "Customer", "Amount", "Method", "Status"]}
                        accents={[G.grad1, G.grad2, G.grad3, G.grad4, G.grad1, G.grad2, G.grad3]}
                        rows={bookings.map(b => [
                            <span style={{ fontFamily: 'monospace', fontWeight: 700, color: G.violet }}>{b.transactionId}</span>,
                            <span style={{ fontFamily: 'monospace', fontWeight: 600, fontSize: 13 }}>{b.bookingId}</span>,
                            <Badge color={getTypeColor(b.bookingType)} bg={getTypeBg(b.bookingType)}>
                                {b.bookingType?.toUpperCase()}
                            </Badge>,
                            <div>
                                <div style={{ fontWeight: 700 }}>{b.customerName || "Guest"}</div>
                                <div style={{ fontSize: 11, color: G.muted }}>{b.customerEmail}</div>
                            </div>,
                            <span style={{ fontWeight: 800, color: G.text }}>₹{Number(b.amount || 0).toLocaleString()}</span>,
                            <span style={{ textTransform: 'uppercase', fontSize: 12, fontWeight: 600 }}>{b.paymentMethod}</span>,
                            new Date(b.createdAt).toLocaleDateString("en-IN", { day: 'numeric', month: 'short', year: 'numeric' }),
                            <Badge color={G.teal} bg={G.tealSoft}>
                                {b.paymentStatus?.toUpperCase() || "PAID"}
                            </Badge>
                        ])}
                    />
                )}
            </Card>
        </div>
    );
};

export default ViewPayments;
