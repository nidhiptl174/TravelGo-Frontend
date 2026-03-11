// import React, { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";
// import "./HotelDetail.css";

// Sample hotel data (in real app, fetch by ID from API)
// const HOTEL_DATA = {
//   1: {
//     id: 1,
//     name: "Taj Palace Dubai",
//     location: "Downtown Dubai, UAE",
//     address: "Sheikh Zayed Road, Business Bay, Dubai, UAE - 12345",
//     price: 25000,
//     rating: 4.9,
//     reviews: 1250,
//     category: "International",
//     type: "luxury",
//     description: "Experience unparalleled luxury at Taj Palace Dubai. Located in the heart of Dubai's Business Bay, our 5-star hotel offers breathtaking views of the city skyline and the iconic Burj Khalifa. Every room is a masterpiece of comfort and elegance, featuring premium amenities and world-class service.",
//     amenities: [
//       { icon: "🏊", name: "Infinity Pool", desc: "Rooftop pool with stunning views" },
//       { icon: "🧖", name: "Luxury Spa", desc: "Full-service spa with treatments" },
//       { icon: "🍽️", name: "Fine Dining", desc: "3 restaurants & 2 bars" },
//       { icon: "💪", name: "Fitness Center", desc: "24/7 state-of-the-art gym" },
//       { icon: "🚗", name: "Valet Parking", desc: "Complimentary valet service" },
//       { icon: "📶", name: "High-Speed WiFi", desc: "Free throughout hotel" },
//       { icon: "🛎️", name: "Concierge", desc: "24/7 personalized assistance" },
//       { icon: "🧺", name: "Laundry", desc: "Same-day dry cleaning" },
//     ],
//     rooms: [
//       { id: 1, type: "Deluxe Room", size: "42 sqm", bed: "King Bed", capacity: "2 Adults", price: 25000, amenities: ["City View", "WiFi", "Minibar", "Coffee Maker"] },
//       { id: 2, type: "Premium Suite", size: "65 sqm", bed: "King Bed + Sofa", capacity: "2 Adults + 1 Child", price: 38000, amenities: ["Burj View", "Living Area", "Bathtub", "Premium Toiletries"] },
//       { id: 3, type: "Executive Suite", size: "85 sqm", bed: "King Bed + Twin", capacity: "4 Adults", price: 52000, amenities: ["Corner Suite", "Dining Table", "Jacuzzi", "Butler Service"] },
//       { id: 4, type: "Presidential Suite", size: "120 sqm", bed: "2 King Beds", capacity: "6 Adults", price: 95000, amenities: ["Panoramic Views", "Private Pool", "Kitchen", "24/7 Butler"] },
//     ],
//     images: [
//       "/hotels/taj-dubai-1.jpg",
//       "/hotels/taj-dubai-2.jpg",
//       "/hotels/taj-dubai-3.jpg",
//       "/hotels/taj-dubai-4.jpg",
//       "/hotels/taj-dubai-5.jpg",
//     ],
//     nearbyAttractions: [
//       { name: "Burj Khalifa", distance: "2.5 km", time: "5 min drive" },
//       { name: "Dubai Mall", distance: "3 km", time: "7 min drive" },
//       { name: "Dubai Fountain", distance: "3 km", time: "7 min drive" },
//       { name: "Gold Souk", distance: "8 km", time: "15 min drive" },
//     ],
//     policies: {
//       checkIn: "3:00 PM",
//       checkOut: "12:00 PM",
//       cancellation: "Free cancellation up to 48 hours before check-in",
//       children: "Children under 12 stay free with existing bedding",
//       pets: "Pets not allowed",
//     },
//     reviewSummary: {
//       cleanliness: 4.9,
//       service: 4.9,
//       location: 4.8,
//       facilities: 4.9,
//       value: 4.7,
//     },
//     topReviews: [
//       { name: "Sarah Johnson", country: "USA", rating: 5, date: "Jan 2026", text: "Absolutely stunning hotel! The rooftop pool has incredible views of Burj Khalifa. Staff went above and beyond to make our anniversary special. The breakfast spread was amazing with cuisines from around the world. Highly recommend the spa - very relaxing!", avatar: "SJ" },
//       { name: "Rahul Mehta", country: "India", rating: 5, date: "Dec 2025", text: "Best hotel experience in Dubai! The concierge helped us book all our tours. Room was spacious and immaculate. Location is perfect - walking distance to metro and close to all major attractions. Will definitely return!", avatar: "RM" },
//       { name: "Emma Chen", country: "Singapore", rating: 4, date: "Dec 2025", text: "Beautiful hotel with excellent service. The only minor issue was the WiFi being slow at times, but everything else was perfect. Loved the fine dining restaurant on the top floor. Great value for money!", avatar: "EC" },
//     ],
//   },
//   // Fallback for other hotel IDs
//   default: {
//     id: 0,
//     name: "Luxury Hotel",
//     location: "Prime Location",
//     address: "Main Street, City",
//     price: 15000,
//     rating: 4.5,
//     reviews: 500,
//     category: "International",
//     type: "luxury",
//     description: "Experience comfort and luxury at our hotel.",
//     amenities: [
//       { icon: "🏊", name: "Pool", desc: "Outdoor swimming pool" },
//       { icon: "🍽️", name: "Restaurant", desc: "On-site dining" },
//       { icon: "📶", name: "WiFi", desc: "Free high-speed internet" },
//       { icon: "💪", name: "Gym", desc: "Fitness center" },
//     ],
//     rooms: [
//       { id: 1, type: "Standard Room", size: "35 sqm", bed: "Queen Bed", capacity: "2 Adults", price: 15000, amenities: ["WiFi", "AC", "TV", "Minibar"] },
//       { id: 2, type: "Deluxe Room", size: "50 sqm", bed: "King Bed", capacity: "2 Adults + 1 Child", price: 22000, amenities: ["WiFi", "AC", "TV", "Minibar", "Balcony"] },
//     ],
//     images: ["/hotels/placeholder.jpg"],
//     nearbyAttractions: [{ name: "City Center", distance: "1 km", time: "2 min drive" }],
//     policies: { checkIn: "2:00 PM", checkOut: "11:00 AM", cancellation: "Free cancellation 24 hours before", children: "Children allowed", pets: "No pets" },
//     reviewSummary: { cleanliness: 4.5, service: 4.5, location: 4.5, facilities: 4.5, value: 4.5 },
//     topReviews: [
//       { name: "Guest", country: "Unknown", rating: 4, date: "Recent", text: "Good hotel with nice amenities.", avatar: "G" },
//     ],
//   },
// };

// export default function HotelDetail() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [hotel, setHotel] = useState(null);
//   const [selectedImage, setSelectedImage] = useState(0);
//   const [selectedRoom, setSelectedRoom] = useState(null);
//   const [checkIn, setCheckIn] = useState("");
//   const [checkOut, setCheckOut] = useState("");
//   const [guests, setGuests] = useState({ adults: 2, children: 0, rooms: 1 });
//   const [activeTab, setActiveTab] = useState("overview");

//    // ✅ FETCH HOTEL FROM BACKEND
//   useEffect(() => {
//     const fetchHotel = async () => {
//       try {
//         const res = await axios.get(`http://localhost:5000/api/hotels/${id}`);
//         setHotel(res.data);
//         setSelectedRoom(res.data.rooms?.[0] || null);
//       } catch (error) {
//         console.error("Error fetching hotel:", error);
//       }
//     };

//     fetchHotel();
//   }, [id]);

// ✅ FETCH HOTEL FROM BACKEND
// useEffect(() => {
//   const fetchHotel = async () => {
//     try {
//       const res = await axios.get(`http://localhost:5000/api/hotels/${id}`);
//       setHotel(res.data);
//       setSelectedRoom(res.data.rooms?.[0] || null);
//     } catch (error) {
//       console.error("Error fetching hotel:", error);
//     }
//   };

//   fetchHotel();
// }, [id]);



// const handleBooking = () => {
//   if (!checkIn || !checkOut) {
//     alert("Please select check-in and check-out dates");
//     return;
//   }
//   navigate("/book-hotel", {
//     state: {
//       hotelId: hotel._id,
//       hotelName: hotel.name,
//       roomType: selectedRoom.type,
//       checkIn,
//       checkOut,
//       guests,
//       pricePerNight: selectedRoom.price,
//     },
//   });
// };


// const calculateNights = () => {
//   if (!checkIn || !checkOut) return 0;
//   const start = new Date(checkIn);
//   const end = new Date(checkOut);
//   const diff = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
//   return diff > 0 ? diff : 0;
// };

// const nights = calculateNights();
// const totalPrice = nights * selectedRoom.price * guests.rooms;

// return (
//   <div className="hotel-detail-page">

{/* BREADCRUMB */ }
{/* <div className="breadcrumb">
        <div className="container">
          <span onClick={() => navigate("/")}>Home</span>
          <span className="separator">›</span>
          <span onClick={() => navigate("/hotel")}>Hotel</span>
          <span className="separator">›</span>
          <span className="active">{hotel.name}</span>
        </div>
      </div> */}

{/* HERO / IMAGE GALLERY */ }
{/* <section className="hotel-gallery">
        <div className="container">
          <div className="gallery-grid">
            <div className="main-image">
              <div className="image-placeholder" style={{ background: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)` }}>
                <div className="image-overlay">
                  <span className="image-icon">🏨</span>
                  <span className="image-number">Image {selectedImage + 1}</span>
                </div>
              </div>
            </div>
            <div className="thumbnail-grid">
              {[0, 1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className={`thumbnail ${selectedImage === idx ? "active" : ""}`}
                  onClick={() => setSelectedImage(idx)}
                  style={{ background: `linear-gradient(${135 + idx * 20}deg, #${idx % 2 ? "667eea" : "f093fb"} 0%, #${idx % 2 ? "764ba2" : "f5576c"} 100%)` }}
                >
                  <div className="thumb-overlay">
                    <span className="thumb-icon">{["🏨", "🏊", "🍽️", "🛏️"][idx]}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="detail-layout"> */}

{/* LEFT: MAIN CONTENT */ }
{/* <div className="detail-main"> */ }

{/* HEADER */ }
{/* <div className="hotel-header">
              <div>
                <h1>{hotel.name}</h1>
                <div className="location-row">
                  <span className="location">📍 {hotel.location}</span>
                  <span className="category-badge">{hotel.type}</span>
                </div>
              </div>
              <div className="rating-box">
                <div className="rating-score">{hotel.rating}</div>
                <div className="rating-info">
                  <div className="stars">{"⭐".repeat(Math.floor(hotel.rating))}</div>
                  <span>{hotel.reviews.toLocaleString()} reviews</span>
                </div>
              </div>
            </div> */}

{/* TABS */ }
{/* <div className="detail-tabs">
              {["overview", "rooms", "amenities", "reviews", "location"].map((tab) => (
                <button
                  key={tab}
                  className={`tab ${activeTab === tab ? "active" : ""}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div> */}

{/* TAB CONTENT */ }
{/* <div className="tab-content"> */ }

{/* OVERVIEW */ }
{/* {activeTab === "overview" && (
                <div className="overview-section">
                  <h2>About This Hotel</h2>
                  <p className="description">{hotel.description}</p>
                  
                  <h3>Quick Facts</h3>
                  <div className="facts-grid">
                    <div className="fact-item">
                      <span className="fact-icon">🏨</span>
                      <div>
                        <strong>Hotel Type</strong>
                        <span>{hotel.type.charAt(0).toUpperCase() + hotel.type.slice(1)} Hotel</span>
                      </div>
                    </div>
                    <div className="fact-item">
                      <span className="fact-icon">📍</span>
                      <div>
                        <strong>Location</strong>
                        <span>{hotel.address}</span>
                      </div>
                    </div>
                    <div className="fact-item">
                      <span className="fact-icon">⏰</span>
                      <div>
                        <strong>Check-in / Check-out</strong>
                        <span>{hotel.policies.checkIn} / {hotel.policies.checkOut}</span>
                      </div>
                    </div>
                    <div className="fact-item">
                      <span className="fact-icon">🚫</span>
                      <div>
                        <strong>Cancellation</strong>
                        <span>{hotel.policies.cancellation}</span>
                      </div>
                    </div>
                  </div>

                  <h3>Hotel Policies</h3>
                  <ul className="policy-list">
                    <li>👶 <strong>Children:</strong> {hotel.policies.children}</li>
                    <li>🐕 <strong>Pets:</strong> {hotel.policies.pets}</li>
                    <li>💳 <strong>Payment:</strong> Cash, Credit Card, Debit Card accepted</li>
                    <li>🆔 <strong>ID Proof:</strong> Guests must present valid ID at check-in</li>
                  </ul>
                </div>
              )} */}

{/* ROOMS */ }
{/* {activeTab === "rooms" && (
                <div className="rooms-section">
                  <h2>Available Rooms</h2>
                  <div className="rooms-grid">
                    {hotel.rooms.map((room) => (
                      <div
                        key={room.id}
                        className={`room-card ${selectedRoom.id === room.id ? "selected" : ""}`}
                        onClick={() => setSelectedRoom(room)}
                      >
                        <div className="room-image" style={{ background: `linear-gradient(135deg, #${room.id % 2 ? "667eea" : "f093fb"} 0%, #${room.id % 2 ? "764ba2" : "f5576c"} 100%)` }}>
                          <span className="room-icon">🛏️</span>
                        </div>
                        <div className="room-details">
                          <h3>{room.type}</h3>
                          <div className="room-specs">
                            <span>📏 {room.size}</span>
                            <span>🛏️ {room.bed}</span>
                            <span>👥 {room.capacity}</span>
                          </div>
                          <div className="room-amenities">
                            {room.amenities.map((amenity, idx) => (
                              <span key={idx} className="amenity-tag">{amenity}</span>
                            ))}
                          </div>
                          <div className="room-footer">
                            <span className="room-price">₹{room.price.toLocaleString()} <small>/night</small></span>
                            <button className="select-room-btn">
                              {selectedRoom.id === room.id ? "✓ Selected" : "Select Room"}
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )} */}

{/* AMENITIES */ }
{/* {activeTab === "amenities" && (
                <div className="amenities-section">
                  <h2>Hotel Amenities</h2>
                  <div className="amenities-grid">
                    {hotel.amenities.map((amenity, idx) => (
                      <div key={idx} className="amenity-card">
                        <span className="amenity-icon">{amenity.icon}</span>
                        <div>
                          <strong>{amenity.name}</strong>
                          <span>{amenity.desc}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )} */}

{/* REVIEWS */ }
{/* {activeTab === "reviews" && (
                <div className="reviews-section">
                  <h2>Guest Reviews</h2>
                  
                  <div className="review-summary">
                    <div className="summary-score">
                      <div className="big-score">{hotel.rating}</div>
                      <div className="score-label">Excellent</div>
                      <div className="score-count">{hotel.reviews.toLocaleString()} reviews</div>
                    </div>
                    <div className="summary-bars">
                      {Object.entries(hotel.reviewSummary).map(([key, value]) => (
                        <div key={key} className="summary-row">
                          <span className="summary-label">{key.charAt(0).toUpperCase() + key.slice(1)}</span>
                          <div className="summary-bar">
                            <div className="summary-fill" style={{ width: `${(value / 5) * 100}%` }}></div>
                          </div>
                          <span className="summary-value">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="reviews-list">
                    {hotel.topReviews.map((review, idx) => (
                      <div key={idx} className="review-card">
                        <div className="review-header">
                          <div className="reviewer-info">
                            <div className="reviewer-avatar">{review.avatar}</div>
                            <div>
                              <strong>{review.name}</strong>
                              <span>{review.country} • {review.date}</span>
                            </div>
                          </div>
                          <div className="review-rating">{"⭐".repeat(review.rating)}</div>
                        </div>
                        <p className="review-text">{review.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )} */}

{/* LOCATION */ }
{/* {activeTab === "location" && (
                <div className="location-section">
                  <h2>Location & Nearby</h2>
                  <div className="address-box">
                    <span className="address-icon">📍</span>
                    <span>{hotel.address}</span>
                  </div>
                  
                  <div className="map-placeholder">
                    <div className="map-overlay">
                      <span className="map-icon">🗺️</span>
                      <span>Interactive Map</span>
                      <small>Map would load here in production</small>
                    </div>
                  </div>

                  <h3>Nearby Attractions</h3>
                  <div className="attractions-list">
                    {hotel.nearbyAttractions.map((attraction, idx) => (
                      <div key={idx} className="attraction-item">
                        <span className="attraction-icon">🏛️</span>
                        <div>
                          <strong>{attraction.name}</strong>
                          <span>{attraction.distance} • {attraction.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div> */}

{/* RIGHT: BOOKING WIDGET */ }
{/* <div className="detail-sidebar">
            <div className="booking-widget">
              <div className="widget-header">
                <span className="widget-price">₹{selectedRoom.price.toLocaleString()} <small>/night</small></span>
                <span className="widget-room">{selectedRoom.type}</span>
              </div>

              <div className="widget-form">
                <div className="form-group">
                  <label>Check-in</label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                  />
                </div>

                <div className="form-group">
                  <label>Check-out</label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    min={checkIn || new Date().toISOString().split("T")[0]}
                  />
                </div> */}

{/* <div className="form-group">
                  <label>Guests</label>
                  <div className="guests-controls">
                    <div className="guest-row">
                      <span>Adults</span>
                      <div className="counter">
                        <button onClick={() => setGuests({ ...guests, adults: Math.max(1, guests.adults - 1) })}>−</button>
                        <span>{guests.adults}</span>
                        <button onClick={() => setGuests({ ...guests, adults: guests.adults + 1 })}>+</button>
                      </div>
                    </div>
                    <div className="guest-row">
                      <span>Children</span>
                      <div className="counter">
                        <button onClick={() => setGuests({ ...guests, children: Math.max(0, guests.children - 1) })}>−</button>
                        <span>{guests.children}</span>
                        <button onClick={() => setGuests({ ...guests, children: guests.children + 1 })}>+</button>
                      </div>
                    </div>
                    <div className="guest-row">
                      <span>Rooms</span>
                      <div className="counter">
                        <button onClick={() => setGuests({ ...guests, rooms: Math.max(1, guests.rooms - 1) })}>−</button>
                        <span>{guests.rooms}</span>
                        <button onClick={() => setGuests({ ...guests, rooms: guests.rooms + 1 })}>+</button>
                      </div>
                    </div>
                  </div>
                </div> */}

{/* {nights > 0 && (
                  <div className="price-breakdown">
                    <div className="price-row">
                      <span>₹{selectedRoom.price.toLocaleString()} × {nights} night{nights > 1 ? "s" : ""} × {guests.rooms} room{guests.rooms > 1 ? "s" : ""}</span>
                      <span>₹{totalPrice.toLocaleString()}</span>
                    </div>
                    <div className="price-row">
                      <span>Taxes & Fees</span>
                      <span>₹{Math.round(totalPrice * 0.12).toLocaleString()}</span>
                    </div>
                    <div className="price-row total">
                      <span>Total</span>
                      <span>₹{Math.round(totalPrice * 1.12).toLocaleString()}</span>
                    </div>
                  </div>
                )}

                <button className="book-now-btn" onClick={handleBooking}>
                  Reserve Now
                </button>

                <div className="widget-benefits">
                  <div className="benefit-item">✓ Free cancellation</div>
                  <div className="benefit-item">✓ No payment needed today</div>
                  <div className="benefit-item">✓ Instant confirmation</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
} */}


// import React, { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";
// import "./HotelDetail.css";

// export default function HotelDetail() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [hotel, setHotel] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   const [selectedImage, setSelectedImage] = useState(0);
//   const [selectedRoom, setSelectedRoom] = useState(null);

//   const [checkIn, setCheckIn] = useState("");
//   const [checkOut, setCheckOut] = useState("");

//   const [guests, setGuests] = useState({
//     adults: 2,
//     children: 0,
//     rooms: 1,
//   });

//   const [activeTab, setActiveTab] = useState("overview");

// 🔥 FETCH HOTEL FROM BACKEND
// useEffect(() => {
//   const fetchHotel = async () => {
//     try {
//       const res = await axios.get(
//         `http://localhost:5000/api/hotels/${id}`
//       );
//       setHotel(res.data);
//       setSelectedRoom(res.data.rooms?.[0] || null);
//     } catch (err) {
//       setError("Failed to load hotel details");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   fetchHotel();
// }, [id]);

// 🔥 LOADING & ERROR HANDLING
// if (loading) return <div className="loading">Loading...</div>;
// if (error) return <div className="error">{error}</div>;
// if (!hotel || !selectedRoom)
//   return <div className="error">Hotel not found</div>;

// 🔥 DATE CALCULATION
// const calculateNights = () => {
//   if (!checkIn || !checkOut) return 0;
//   const start = new Date(checkIn);
//   const end = new Date(checkOut);
//   const diff = Math.ceil(
//     (end - start) / (1000 * 60 * 60 * 24)
//   );
//   return diff > 0 ? diff : 0;
// };

// const nights = calculateNights();
// const totalPrice =
//   nights * selectedRoom.price * guests.rooms;

// 🔥 BOOKING
// const handleBooking = () => {
//   if (!checkIn || !checkOut) {
//     alert("Select dates first");
//     return;
//   }

//   navigate("/book-hotel", {
//     state: {
//       hotelId: hotel._id,
//       hotelName: hotel.name,
//       roomType: selectedRoom.type,
//       checkIn,
//       checkOut,
//       guests,
//       pricePerNight: selectedRoom.price,
//     },
//   });
// };

// return (
//   <div className="hotel-detail-page">

{/* HEADER */ }
{/* <div className="breadcrumb">
        <span onClick={() => navigate("/")}>Home</span> ›
        <span onClick={() => navigate("/hotel")}> Hotel</span> ›
        <span>{hotel.name}</span>
      </div> */}

{/* IMAGE GALLERY */ }
{/* <div className="gallery">
        <img
          src={hotel.images?.[selectedImage]}
          alt="hotel"
          className="main-image"
        />

        <div className="thumbnails">
          {hotel.images?.map((img, index) => (
            <img
              key={index}
              src={img}
              alt="thumb"
              className={
                selectedImage === index
                  ? "thumb active"
                  : "thumb"
              }
              onClick={() => setSelectedImage(index)}
            />
          ))}
        </div>
      </div> */}

{/* HOTEL INFO */ }
{/* <div className="hotel-info">
        <h1>{hotel.name}</h1>
        <p>📍 {hotel.location}</p>
        <p>⭐ {hotel.rating} ({hotel.reviews} reviews)</p>
        <p>{hotel.description}</p>
      </div> */}

{/* TABS */ }
{/* <div className="tabs">
        {["overview", "rooms", "amenities", "reviews"].map(
          (tab) => (
            <button
              key={tab}
              className={
                activeTab === tab ? "active" : ""
              }
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          )
        )}
      </div> */}

{/* TAB CONTENT */ }
{/* <div className="tab-content">

        {activeTab === "rooms" && (
          <div className="rooms">
            {hotel.rooms?.map((room) => (
              <div
                key={room._id}
                className={
                  selectedRoom._id === room._id
                    ? "room selected"
                    : "room"
                }
                onClick={() => setSelectedRoom(room)}
              >
                <h3>{room.type}</h3>
                <p>{room.size}</p>
                <p>₹{room.price}/night</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === "amenities" && (
          <ul>
            {hotel.amenities?.map((item, i) => (
              <li key={i}>{item.name}</li>
            ))}
          </ul>
        )}

        {activeTab === "reviews" && (
          <div>
            {hotel.topReviews?.map((review, i) => (
              <div key={i} className="review">
                <strong>{review.name}</strong>
                <p>{review.text}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === "overview" && (
          <div>
            <p>{hotel.description}</p>
          </div>
        )}

      </div> */}

{/* BOOKING WIDGET */ }
{/* <div className="booking-widget">

        <h3>
          ₹{selectedRoom.price}/night
        </h3>

        <input
          type="date"
          value={checkIn}
          onChange={(e) =>
            setCheckIn(e.target.value)
          }
        />

        <input
          type="date"
          value={checkOut}
          onChange={(e) =>
            setCheckOut(e.target.value)
          }
        />

        {nights > 0 && (
          <div className="price-summary">
            <p>
              {nights} nights × ₹
              {selectedRoom.price}
            </p>
            <h4>Total: ₹{totalPrice}</h4>
          </div>
        )}

        <button onClick={handleBooking}>
          Reserve Now
        </button>
      </div>

    </div>
  );
} */}

import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./HotelDetail.css";
import AuthModal from "../auth/AuthModal";

const BASE_URL = "http://localhost:5000/";


export default function HotelDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedRoomIndex, setSelectedRoomIndex] = useState(0);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState({
    adults: 2,
    children: 0,
    rooms: 1,
  });
  const [showAuthModal, setShowAuthModal] = useState(false);

  // ===============================
  // IMAGE HELPER FUNCTION
  // ===============================
  const getImageUrl = (img) => {
    if (!img) return "https://via.placeholder.com/800x500";

    if (img.startsWith("http")) return img;

    if (img.startsWith("/"))
      return `${BASE_URL}${img.substring(1)}`;

    return `${BASE_URL}uploads/${img}`;
  };


  // ===============================
  // FETCH HOTEL
  // ===============================
  useEffect(() => {
    const fetchHotel = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/hotels/${id}`
        );
        setHotel(res.data);
      } catch (err) {
        console.error("Hotel fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchHotel();
  }, [id]);

  if (loading) return <div className="container">Loading...</div>;
  if (!hotel) return <div className="container">Hotel not found</div>;

  const selectedRoom =
    hotel.rooms && hotel.rooms.length > 0
      ? hotel.rooms[selectedRoomIndex]
      : null;

  // ===============================
  // CALCULATE PRICE
  // ===============================
  const nights =
    checkIn && checkOut
      ? Math.max(
        0,
        Math.ceil(
          (new Date(checkOut) - new Date(checkIn)) /
          (1000 * 60 * 60 * 24)
        )
      )
      : 0;

  const pricePerNight =
    selectedRoom?.price || hotel.price || 0;

  const totalPrice =
    nights * pricePerNight * (guests.rooms || 1);

  // ===============================
  // BOOK NOW
  // ===============================
  const handleBooking = () => {
    // 🔐 Check Auth
    const user = localStorage.getItem("currentUser");
    if (!user) {
      setShowAuthModal(true);
      return;
    }

    if (nights <= 0) {
      alert("Check-out must be after check-in");
      return;
    }

    const navigationState = {
      hotelId: hotel._id,
      hotelName: hotel.name,
      roomType: selectedRoom?.type || "Standard",
      checkIn,
      checkOut,
      guests,
      pricePerNight, // Ensure this is passed
      totalPrice,
    };

    console.log("✈️ Navigating to Book Hotel with state:", navigationState);

    navigate("/book-hotel", {
      state: navigationState
    });
  };

  //   navigate("/book-hotel", {
  //     state: {
  //       hotelId: hotel._id,
  //       hotelName: hotel.name,
  //       roomType: selectedRoom?.type || "Standard",
  //       checkIn,
  //       checkOut,
  //       guests,
  //       totalPrice,
  //     },
  //   });
  // };

  return (
    <div className="hotel-detail-page">
      {/* ================= BREADCRUMB ================= */}
      <div className="breadcrumb">
        <div className="container">
          <span onClick={() => navigate("/")}>Home</span>
          <span className="separator">›</span>
          <span onClick={() => navigate("/hotel")}>
            Hotels
          </span>
          <span className="separator">›</span>
          <span className="active">{hotel.name}</span>
        </div>
      </div>

      {/* ================= GALLERY ================= */}
      <div className="hotel-gallery">
        <div className="container">
          <div className="gallery-grid">

            {/* MAIN IMAGE */}
            <div className="main-image">
              <img
                src={
                  hotel.images?.length > 0
                    ? getImageUrl(hotel.images[selectedImageIndex])
                    : "https://via.placeholder.com/800x500"
                }

                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/800x500";
                }}
                alt={hotel.name}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "20px",
                }}
              />
            </div>

            {/* THUMBNAILS */}
            <div className="thumbnail-grid">
              {hotel.images?.slice(0, 4).map((img, i) => (
                <div
                  key={i}
                  className="thumbnail"
                  onClick={() => setSelectedImageIndex(i)}
                  style={{
                    cursor: "pointer",
                    border:
                      selectedImageIndex === i
                        ? "3px solid #007bff"
                        : "2px solid #ddd",
                    borderRadius: "6px",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={getImageUrl(img)}
                    alt="thumb"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
      {/* ================= DETAIL LAYOUT ================= */}
      <div className="container">
        <div className="detail-layout">
          {/* LEFT CONTENT */}
          <div>
            {/* HEADER */}
            <div className="hotel-header">
              <div>
                <h1>{hotel.name}</h1>
                <div className="location-row">
                  <span className="location">
                    📍 {hotel.location}
                  </span>
                  <span className="category-badge">
                    {hotel.category || "Luxury"}
                  </span>
                </div>
              </div>

              <div className="rating-box">
                <div className="rating-score">
                  {hotel.rating || 4.5}
                </div>
                <div className="rating-info">
                  <div className="stars">
                    ⭐⭐⭐⭐⭐
                  </div>
                  <span>
                    {hotel.reviews?.length || 0} reviews
                  </span>
                </div>
              </div>
            </div>

            {/* TABS */}
            <div className="detail-tabs">
              {["overview", "rooms", "amenities"].map(
                (tab) => (
                  <button
                    key={tab}
                    className={`tab ${activeTab === tab
                      ? "active"
                      : ""
                      }`}
                    onClick={() =>
                      setActiveTab(tab)
                    }
                  >
                    {tab}
                  </button>
                )
              )}
            </div>

            {/* TAB CONTENT */}
            <div className="tab-content">
              {activeTab === "overview" && (
                <div className="overview-section">
                  <h2>About this hotel</h2>
                  <p className="description">
                    {hotel.description}
                  </p>
                </div>
              )}

              {activeTab === "rooms" && (
                <div className="rooms-section">
                  <h2>Select Room</h2>
                  <div className="rooms-grid">
                    {hotel.rooms?.map(
                      (room, index) => (
                        <div
                          key={index}
                          className={`room-card ${selectedRoomIndex ===
                            index
                            ? "selected"
                            : ""
                            }`}
                          onClick={() =>
                            setSelectedRoomIndex(
                              index
                            )
                          }
                        >
                          <div className="room-image">
                            <span className="room-icon">
                              🛏️
                            </span>
                          </div>

                          <div className="room-details">
                            <h3>{room.type}</h3>
                            <div className="room-specs">
                              <span>
                                {room.size}
                              </span>
                              <span>
                                👥 {room.capacity}
                              </span>
                            </div>

                            <div className="room-footer">
                              <div className="room-price">
                                ₹{room.price}{" "}
                                <small>
                                  / night
                                </small>
                              </div>
                              <button className="select-room-btn">
                                Select
                              </button>
                            </div>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}

              {activeTab === "amenities" && (
                <div className="amenities-section">
                  <h2>Amenities</h2>
                  <div className="amenities-grid">
                    {hotel.amenities?.map(
                      (item, i) => (
                        <div
                          key={i}
                          className="amenity-card"
                        >
                          <span className="amenity-icon">
                            ✅
                          </span>
                          <div>
                            <strong>
                              {item}
                            </strong>
                            <span>
                              Available
                            </span>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT SIDEBAR */}
          <div className="detail-sidebar">
            <div className="booking-widget">
              <div className="widget-header">
                <div className="widget-price">
                  ₹{pricePerNight}{" "}
                  <small>/ night</small>
                </div>
                <div className="widget-room">
                  {selectedRoom?.type ||
                    "Standard Room"}
                </div>
              </div>

              <div className="widget-form">
                <div className="form-group">
                  <label>Check In</label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) =>
                      setCheckIn(
                        e.target.value
                      )
                    }
                  />
                </div>

                <div className="form-group">
                  <label>Check Out</label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) =>
                      setCheckOut(
                        e.target.value
                      )
                    }
                  />
                </div>

                {nights > 0 && (
                  <div className="price-breakdown">
                    <div className="price-row">
                      <span>
                        {nights} nights
                      </span>
                      <span>
                        ₹
                        {nights *
                          pricePerNight}
                      </span>
                    </div>

                    <div className="price-row total">
                      <span>Total</span>
                      <span>
                        ₹{totalPrice}
                      </span>
                    </div>
                  </div>
                )}

                <button
                  className="book-now-btn"
                  onClick={handleBooking}
                >
                  Reserve Now
                </button>

                <div className="widget-benefits">
                  <div className="benefit-item">
                    ✔ Free cancellation
                  </div>
                  <div className="benefit-item">
                    ✔ No hidden charges
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
    </div>
  );
}