import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

import Home from "./components/Home/Home";
import Destinations from "./components/Home/Destinations";
import Features from "./components/Home/Features";
import AboutUs from "./components/Home/AboutUs";
import Testimonials from "./components/Home/Testimonials";


import Packages from "./components/packages/Packages";
import PackageDetail from "./components/packages/PackageDetail";
import BookNow from "./components/packages/BookNow";
import BookingConfirmation from "./components/packages/BookingConfirmation";
import Wishlist from "./components/packages/Wishlist";

import Hotel from "./components/Hotel/Hotel";
import HotelDetail from "./components/Hotel/HotelDetail";
import BookHotel from "./components/Hotel/BookHotel";
import ConfirmHotelBooking from "./components/Hotel/ConfirmHotelBooking";

import Train from "./components/Train/Train";
import TrainDetail from "./components/Train/TrainDetail";
import BookTrain from "./components/Train/BookTrain";
import ConfirmTrainBooking from "./components/Train/ConfirmTrainBooking";

import Flight from "./components/Flight/Flight";
import FlightDetail from "./components/Flight/FlightDetail";
import BookFlight from "./components/Flight/BookFlight";
import ConfirmFlightBooking from "./components/Flight/ConfirmFlightBooking";

import Contact from "./components/contact/Contact";
import Login from "./components/auth/Login";
import OTPLogin from "./components/auth/OTPLogin";
import Register from "./components/auth/Register";
import AdminLogin from "./components/auth/AdminLogin";

// Admin Layout
import AdminLayout from "./Admin/layout/AdminLayout";
import AdminDashboard from "./Admin/AdminDashboard";

// Packages
import AddPackage from "./Admin/packages/AddPackage";
import ViewPackages from "./Admin/packages/ViewPackages";

// Hotels
import AddHotel from "./Admin/hotels/AddHotel";
import ViewHotels from "./Admin/hotels/ViewHotels";

// Trains
import AddTrain from "./Admin/trains/AddTrain";
import ViewTrains from "./Admin/trains/ViewTrains";

// Flights
import AddFlight from "./Admin/flights/AddFlight";
import ViewFlights from "./Admin/flights/ViewFlights";

import AddOffers from "./Admin/offers/AddOffers";
import ViewOffers from "./Admin/offers/ViewOffers";


import ViewReviews from "./Admin/reviews/ViewReviews";

import Profile from "./components/Profile/Profile";


// 👇 Layout component
const Layout = () => {
  const location = useLocation();

  // 👇 pages where navbar & footer should be hidden
  const hideLayoutPaths = [
    "/booking",
    "/booking-confirmation",

    "/book-hotel",
    "/confirm-hotel-booking",

    "/book-train",
    "/confirm-train-booking",

    "/book-flight",
    "/confirm-flight-booking",

    "/admin",
    "/login",
    "/otplogin",
    "/register",
    "/profile"
  ];


  const hideLayout = hideLayoutPaths.some(path =>
    location.pathname.startsWith(path)
  );

  return (
    <>
      {!hideLayout && <Navbar />}

      <Routes>
        {/* Home */}
        <Route
          path="/"
          element={
            <>
              <Home />
              <Destinations />
              <Features />
              <AboutUs />

              <Testimonials />
            </>
          }
        />

        {/* Packages */}
        <Route path="/packages" element={<Packages />} />
        <Route path="/packages/:id" element={<PackageDetail />} />
        <Route path="/booking" element={<BookNow />} />
        <Route path="/booking-confirmation" element={<BookingConfirmation />} />
        <Route path="/wishlist" element={<Wishlist />} />

        {/* Hotels */}
        <Route path="/hotel" element={<Hotel />} />
        <Route path="/hotel-detail/:id" element={<HotelDetail />} />
        <Route path="/book-hotel" element={<BookHotel />} />
        <Route path="/confirm-hotel-booking" element={<ConfirmHotelBooking />} />

        {/* Trains */}
        <Route path="/train" element={<Train />} />
        <Route path="/trains/:id" element={<TrainDetail />} />
        <Route path="/book-train" element={<BookTrain />} />
        <Route path="/confirm-train-booking" element={<ConfirmTrainBooking />} />

        {/* Flights */}
        <Route path="/flight" element={<Flight />} />
        <Route path="/flights/:id" element={<FlightDetail />} />
        <Route path="/book-flight" element={<BookFlight />} />
        <Route path="/confirm-flight-booking" element={<ConfirmFlightBooking />} />

        {/* Contact */}
        <Route path="/contact" element={<Contact />} />

        {/* Profile */}
        <Route path="/profile" element={<Profile />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/otplogin" element={<OTPLogin />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>

          {/* Dashboard */}
          <Route index element={<AdminDashboard />} />

          {/* Packages */}
          <Route path="add-package" element={<AddPackage />} />
          <Route path="view-packages" element={<ViewPackages />} />

          {/* Hotels */}
          <Route path="add-hotel" element={<AddHotel />} />
          <Route path="view-hotels" element={<ViewHotels />} />

          {/* Trains */}
          <Route path="add-train" element={<AddTrain />} />
          <Route path="view-trains" element={<ViewTrains />} />

          {/* Flights */}
          <Route path="add-flight" element={<AddFlight />} />
          <Route path="view-flights" element={<ViewFlights />} />

          <Route path="add-offers" element={<AddOffers />} />
          <Route path="view-offers" element={<ViewOffers />} />

          <Route path="view-reviews" element={<ViewReviews />} />


        </Route>

      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
};
export default App;