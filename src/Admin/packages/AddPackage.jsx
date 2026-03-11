import React, { useState } from "react";
import axios from "axios";

const AddPackage = () => {
  const [pkg, setPkg] = useState({
    name: "",
    location: "",
    price: "",
    originalPrice: "",
    days: "",
    category: "",
    type: "",
    description: "",
    highlights: "",
    inclusions: "",
    exclusions: "",
    bestTime: "",
    groupSize: "",
    languages: "",
    amenities: "",
    images: []
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setPkg({ ...pkg, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setPkg({ ...pkg, images: e.target.files });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();

      Object.keys(pkg).forEach((key) => {
        if (key !== "images") {
          formData.append(key, pkg[key]);
        }
      });

      for (let i = 0; i < pkg.images.length; i++) {
        formData.append("images", pkg.images[i]);
      }

      await axios.post("http://localhost:5000/api/packages", formData,
        //    {
        //   headers: { "Content-Type": "multipart/form-data" },
        // }
      );

      alert("Package Added Successfully 🎉");

      setPkg({
        name: "",
        location: "",
        price: "",
        originalPrice: "",
        days: "",
        category: "",
        type: "",
        description: "",
        highlights: "",
        inclusions: "",
        exclusions: "",
        bestTime: "",
        groupSize: "",
        languages: "",
        amenities: "",
        images: []
      });

    } catch {
      alert("Server Error ❌");
    }

    setLoading(false);
  };

  return (
    <>
      <style>{`
        .package-page {
         padding: 40px 20px;
         background: linear-gradient(135deg, #ede9fe, #ffffff);
         display: flex;
         justify-content: center;
         align-items: flex-start;
         min-height: 100%; /* Changed from 100vh to 100% */
         height:auto;
        }

        .package-card {
          width: 100%;
          max-width: 1100px;
          background: white;
          padding: 40px;
          border-radius: 12px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.08);
          overflow: auto;
          height: auto;
        }

        .package-header {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 30px;
        }

        .package-icon {
          width: 55px;
          height: 55px;
          border-radius: 16px;
          background: linear-gradient(135deg, #7c3aed, #4f46e5);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 22px;
          color: white;
        }

        .package-header h2 {
          margin: 0;
          font-weight: 700;
          color: #111827;
        }

        .package-header p {
          margin: 0;
          font-size: 13px;
          color: #6b7280;
        }

        .package-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
          margin-bottom: 20px;
        }

        input, textarea {
          padding: 12px 14px;
          border-radius: 10px;
          border: 1px solid #d1d5db;
          font-size: 14px;
          transition: 0.3s ease;
        }

        input:focus, textarea:focus {
          border-color: #6366f1;
          box-shadow: 0 0 0 3px rgba(99,102,241,0.2);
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
          color: #374151;
          font-weight: 600;
        }

        .upload-box {
          border: 2px dashed #c4b5fd;
          padding: 30px;
          border-radius: 12px;
          text-align: center;
          margin-bottom: 20px;
          background: #f5f3ff;
        }

        .submit-btn {
          width: 100%;
          padding: 14px;
          border-radius: 12px;
          border: none;
          background: linear-gradient(135deg, #7c3aed, #4f46e5);
          color: white;
          font-weight: 600;
          cursor: pointer;
          transition: 0.3s ease;
        }

        .submit-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 25px rgba(99,102,241,0.3);
        }

        @media (max-width: 768px) {
          .package-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="package-page">
        <div className="package-card">

          <div className="package-header">
            <div className="package-icon">🎒</div>
            <div>
              <h2>Add New Package</h2>
              <p>Create a new travel package for customers.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} encType="multipart/form-data">

            <div className="package-grid">
              <input name="name" placeholder="Package Name" value={pkg.name} onChange={handleChange} required />
              <input name="location" placeholder="Location" value={pkg.location} onChange={handleChange} />
              <input type="number" name="price" placeholder="Price" value={pkg.price} onChange={handleChange} />
              <input type="number" name="originalPrice" placeholder="Original Price" value={pkg.originalPrice} onChange={handleChange} />
              <input name="days" placeholder="Duration (e.g. 5 Days)" value={pkg.days} onChange={handleChange} />
              <input name="category" placeholder="Category (Adventure, Luxury)" value={pkg.category} onChange={handleChange} />
              <input name="type" placeholder="Type (Domestic/International)" value={pkg.type} onChange={handleChange} />
              <input name="bestTime" placeholder="Best Time to Visit" value={pkg.bestTime} onChange={handleChange} />
              <input name="groupSize" placeholder="Group Size (2-15)" value={pkg.groupSize} onChange={handleChange} />
              <input name="languages" placeholder="Languages" value={pkg.languages} onChange={handleChange} />
            </div>

            <textarea className="full-width" name="description"
              placeholder="Package Description"
              value={pkg.description}
              onChange={handleChange}
            />

            <h4>Highlights (comma separated)</h4>
            <textarea className="full-width" name="highlights"
              placeholder="Beach Visit, Sightseeing, Adventure Sports"
              value={pkg.highlights}
              onChange={handleChange}
            />

            <h4>Inclusions</h4>
            <textarea className="full-width" name="inclusions"
              placeholder="Hotel, Meals, Transfers"
              value={pkg.inclusions}
              onChange={handleChange}
            />

            <h4>Exclusions</h4>
            <textarea className="full-width" name="exclusions"
              placeholder="Flights, Personal Expenses"
              value={pkg.exclusions}
              onChange={handleChange}
            />

            <h4>Amenities</h4>
            <input className="full-width" name="amenities"
              placeholder="WiFi, Pool, Spa"
              value={pkg.amenities}
              onChange={handleChange}
            />

            <h4>Upload Images</h4>
            <div className="upload-box">
              <input
                type="file"
                name="images"
                multiple
                onChange={handleImageChange}
              />
            </div>

            <button type="submit" disabled={loading} className="submit-btn">
              {loading ? "Adding..." : "Add Package"}
            </button>

          </form>
        </div>
      </div>
    </>
  );
};

export default AddPackage;

