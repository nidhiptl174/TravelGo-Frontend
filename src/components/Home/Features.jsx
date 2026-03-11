import { motion } from "framer-motion";
import { FaTag, FaHeadset, FaHandshake, FaShieldAlt } from "react-icons/fa";
import "./Features.css";

const features = [
  {
    icon: <FaTag />,
    title: "Best Price Guarantee",
    desc: "Get the best deals with no hidden costs.",
    color: "#38bdf8",
  },
  {
    icon: <FaHeadset />,
    title: "24/7 Support",
    desc: "We're always here to help you anytime.",
    color: "#818cf8",
  },
  {
    icon: <FaHandshake />,
    title: "Trusted Partners",
    desc: "Verified hotels & airlines worldwide.",
    color: "#34d399",
  },
  {
    icon: <FaShieldAlt />,
    title: "Secure Booking",
    desc: "Fast, secure and simple booking process.",
    color: "#fbbf24",
  },
];

const Features = () => {
  return (
    <section className="features">
      <div className="features-container">
        {/* Background Decorative Elements */}
        <div className="features-glare features-glare-1"></div>
        <div className="features-glare features-glare-2"></div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="features-header"
        >
          <h2>Why Choose GoTrip?</h2>
          <p>Travel made easy, safe & memorable <span className="sparkle">✨</span></p>
        </motion.div>

        <div className="feature-grid">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="f-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="f-icon-wrapper" style={{ "--item-color": feature.color }}>
                <div className="f-icon-bg"></div>
                <span className="f-icon">{feature.icon}</span>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
              <div className="f-card-footer">
                <div className="f-dot"></div>
                <span>Learn More</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
