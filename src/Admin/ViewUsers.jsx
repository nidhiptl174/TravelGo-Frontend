import { useState, useEffect } from "react";
import axios from "axios";
import { G, font, Card, Badge, Btn, Table, Icon } from "./shared";

const ViewUsers = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await axios.get("http://localhost:5000/api/dashboard/users");
                setUsers(res.data);
            } catch (err) {
                console.error("Fetch Users Error:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    return (
        <div className="fade-up">
            <Card noPadding>
                <div style={{ padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: `1px solid ${G.border}` }}>
                    <div>
                        <h3 style={{ fontFamily: font, fontWeight: 800, fontSize: 18, color: G.text }}>Registered Customers</h3>
                        <p style={{ fontSize: 13, color: G.muted, marginTop: 4 }}>Total of {users.length} active users on the platform</p>
                    </div>
                    <Btn small outline>Export CSV</Btn>
                </div>

                {loading ? (
                    <div style={{ padding: 40, textAlign: 'center' }}>Loading users...</div>
                ) : (
                    <Table
                        cols={["Username", "Email", "Joined Date", "Role"]}
                        accents={[G.grad1, G.grad2, G.grad3, G.grad4]}
                        rows={users.map(user => [
                            user.username,
                            user.email,
                            new Date(user.createdAt).toLocaleDateString("en-IN", { day: 'numeric', month: 'short', year: 'numeric' }),
                            <Badge color={user.role === 'admin' ? G.violet : G.teal} bg={user.role === 'admin' ? G.violetSoft : G.tealSoft}>
                                {user.role?.toUpperCase()}
                            </Badge>
                        ])}
                    />
                )}
            </Card>
        </div>
    );
};

export default ViewUsers;
