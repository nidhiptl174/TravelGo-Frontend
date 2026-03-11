// import React, { useState } from "react";
// import axios from "axios";

// const AddHotel = () => {
//   const [hotel, setHotel] = useState({
//     name: "",
//     location: "",
//     address: "",
//     price: "",
//     rating: "",
//     reviews: "",
//     category: "",
//     type: "",
//     description: "",
//     checkIn: "",
//     checkOut: "",
//     cancellation: "",
//     children: "",
//     pets: "",
//     amenities: "",
//     images: [],   // 🔥 now array for files
//     rooms: "",
//     nearbyAttractions: "",
//   });

//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setHotel({ ...hotel, [e.target.name]: e.target.value });
//   };

//   // 🔥 Handle file upload
//   const handleImageChange = (e) => {
//     setHotel({ ...hotel, images: e.target.files });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       let parsedRooms = [];
//       let parsedAttractions = [];

//       if (hotel.rooms.trim() !== "") {
//         try {
//           parsedRooms = JSON.parse(hotel.rooms);
//         } catch {
//           alert("Invalid Rooms JSON format ❌");
//           setLoading(false);
//           return;
//         }
//       }

//       if (hotel.nearbyAttractions.trim() !== "") {
//         try {
//           parsedAttractions = JSON.parse(hotel.nearbyAttractions);
//         } catch {
//           alert("Invalid Nearby Attractions JSON format ❌");
//           setLoading(false);
//           return;
//         }
//       }

//       // 🔥 FormData for image upload
//       const formData = new FormData();

//       formData.append("name", hotel.name);
//       formData.append("location", hotel.location);
//       formData.append("address", hotel.address);
//       formData.append("price", hotel.price);
//       formData.append("rating", hotel.rating);
//       formData.append("reviews", hotel.reviews);
//       formData.append("category", hotel.category);
//       formData.append("type", hotel.type);
//       formData.append("description", hotel.description);
//       formData.append("checkIn", hotel.checkIn);
//       formData.append("checkOut", hotel.checkOut);
//       formData.append("cancellation", hotel.cancellation);
//       formData.append("children", hotel.children);
//       formData.append("pets", hotel.pets);
//       formData.append("amenities", hotel.amenities);
//       formData.append("rooms", JSON.stringify(parsedRooms));
//       formData.append("nearbyAttractions", JSON.stringify(parsedAttractions));

//       // 🔥 append images
//       for (let i = 0; i < hotel.images.length; i++) {
//         formData.append("images", hotel.images[i]);
//       }

//       await axios.post("http://localhost:5000/api/hotels", formData, {
//         headers: {
//           "Content-Type": "multipart/form-data",
//         },
//       });

//       alert("Hotel Added Successfully 🎉");

//       setHotel({
//         name: "",
//         location: "",
//         address: "",
//         price: "",
//         rating: "",
//         reviews: "",
//         category: "",
//         type: "",
//         description: "",
//         checkIn: "",
//         checkOut: "",
//         cancellation: "",
//         children: "",
//         pets: "",
//         amenities: "",
//         images: [],
//         rooms: "",
//         nearbyAttractions: "",
//       });

//     } catch (error) {
//       console.error(error.response?.data || error.message);
//       alert("Server Error ❌ Check backend.");
//     }

//     setLoading(false);
//   };

//   return (
//     <div className="form-container">
//       <h2>Add Hotel</h2>

//       <form onSubmit={handleSubmit} encType="multipart/form-data">

//         <input name="name" placeholder="Hotel Name" value={hotel.name} onChange={handleChange} required />
//         <input name="location" placeholder="Location" value={hotel.location} onChange={handleChange} />
//         <input name="address" placeholder="Address" value={hotel.address} onChange={handleChange} />
//         <input type="number" name="price" placeholder="Base Price" value={hotel.price} onChange={handleChange} />
//         <input type="number" step="0.1" name="rating" placeholder="Rating" value={hotel.rating} onChange={handleChange} />
//         <input type="number" name="reviews" placeholder="Reviews" value={hotel.reviews} onChange={handleChange} />
//         <input name="category" placeholder="Category" value={hotel.category} onChange={handleChange} />
//         <input name="type" placeholder="Type" value={hotel.type} onChange={handleChange} />
//         <textarea name="description" placeholder="Description" value={hotel.description} onChange={handleChange} />

//         <h4>Policies</h4>
//         <input name="checkIn" placeholder="Check-In" value={hotel.checkIn} onChange={handleChange} />
//         <input name="checkOut" placeholder="Check-Out" value={hotel.checkOut} onChange={handleChange} />
//         <input name="cancellation" placeholder="Cancellation" value={hotel.cancellation} onChange={handleChange} />
//         <input name="children" placeholder="Children Policy" value={hotel.children} onChange={handleChange} />
//         <input name="pets" placeholder="Pets Policy" value={hotel.pets} onChange={handleChange} />

//         <h4>Amenities</h4>
//         <input name="amenities" placeholder="Pool,Gym,Spa" value={hotel.amenities} onChange={handleChange} />

//         <h4>Upload Images</h4>
//         <input type="file" multiple onChange={handleImageChange} />

//         <h4>Rooms (JSON Format)</h4>
//         <textarea
//           name="rooms"
//           placeholder='[{"type":"Deluxe","price":5000,"capacity":2}]'
//           value={hotel.rooms}
//           onChange={handleChange}
//         />

//         <h4>Nearby Attractions (JSON Format)</h4>
//         <textarea
//           name="nearbyAttractions"
//           placeholder='[{"name":"Taj Mahal","distance":"2km"}]'
//           value={hotel.nearbyAttractions}
//           onChange={handleChange}
//         />

//         <button type="submit" disabled={loading}>
//           {loading ? "Adding..." : "Add Hotel"}
//         </button>

//       </form>
//     </div>
//   );
// };

// export default AddHotel;

import React, { useState } from "react";
import axios from "axios";

const AddHotel = () => {
  const [hotel, setHotel] = useState({
    name: "",
    location: "",
    address: "",
    price: "",
    rating: "",
    reviews: "",
    category: "",
    type: "",
    description: "",
    checkIn: "",
    checkOut: "",
    cancellation: "",
    children: "",
    pets: "",
    amenities: "",
    images: [],
    rooms: "",
    nearbyAttractions: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setHotel({ ...hotel, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setHotel({ ...hotel, images: e.target.files });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let parsedRooms = [];
      let parsedAttractions = [];

      if (hotel.rooms.trim() !== "") {
        try {
          parsedRooms = JSON.parse(hotel.rooms);
        } catch {
          alert("Invalid Rooms JSON format ❌");
          setLoading(false);
          return;
        }
      }

      if (hotel.nearbyAttractions.trim() !== "") {
        try {
          parsedAttractions = JSON.parse(hotel.nearbyAttractions);
        } catch {
          alert("Invalid Nearby Attractions JSON format ❌");
          setLoading(false);
          return;
        }
      }

      const formData = new FormData();

      Object.keys(hotel).forEach((key) => {
        if (key !== "images" && key !== "rooms" && key !== "nearbyAttractions") {
          formData.append(key, hotel[key]);
        }
      });

      formData.append("rooms", JSON.stringify(parsedRooms));
      formData.append("nearbyAttractions", JSON.stringify(parsedAttractions));

      for (let i = 0; i < hotel.images.length; i++) {
        formData.append("images", hotel.images[i]);
      }

      await axios.post("http://localhost:5000/api/hotels", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Hotel Added Successfully 🎉");

      setHotel({
        name: "",
        location: "",
        address: "",
        price: "",
        rating: "",
        reviews: "",
        category: "",
        type: "",
        description: "",
        checkIn: "",
        checkOut: "",
        cancellation: "",
        children: "",
        pets: "",
        amenities: "",
        images: [],
        rooms: "",
        nearbyAttractions: "",
      });

    } catch {
      alert("Server Error ❌");
    }

    setLoading(false);
  };

  return (
    <>
      <style>{`
        .hotel-page {
          min-height: 100vh;
          padding: 40px 20px;
          background: linear-gradient(135deg, #e0f2fe, #ffffff);
          display: flex;
          justify-content: center;
        }

        .hotel-card {
          width: 100%;
          max-width: 1100px;
          background: white;
          padding: 40px;
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.08);
        }

        .hotel-header {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 30px;
        }

        .hotel-icon {
          width: 55px;
          height: 55px;
          border-radius: 16px;
          background: linear-gradient(135deg, #38bdf8, #0ea5e9);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          color: white;
        }

        .hotel-header h2 {
          margin: 0;
          font-weight: 700;
          color: #0f172a;
        }

        .hotel-header p {
          margin: 0;
          font-size: 13px;
          color: #64748b;
        }

        .hotel-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
          margin-bottom: 20px;
        }

        input, textarea {
          padding: 12px 14px;
          border-radius: 10px;
          border: 1px solid #cbd5e1;
          font-size: 14px;
          transition: 0.3s ease;
        }

        input:focus, textarea:focus {
          border-color: #373737;
          box-shadow: 0 0 0 3px rgba(56,189,248,0.2);
          outline: none;
        }

        textarea {
          resize: vertical;
          min-height: 90px;
          margin-bottom: 20px;
        }

        .full-width {
          width: 100%;
        }

        h4 {
          margin-top: 20px;
          margin-bottom: 10px;
          color: #000000;
          font-weight: 600;
        }

        .upload-box {
          border: 2px dashed #bae6fd;
          padding: 30px;
          border-radius: 12px;
          text-align: center;
          margin-bottom: 20px;
          background: #f0f9ff;
        }

        .submit-btn {
          width: 100%;
          padding: 14px;
          border-radius: 12px;
          border: none;
          background: linear-gradient(135deg, #1fb3f3, #0e32e9);
          color: white;
          font-weight: 600;
          cursor: pointer;
          transition: 0.3s ease;
        }

        .submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 25px rgba(14,165,233,0.3);
        }

        @media (max-width: 768px) {
          .hotel-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="hotel-page">
        <div className="hotel-card">

          <div className="hotel-header">
            <div className="hotel-icon">🏨</div>
            <div>
              <h2>Add New Hotel</h2>
              <p>Fill in details to create a new hotel record.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} encType="multipart/form-data">

            <div className="hotel-grid">
              <input name="name" placeholder="Hotel Name" value={hotel.name} onChange={handleChange} required />
              <input name="location" placeholder="Location" value={hotel.location} onChange={handleChange} />
              <input name="address" placeholder="Address" value={hotel.address} onChange={handleChange} />
              <input type="number" name="price" placeholder="Base Price" value={hotel.price} onChange={handleChange} />
              <input type="number" step="0.1" name="rating" placeholder="Rating" value={hotel.rating} onChange={handleChange} />
              <input type="number" name="reviews" placeholder="Reviews" value={hotel.reviews} onChange={handleChange} />
              <input name="category" placeholder="Category" value={hotel.category} onChange={handleChange} />
              <input name="type" placeholder="Type" value={hotel.type} onChange={handleChange} />
            </div>

            <textarea className="full-width" name="description"
              placeholder="Hotel Description"
              value={hotel.description}
              onChange={handleChange}
            />

            <h4>Policies</h4>
            <div className="hotel-grid">
              <input name="checkIn" placeholder="Check-In" value={hotel.checkIn} onChange={handleChange} />
              <input name="checkOut" placeholder="Check-Out" value={hotel.checkOut} onChange={handleChange} />
              <input name="cancellation" placeholder="Cancellation Policy" value={hotel.cancellation} onChange={handleChange} />
              <input name="children" placeholder="Children Policy" value={hotel.children} onChange={handleChange} />
              <input name="pets" placeholder="Pets Policy" value={hotel.pets} onChange={handleChange} />
            </div>

            <h4>Amenities</h4>
            <input className="full-width" name="amenities"
              placeholder="Pool, Gym, Spa"
              value={hotel.amenities}
              onChange={handleChange}
            />

            <h4>Upload Images</h4>
            <div className="upload-box">
              <input type="file" multiple onChange={handleImageChange} />
            </div>

            <h4>Rooms (JSON Format)</h4>
            <textarea className="full-width" name="rooms"
              placeholder='[{"type":"Deluxe","price":5000,"capacity":2}]'
              value={hotel.rooms}
              onChange={handleChange}
            />

            <h4>Nearby Attractions (JSON Format)</h4>
            <textarea className="full-width" name="nearbyAttractions"
              placeholder='[{"name":"Taj Mahal","distance":"2km"}]'
              value={hotel.nearbyAttractions}
              onChange={handleChange}
            />

            <button type="submit" disabled={loading} className="submit-btn">
              {loading ? "Adding..." : "Add Hotel"}
            </button>

          </form>
        </div>
      </div>
    </>
  );
};

export default AddHotel;