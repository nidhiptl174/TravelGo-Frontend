import { motion } from "framer-motion";
import "./AboutUs.css";

const AboutUs = () => {
  return (
    <section className="about-parallax">
      <div className="parallax-overlay"></div>

      {/* Dynamic Background Accents */}
      <div className="about-bg-accent accent-1"></div>
      <div className="about-bg-accent accent-2"></div>

      <div className="about-container">
        {/* LEFT CONTENT */}
        <motion.div
          className="about-left"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="about-tag">About TravelGo</span>
          <h1>Designing Your <span>Unforgettable</span> Journeys</h1>
          <p>
            We create breathtaking travel experiences, connecting you to
            the world's most beautiful destinations with uncompromised comfort, safety, and a touch of luxury.
          </p>
          {/* <button className="about-glow-btn">Explore Our Story</button> */}
        </motion.div>

        {/* RIGHT SLIDER */}
        <motion.div
          className="about-slider"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="slider-track">
            <div className="about-card glass">
              <img src="/manali.jpg" alt="Adventure" />
              <div className="card-badge">Adventure Trips</div>
            </div>

            <div className="about-card glass">
              <img src="/goa.jpg" alt="Beaches" />
              <div className="card-badge">Luxury Beaches</div>
            </div>

            <div className="about-card glass">
              <img src="/rajasthan.jpg" alt="Culture" />
              <div className="card-badge">Cultural Tours</div>
            </div>

            <div className="about-card glass">
              <img src="/kashmir.jpg" alt="Mountains" />
              <div className="card-badge">Mountain Peaks</div>
            </div>

            {/* duplicate for seamless loop */}
            <div className="about-card glass">
              <img src="/manali.jpg" alt="Adventure" />
              <div className="card-badge">Adventure Trips</div>
            </div>
            <div className="about-card glass">
              <img src="/goa.jpg" alt="Beaches" />
              <div className="card-badge">Luxury Beaches</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;
