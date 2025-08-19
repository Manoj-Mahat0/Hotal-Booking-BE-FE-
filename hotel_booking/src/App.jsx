// src/App.jsx
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PrivateRoute from "./components/PrivateRoute";

// Pages
import HomePage from "./pages/HomePage";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import AdminDashboard from "./pages/AdminDashboard";
import AddRoom from "./pages/AddRoom";
import ManageRooms from "./pages/ManageRooms";
import Rooms from "./pages/Rooms";
import AdminRoomBookings from "./pages/AdminRoomBookings";
import AdminServices from "./pages/AdminServices";
import Food from "./pages/Food";
import AddFood from "./pages/AddFood";
import ManageFood from "./pages/ManageFood";
import CheckInManagement from "./pages/CheckInManagement";
// import ManageUsers from "./pages/ManageUsers";

const AppContent = () => {
  const location = useLocation();

  // Hides navbar/footer for all /admin routes
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdminRoute && <Navbar />}
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/food" element={<Food />} />

        {/* Admin Routes (Protected) */}
        <Route
          path="/admin-dashboard"
          element={
            <PrivateRoute requiredRole="ADMIN">
              <AdminDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/rooms"
          element={
            <PrivateRoute requiredRole="ADMIN">
              <ManageRooms />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/rooms/add"
          element={
            <PrivateRoute requiredRole="ADMIN">
              <AddRoom />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/rooms/add"
          element={
            <PrivateRoute requiredRole="ADMIN">
              <AddRoom />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/rooms-bookings"
          element={
            <PrivateRoute requiredRole="ADMIN">
              <AdminRoomBookings />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/services"
          element={
            <PrivateRoute requiredRole="ADMIN">
              <AdminServices />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/food"
          element={
            <PrivateRoute requiredRole="ADMIN">
              <ManageFood />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/food/add"
          element={
            <PrivateRoute requiredRole="ADMIN">
              <AddFood />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/checkin"
          element={
            <PrivateRoute requiredRole="ADMIN">
              <CheckInManagement />
            </PrivateRoute>
          }
        />
      </Routes>
      {!isAdminRoute && <Footer />}
    </>
  );
};

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
