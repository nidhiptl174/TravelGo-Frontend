import { motion } from "framer-motion";
import {
  FaPlane, FaHotel, FaSuitcase, FaBus,
  FaShieldAlt, FaHeadset, FaTag, FaFileContract,
  FaMapMarkerAlt, FaPhoneAlt, FaEnvelope,
  FaGlobe, FaFacebookF, FaInstagram, FaTwitter, FaYoutube
} from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <footer className="footer">
      <div className="footer-glare footer-glare-1"></div>
      <div className="footer-glare footer-glare-2"></div>

      <motion.div
        className="footer-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Brand Section */}
        <motion.div className="footer-section brand-section" variants={itemVariants}>
          <h3 className="footer-brand">TravelGo<span>.</span></h3>
          <p className="brand-desc">
            Your global partner for unforgettable journeys. We bring the world closer to you with premium services and curated experiences.
          </p>
          <div className="social-links">
            <a href="#" className="social-link"><FaFacebookF /></a>
            <a href="#" className="social-link"><FaInstagram /></a>
            <a href="#" className="social-link"><FaTwitter /></a>
            <a href="#" className="social-link"><FaYoutube /></a>
          </div>
        </motion.div>

        {/* Services */}
        <motion.div className="footer-section" variants={itemVariants}>
          <h4 className="footer-title">Travel Services</h4>
          <ul className="footer-links">
            <li><FaPlane className="link-icon" /> Flight Booking</li>
            <li><FaHotel className="link-icon" /> Hotel Reservations</li>
            <li><FaSuitcase className="link-icon" /> Holiday Packages</li>
            <li><FaBus className="link-icon" /> Bus & Train Tickets</li>
          </ul>
        </motion.div>

        {/* Support */}
        <motion.div className="footer-section" variants={itemVariants}>
          <h4 className="footer-title">Travel Support</h4>
          <ul className="footer-links">
            <li><FaShieldAlt className="link-icon" /> Secure Payments</li>
            <li><FaHeadset className="link-icon" /> 24/7 Support</li>
            <li><FaTag className="link-icon" /> Price Guarantee</li>
            <li><FaFileContract className="link-icon" /> Easy Cancellation</li>
          </ul>
        </motion.div>

        {/* Contact info */}
        <motion.div className="footer-section" variants={itemVariants}>
          <h4 className="footer-title">Contact Us</h4>
          <ul className="contact-info">
            <li>
              <FaMapMarkerAlt className="info-icon" />
              <span>123 Skyline Tower, Mumbai, India</span>
            </li>
            <li>
              <FaPhoneAlt className="info-icon" />
              <span>+91 98765 43210</span>
            </li>
            <li>
              <FaEnvelope className="info-icon" />
              <span>support@travelgo.com</span>
            </li>
            <li>
              <FaGlobe className="info-icon" />
              <span>www.travelgo.com</span>
            </li>
          </ul>
        </motion.div>
      </motion.div>

      <div className="footer-divider"></div>

      <div className="footer-bottom">
        <p className="copyright-text">
          © {new Date().getFullYear()} TravelGo. Crafted with ❤️ for global explorers.
        </p>
        <div className="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Cookies</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
