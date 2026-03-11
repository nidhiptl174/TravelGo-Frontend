import { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { FaStar, FaQuoteLeft, FaQuoteRight } from "react-icons/fa";
import "./Testimonials.css";

const Testimonials = () => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/reviews/approved");
        setReviews(res.data.slice(0, 3));
      } catch (error) {
        console.error("Error fetching testimonials:", error);
      }
    };
    fetchReviews();
  }, []);

  const displayReviews = reviews.length > 0 ? reviews : [
    { userName: "Rahul Sharma", rating: 5, comment: "GoTrip made my honeymoon trip to Bali unforgettable. Everything was perfectly planned!", packageName: "Bali Honeymoon" },
    { userName: "Ananya Patel", rating: 4, comment: "Smooth booking experience and great support. Loved the destination suggestions!", packageName: "Kerala Backwaters" },
    { userName: "Vikram Singh", rating: 5, comment: "Best travel website I've used so far. Affordable packages and amazing service.", packageName: "Dubai Special" }
  ];

  return (
    <section className="testimonials">
      <div className="testimonials-bg-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="testimonials-header"
      >
        <span className="sc-tagline">Testimonials</span>
        <h2>What Our Travelers Say</h2>
        <p>Real experiences from our global community of explorers</p>
      </motion.div>

      <div className="testimonial-grid">
        {displayReviews.map((review, i) => (
          <motion.div 
            className="t-card" 
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -10 }}
          >
            <div className="quote-icon-top">
              <FaQuoteLeft />
            </div>
            
            <div className="t-content">
              <p className="t-comment">{review.comment}</p>
            </div>

            <div className="t-footer">
              <div className="t-user">
                <div className="t-avatar">
                  {(review.userName || 'U').charAt(0).toUpperCase()}
                </div>
                <div className="t-user-info">
                  <h4>{review.userName}</h4>
                  <span className="t-package">{review.packageName}</span>
                </div>
              </div>
              <div className="t-rating">
                {[...Array(5)].map((_, index) => (
                  <FaStar key={index} className={index < (review.rating || 5) ? "star-active" : "star-inactive"} />
                ))}
              </div>
            </div>
            
            <div className="quote-icon-bottom">
              <FaQuoteRight />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
