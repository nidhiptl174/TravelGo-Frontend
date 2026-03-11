import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
   const navigate = useNavigate();
  return (
    <section className="hero">
      <video
        className="hero-video"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="../../../public/video/v3.mp4" type="video/mp4" />
      </video>

      <div className="hero-overlay">
        <h1>
          Unlock Your <span>Travel Dreams</span>
        </h1>
        <p>Explore the world with TravelGo</p>
         <button
          className="explore-btn"
          onClick={() => navigate("/packages")}
        >
          Explore Now
        </button>
      </div>
    </section>
  );
};

export default Home;
