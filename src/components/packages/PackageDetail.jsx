import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./PackageDetail.css";
import AuthModal from "../auth/AuthModal";

// Sample package data (in real app, fetch from API)
// const PACKAGE_DATA = {
// 1: {
//   id: 1,
//   name: "Abu-Dhabi",
//   duration: 5,
//   price: 55000,
//   originalPrice: 75000,
//   category: "International",
//   type: "city",
//   rating: 4.8,
//   reviews: 245,
//   location: "United Arab Emirates",
//   highlights: [
//     "Visit Sheikh Zayed Grand Mosque",
//     "Ferrari World Abu Dhabi",
//     "Louvre Abu Dhabi Museum",
//     "Desert Safari with BBQ Dinner",
//     "Yas Island & Warner Bros Park"
//   ],
//   images: [
//     "../public/Abu-Dhabi/img1.webp",
//     "../public/Abu-Dhabi/img2.webp",
//     "../public/Abu-Dhabi/img3.webp",
//     "../public/Abu-Dhabi/img4.webp",
//     "../public/Abu-Dhabi/img5.webp",
//     "../public/Abu-Dhabi/img6.avif",
//     "../public/Abu-Dhabi/img7.jpeg",
//     "../public/Abu-Dhabi/img8.jpg"
//   ],
//   itinerary: [
//     {
//       day: 1,
//       title: "Arrival & City Tour",
//       description: "Arrive at Abu Dhabi International Airport. Transfer to hotel. Evening Corniche walk and Marina Mall visit.",
//       meals: "Dinner",
//       activities: ["Airport pickup", "Hotel check-in", "City orientation tour"]
//     },
//     {
//       day: 2,
//       title: "Sheikh Zayed Mosque & Louvre",
//       description: "Visit the magnificent Sheikh Zayed Grand Mosque in the morning. Afternoon tour of Louvre Abu Dhabi.",
//       meals: "Breakfast, Lunch",
//       activities: ["Grand Mosque tour", "Louvre Museum", "Photo opportunities"]
//     },
//     {
//       day: 3,
//       title: "Desert Safari Adventure",
//       description: "Full day desert safari with dune bashing, camel riding, and traditional BBQ dinner under stars.",
//       meals: "Breakfast, Dinner",
//       activities: ["Dune bashing", "Camel riding", "Sandboarding", "BBQ dinner"]
//     },
//     {
//       day: 4,
//       title: "Yas Island Experience",
//       description: "Visit Ferrari World or Warner Bros theme park. Evening at Yas Marina Circuit.",
//       meals: "Breakfast",
//       activities: ["Theme park visit", "Yas Marina", "Shopping"]
//     },
//     {
//       day: 5,
//       title: "Departure",
//       description: "Free morning for last-minute shopping. Transfer to airport for departure.",
//       meals: "Breakfast",
//       activities: ["Shopping", "Airport transfer"]
//     }
//   ],
//   inclusions: [
//     "4 nights accommodation in 4-star hotel",
//     "Daily breakfast at hotel",
//     "Airport transfers (arrival & departure)",
//     "All tours and entrance fees as per itinerary",
//     "Desert safari with BBQ dinner",
//     "Professional English-speaking guide",
//     "All transportation in AC vehicle",
//     "Travel insurance"
//   ],
//   exclusions: [
//     "International airfare",
//     "Visa fees",
//     "Personal expenses",
//     "Lunch and dinner (except mentioned)",
//     "Optional activities",
//     "Tips and gratuities",
//     "Anything not mentioned in inclusions"
//   ],
//   amenities: ["WiFi", "Pool", "Spa", "Gym", "Restaurant", "Bar"],
//   bestTime: "November to March",
//   languages: "English, Arabic, Hindi",
//   groupSize: "2-15 people"
// }


function PackageDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [pkg, setPkg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState("inclusion");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [selectedDate, setSelectedDate] = useState("");
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isInWishlist, setIsInWishlist] = useState(false); // 🔥 track if current pkg is in wishlist

  // 🔥 Fetch Package by ID
  useEffect(() => {
    const fetchPackage = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/packages/${id}`
        );
        setPkg(res.data);

        // Check if in wishlist if logged in
        const token = localStorage.getItem("token");
        if (token) {
          const wishRes = await axios.get("http://localhost:5000/api/user/wishlist", {
            headers: { Authorization: `Bearer ${token}` }
          });
          const inWish = wishRes.data.some(item => item._id === id);
          setIsInWishlist(inWish);
        }

      } catch (err) {
        setError("Failed to load package");
      } finally {
        setLoading(false);
      }
    };

    fetchPackage();
  }, [id]);

  if (loading)
    return <h2 style={{ textAlign: "center" }}>Loading Package...</h2>;

  if (error)
    return <h2 style={{ textAlign: "center", color: "red" }}>{error}</h2>;

  if (!pkg)
    return <h2 style={{ textAlign: "center" }}>Package Not Found</h2>;

  const totalPrice = pkg.price * (adults + children * 0.7);

  const toggleWishlist = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login to use wishlist");
      navigate("/login");
      return;
    }

    try {
      if (isInWishlist) {
        await axios.delete(`http://localhost:5000/api/user/wishlist/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setIsInWishlist(false);
      } else {
        await axios.post(`http://localhost:5000/api/user/wishlist/${id}`, {}, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setIsInWishlist(true);
      }
    } catch (err) {
      console.error("Wishlist error:", err);
    }
  };

  const handleBooking = (e) => {
    e.preventDefault();

    // 🔐 Check Auth
    const user = localStorage.getItem("currentUser");
    if (!user) {
      setShowAuthModal(true);
      return;
    }

    // Navigate to booking/payment page
    navigate("/booking", {
      state: {
        packageId: pkg._id,
        packageName: pkg.name,
        adults,
        children,
        date: selectedDate,
        totalPrice,
      },
    });
  };

  return (
    <div className="package-detail-page">

      {/* Breadcrumb */}
      <div className="breadcrumb">
        <div className="container">
          <span onClick={() => navigate("/")}>Home</span>
          <span className="separator">›</span>
          <span onClick={() => navigate("/packages")}>Packages</span>
          <span className="separator">›</span>
          <span className="active">{pkg.name}</span>
        </div>
      </div>

      {/* Hero Section with Image Gallery */}
      <section className="detail-hero">
        <div className="container">
          <div className="hero-content">
            {/* Category */}
            {pkg?.category && (
              <div className="hero-badge">
                {pkg.category}
              </div>
            )}
            {/* Title */}
            <h1 className="package-title">
              {pkg?.name || "Package Name"}
            </h1>
            <div className="package-meta">
              {/* Location */}
              {pkg?.location && (
                <div className="meta-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  {pkg.location}
                </div>
              )}
              {/* Duration */}
              {pkg?.days && (
                <div className="meta-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                  {pkg.days} Days / {pkg.days - 1} Nights
                </div>
              )}
              {/* Rating */}
              {pkg?.rating && (
                <div className="meta-item rating">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                  </svg>
                  {pkg.rating} ({pkg.reviews || 0} reviews)
                </div>
              )}
            </div>
            
            {/* Wishlist Button */}
            <button 
              className={`detail-wishlist-btn ${isInWishlist ? 'active' : ''}`}
              onClick={toggleWishlist}
            >
              <svg viewBox="0 0 24 24" fill={isInWishlist ? "currentColor" : "none"}>
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.84-8.84 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
              {isInWishlist ? "Saved in Wishlist" : "Save to Wishlist"}
            </button>
          </div>

          {/* Image Gallery */}
          <div className="image-gallery">
            <div className="main-image">
              <img
                src={`http://localhost:5000${pkg.images?.[selectedImage]}`}
                alt={pkg.name}
              />
              <div className="image-overlay">
                <button className="gallery-btn">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                    <polyline points="21 15 16 10 5 21"></polyline>
                  </svg>
                  View All Photos
                </button>
              </div>
            </div>
            <div className="thumbnail-grid">
              {pkg.images?.map((img, index) => (
                <div
                  key={index}
                  className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img
                    src={`http://localhost:5000${img}`}
                    alt={`${pkg.name} view ${index + 1}`}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center',
                      display: 'block',
                      cursor: 'pointer',
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="detail-content">
        <div className="container">
          <div className="content-grid">

            {/* Left Column - Details */}
            <div className="left-column">

              {/* Highlights */}
              <div className="detail-card highlights-card">
                <h2 className="card-title">✨ Package Highlights</h2>
                <ul className="highlights-list">
                  {pkg.highlights?.map((highlight, index) => (
                    <li key={index}>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tabs */}
              <div className="detail-card">
                <div className="tabs-header">
                  <button
                    className={`tab ${activeTab === 'itinerary' ? 'active' : ''}`}
                    onClick={() => setActiveTab('itinerary')}
                  >
                    📅 Itinerary
                  </button>
                  <button
                    className={`tab ${activeTab === 'inclusions' ? 'active' : ''}`}
                    onClick={() => setActiveTab('inclusions')}
                  >
                    ✅ Inclusions
                  </button>
                  <button
                    className={`tab ${activeTab === 'info' ? 'active' : ''}`}
                    onClick={() => setActiveTab('info')}
                  >
                    ℹ️ Information
                  </button>
                </div>

                <div className="tab-content">

                  {/* Itinerary Tab */}
                  {activeTab === 'itinerary' && (
                    <div className="itinerary-section">
                      {pkg.itinerary?.map((day, index) => (
                        <div key={index} className="itinerary-day">
                          <div className="day-badge">Day {day.day}</div>
                          <div className="day-content">
                            <h3>{day.title}</h3>
                            <p className="day-description">{day.description}</p>
                            <div className="day-details">
                              <div className="detail-item">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                                  <polyline points="9 22 9 12 15 12 15 22"></polyline>
                                </svg>
                                <strong>Meals:</strong> {day.meals}
                              </div>
                              <div className="activities-list">
                                <strong>Activities:</strong>
                                {day.activities.map((activity, idx) => (
                                  <span key={idx} className="activity-tag">{activity}</span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Inclusions Tab */}
                  {activeTab === 'inclusions' && (
                    <div className="inclusions-section">
                      <div className="inclusion-block">
                        <h3 className="inclusion-title included">✅ Included in Package</h3>
                        <ul className="inclusion-list">
                          {pkg.inclusions?.map((item, index) => (
                            <li key={index}>
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <polyline points="20 6 9 17 4 12"></polyline>
                              </svg>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="inclusion-block">
                        <h3 className="inclusion-title excluded">❌ Not Included</h3>
                        <ul className="inclusion-list">
                          {pkg.exclusions?.map((item, index) => (
                            <li key={index}>
                              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                              </svg>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* Information Tab */}
                  {activeTab === 'info' && (
                    <div className="info-section">
                      <div className="info-grid">
                        <div className="info-item">
                          <h4>🌡️ Best Time to Visit</h4>
                          <p>{pkg.bestTime}</p>
                        </div>
                        <div className="info-item">
                          <h4>👥 Group Size</h4>
                          <p>{pkg.groupSize}</p>
                        </div>
                        <div className="info-item">
                          <h4>🗣️ Languages</h4>
                          <p>{pkg.languages}</p>
                        </div>
                        <div className="info-item">
                          <h4>🏨 Amenities</h4>
                          <div className="amenities-tags">
                            {pkg.amenities?.map((amenity, index) => (
                              <span key={index} className="amenity-tag">{amenity}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                </div>
              </div>

              {/* Reviews */}
              <div className="detail-card reviews-card">
                <h2 className="card-title">⭐ Customer Reviews</h2>
                <div className="reviews-summary">
                  <div className="rating-box">
                    <div className="big-rating">{pkg.rating}</div>
                    <div className="stars">⭐⭐⭐⭐⭐</div>
                    <div className="total-reviews">{pkg.reviews} reviews</div>
                  </div>
                  <div className="rating-bars">
                    <div className="rating-bar">
                      <span>5 ⭐</span>
                      <div className="bar"><div className="fill" style={{ width: '80%' }}></div></div>
                      <span>80%</span>
                    </div>
                    <div className="rating-bar">
                      <span>4 ⭐</span>
                      <div className="bar"><div className="fill" style={{ width: '15%' }}></div></div>
                      <span>15%</span>
                    </div>
                    <div className="rating-bar">
                      <span>3 ⭐</span>
                      <div className="bar"><div className="fill" style={{ width: '3%' }}></div></div>
                      <span>3%</span>
                    </div>
                    <div className="rating-bar">
                      <span>2 ⭐</span>
                      <div className="bar"><div className="fill" style={{ width: '1%' }}></div></div>
                      <span>1%</span>
                    </div>
                    <div className="rating-bar">
                      <span>1 ⭐</span>
                      <div className="bar"><div className="fill" style={{ width: '1%' }}></div></div>
                      <span>1%</span>
                    </div>
                  </div>
                </div>

                {/* <div className="reviews-list">
                  {REVIEWS.map(review => (
                    <div key={review.id} className="review-item">
                      <div className="review-header">
                        <img src={review.avatar} alt={review.name} className="review-avatar" />
                        <div className="review-info">
                          <h4>{review.name}</h4>
                          <div className="review-meta">
                            <span className="review-stars">{'⭐'.repeat(review.rating)}</span>
                            <span className="review-date">{review.date}</span>
                          </div>
                        </div>
                      </div>
                      <p className="review-comment">{review.comment}</p>
                      <button className="helpful-btn">
                        👍 Helpful ({review.helpful})
                      </button>
                    </div>
                  ))}
                </div> */}
              </div>

            </div>

            {/* Right Column - Booking Form */}
            <div className="right-column">
              <div className="booking-card sticky">
                <div className="price-section">
                  <div className="price-row">
                    <span className="original-price">
                      ₹{pkg.originalPrice?.toLocaleString() || pkg.price?.toLocaleString()}
                    </span>
                    {/* <span className="original-price">₹{pkg.originalPrice.toLocaleString()}</span> */}
                    {pkg.originalPrice && (
                      <span className="discount-badge">
                        {Math.round((1 - pkg.price / pkg.originalPrice) * 100)}% OFF
                      </span>
                    )}
                  </div>
                  <div className="current-price">₹{pkg.price.toLocaleString()}</div>
                  <div className="price-note">per person</div>
                </div>

                <form className="booking-form" onSubmit={handleBooking}>
                  <div className="form-group">
                    <label>📅 Select Date</label>
                    <input
                      type="date"
                      required
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>

                  <div className="form-group">
                    <label>👨‍👩‍👧‍👦 Travelers</label>
                    <div className="travelers-selector">
                      <div className="traveler-item">
                        <span>Adults</span>
                        <div className="counter">
                          <button type="button" onClick={() => setAdults(Math.max(1, adults - 1))}>-</button>
                          <span>{adults}</span>
                          <button type="button" onClick={() => setAdults(adults + 1)}>+</button>
                        </div>
                      </div>
                      <div className="traveler-item">
                        <span>Children (2-12 yrs)</span>
                        <div className="counter">
                          <button type="button" onClick={() => setChildren(Math.max(0, children - 1))}>-</button>
                          <span>{children}</span>
                          <button type="button" onClick={() => setChildren(children + 1)}>+</button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="price-breakdown">
                    <div className="breakdown-row">
                      <span>Adults × {adults}</span>
                      <span>₹{(pkg.price * adults).toLocaleString()}</span>
                    </div>
                    {children > 0 && (
                      <div className="breakdown-row">
                        <span>Children × {children}</span>
                        <span>₹{(pkg.price * children * 0.7).toLocaleString()}</span>
                      </div>
                    )}
                    <div className="breakdown-row total">
                      <strong>Total Amount</strong>
                      <strong>₹{totalPrice.toLocaleString()}</strong>
                    </div>
                  </div>

                  <button type="submit" className="booking">
                    Book Now
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </button>
                </form>

                <div className="booking-features">
                  <div className="feature">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    Instant Confirmation
                  </div>
                  <div className="feature">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    Free Cancellation
                  </div>
                  <div className="feature">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    24/7 Support
                  </div>
                </div>

                <div className="contact-card">
                  <h4>Need Help?</h4>
                  <p>Our travel experts are here to assist you</p>
                  <a href="tel:+911234567890" className="contact-btn">
                    📞 Call: +91 123 456 7890
                  </a>
                  <a href="mailto:support@travel.com" className="contact-btn">
                    ✉️ Email: support@travel.com
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Back Button */}
      <div className="back-section">
        <button className="back-btn" onClick={() => navigate("/packages")}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Back to Packages
        </button>
      </div>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
    </div>
  );
}

export default PackageDetail;