import { useState } from "react";
import "../admin.css";
import { G } from "../shared";
import Sidebar from "./Sidebar";
import AdminNavbar from "./AdminNavbar";

// Page imports
import AdminDashboard from "../AdminDashboard";
import AddFlight from "../flights/AddFlight";
import ViewFlights from "../flights/ViewFlights";
import AddHotel from "../hotels/AddHotel";
import ViewHotels from "../hotels/ViewHotels";
import AddOffers from "../offers/AddOffers";
import ViewOffers from "../offers/ViewOffers";
import AddPackage from "../packages/AddPackage";
import ViewPackages from "../packages/ViewPackages";
import ViewReviews from "../reviews/ViewReviews";
import AddTrain from "../trains/AddTrain";
import ViewTrains from "../trains/ViewTrains";
import ViewUsers from "../ViewUsers";
import ViewPayments from "../ViewPayments";
import ViewMessages from "../ViewMessages";

const pages = {
  dashboard: AdminDashboard,
  users: ViewUsers,
  "add-flight": AddFlight,
  "view-flights": ViewFlights,
  "add-hotel": AddHotel,
  "view-hotels": ViewHotels,
  "add-offers": AddOffers,
  "view-offers": ViewOffers,
  "add-package": AddPackage,
  "view-packages": ViewPackages,
  reviews: ViewReviews,
  "add-train": AddTrain,
  "view-trains": ViewTrains,
  payments: ViewPayments,
  messages: ViewMessages,
};

const pageTitles = {
  dashboard: "Dashboard Overview",
  messages: "Customer Inquiries",
  "add-flight": "Add Flight",
  "view-flights": "View Flights",
  "add-hotel": "Add Hotel",
  "view-hotels": "View Hotels",
  "add-offers": "Add Offer",
  "view-offers": "View Offers",
  "add-package": "Add Package",
  "view-packages": "View Packages",
  reviews: "Customer Reviews",
  "add-train": "Add Train",
  "view-trains": "View Trains",
  flights: "Flights",
  hotels: "Hotels",
  offers: "Offers",
  packages: "Packages",
  trains: "Trains",
  payments: "Payment Transactions",
};

const AdminLayout = () => {
  const [active, setActive] = useState("dashboard");

  const handleLogout = () => {
    // Implement actual logout logic here
    window.location.href = '/login';
  };

  const PageComp = pages[active] || AdminDashboard;

  return (
    <div style={{ display: "flex", height: "100vh", background: G.bg }}>
      <Sidebar
        active={active}
        setActive={setActive}
        onLogout={handleLogout}
      />
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <AdminNavbar
          title={pageTitles[active] || "Dashboard"}
          onLogout={handleLogout}
        />
        <main style={{
          flex: 1,
          padding: "40px",
          overflowY: "auto",
          background: G.bg,
          scrollBehavior: 'smooth'
        }}>
          <div style={{ maxWidth: 1440, margin: '0 auto' }}>
            <PageComp key={active} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
