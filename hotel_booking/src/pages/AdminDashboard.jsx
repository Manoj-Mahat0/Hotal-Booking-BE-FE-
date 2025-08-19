// src/pages/AdminDashboard.jsx
import React from "react";
import AdminSidebar from "../components/AdminSidebar";

const AdminDashboard = () => {
  return (
    <div className="flex">
      <AdminSidebar />
      <div className="ml-64 w-full p-10 bg-gray-100 min-h-screen">
        <h1 className="text-3xl font-bold text-indigo-700 mb-6">Welcome to the Admin Dashboard</h1>
        <p className="text-gray-700">Here you can manage your platform data and users.</p>
        {/* Add widgets, tables, stats, etc. */}
      </div>
    </div>
  );
};

export default AdminDashboard;
