import React, { useState, useEffect } from "react";
import axios from "axios";
import { G, font, bodyFont, titleFont, Icon, Card, Badge, Table } from "./shared";

const ViewMessages = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchMessages();
    }, []);

    const fetchMessages = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/contact");
            setMessages(res.data);
        } catch (err) {
            console.error("Error fetching messages:", err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div style={{ padding: 40, fontFamily: font, color: G.muted }}>Loading Inquiries...</div>;

    return (
        <div className="fade-up">
            <div style={{ marginBottom: 32 }}>
                <h2 style={{ fontFamily: titleFont, fontSize: 42, color: G.text, margin: 0 }}>Customer Inquiries</h2>
                <p style={{ fontFamily: bodyFont, color: G.muted, fontSize: 16, marginTop: 4 }}>
                    Review and manage messages sent from the contact page.
                </p>
            </div>

            <Card noPadding>
                <Table
                    cols={["Customer", "Subject", "Message", "Date", "Status"]}
                    rows={messages.map((m) => [
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <span style={{ fontWeight: 700, color: G.text }}>{m.name}</span>
                            <span style={{ fontSize: 12, color: G.muted }}>{m.email}</span>
                            {m.phone && <span style={{ fontSize: 11, color: G.slate }}>{m.phone}</span>}
                        </div>,
                        <span style={{ fontWeight: 600, color: G.text }}>{m.subject}</span>,
                        <div style={{ maxWidth: 400, whiteSpace: 'normal', fontSize: 13, color: G.body, lineHeight: 1.5, padding: '8px 0' }}>
                            {m.message}
                        </div>,
                        <span style={{ fontSize: 12, color: G.muted }}>
                            {new Date(m.createdAt).toLocaleDateString("en-US", {
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                            })}
                        </span>,
                        <Badge
                            color={m.status === 'new' ? G.sky : G.slate}
                            bg={m.status === 'new' ? G.skySoft : G.bg}
                        >
                            {m.status}
                        </Badge>
                    ])}
                />
            </Card>
        </div>
    );
};

export default ViewMessages;
