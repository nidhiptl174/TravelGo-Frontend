import { useState, useEffect } from "react";
import axios from "axios";
import "./PublicOffers.css";

const PublicOffers = () => {
    const [offers, setOffers] = useState([]);

    useEffect(() => {
        const fetchOffers = async () => {
            try {
                const res = await axios.get("http://localhost:5000/api/offers");
                setOffers(res.data.filter(o => o.isActive).slice(0, 4));
            } catch (error) {
                console.error("Error fetching public offers:", error);
            }
        };
        fetchOffers();
    }, []);

    if (offers.length === 0) return null;

    return (
        <section className="public-offers">
            <div className="offers-header">
                <h2>Exclusive Offers & Deals</h2>
                <p>Save big on your next adventure with TravelGo</p>
            </div>

            <div className="offers-grid">
                {offers.map((offer) => (
                    <div className="offer-card" key={offer._id}>
                        <div className="offer-badge">
                            {offer.discountType === "percentage" ? `${offer.discountValue}% OFF` : `₹${offer.discountValue} OFF`}
                        </div>
                        <div className="offer-content">
                            <h3>{offer.title}</h3>
                            <p>{offer.description || offer.category}</p>

                            <div className="offer-details">
                                <span className="min-booking">Min booking: ₹{offer.minBookingAmount || 0}</span>
                                <span className="expiry">Expires: {new Date(offer.expiryDate).toLocaleDateString()}</span>
                            </div>

                            <div className="promo-code-box">
                                <span className="promo-text">Use Code:</span>
                                <span className="promo-code">{offer.promoCode}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default PublicOffers;
