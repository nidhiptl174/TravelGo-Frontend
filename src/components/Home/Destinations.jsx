import { motion } from "framer-motion";
import { FaClock, FaMapMarkerAlt, FaStar } from "react-icons/fa";
import "./Destinations.css";

const destinations = [
  {
    id: 1,
    name: "Paris",
    location: "France",
    duration: "5 Days / 4 Nights",
    price: "₹89,999",
    image: "/paris.jpg",
    rating: 4.8,
  },
  {
    id: 2,
    name: "Bali",
    location: "Indonesia",
    duration: "6 Days / 5 Nights",
    price: "₹59,999",
    image: "/bali.jpg",
    rating: 4.9,
  },
  {
    id: 3,
    name: "Maldives",
    location: "South Asia",
    duration: "4 Days / 3 Nights",
    price: "₹79,999",
    image: "/mal-dives.jpg",
    rating: 5.0,
  },
  {
    id: 4,
    name: "Dubai",
    location: "UAE",
    duration: "5 Days / 4 Nights",
    price: "₹65,999",
    image: "/dubai.jpg",
    rating: 4.7,
  },
  {
    id: 5,
    name: "Japan",
    location: "East Asia",
    duration: "7 Days / 6 Nights",
    price: "₹1,29,999",
    image: "/japan.jpg",
    rating: 4.9,
  },
  {
    id: 6,
    name: "Italy",
    location: "Europe",
    duration: "6 Days / 5 Nights",
    price: "₹95,999",
    image: "/italy.jpg",
    rating: 4.8,
  },
];

const Destinations = () => {
  return (
    <section className="destinations" id="destinations">
      <div className="destinations-container">
        {/* Background Decorative Elements */}
        <div className="bg-glare glare-1"></div>
        <div className="bg-glare glare-2"></div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="destinations-header"
        >
          <span className="tagline">Explore the World</span>
          <h2>Popular Destinations</h2>
          <p className="subtitle">
            Places that make your heart smile <span className="heart">❤️</span>
          </p>
        </motion.div>

        <div className="destination-grid">
          {destinations.map((dest, index) => (
            <motion.div
              key={dest.id}
              className="dest-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -15 }}
            >
              <div className="dest-image">
                <img src={dest.image} alt={dest.name} />
                <div className="dest-overlay">
                  <div className="rating-tag">
                    <FaStar className="star-icon" />
                    <span>{dest.rating}</span>
                  </div>
                  <button className="explore-btn">Explore Now</button>
                </div>
              </div>

              <div className="dest-info">
                <div className="dest-meta">
                  <span className="dest-location">
                    <FaMapMarkerAlt className="icon" /> {dest.location}
                  </span>
                  <span className="dest-duration">
                    <FaClock className="icon" /> {dest.duration}
                  </span>
                </div>
                <h3>{dest.name}</h3>
                <div className="dest-footer">
                  <div className="price-tag">
                    <span className="from">from</span>
                    <span className="price-value">{dest.price}</span>
                  </div>
                  <div className="per-person">/ person</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;
