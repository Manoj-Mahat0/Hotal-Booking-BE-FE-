// src/components/AdminSidebar.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUserShield,
  FaUsers,
  FaSignOutAlt,
  FaHome,
  FaBed,
  FaPlus,
  FaEdit,
  FaUtensils,
} from "react-icons/fa";

const AdminSidebar = () => {
  const navigate = useNavigate();
  const [showRoomMenu, setShowRoomMenu] = useState(false);
  const [showFoodMenu, setShowFoodMenu] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("role");
    navigate("/");
  };

  const linkStyle =
    "flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-200 text-gray-700 hover:text-indigo-700 hover:bg-[#d1d9e6] shadow-sm";

  const subLinkStyle =
    "flex items-center gap-2 px-4 py-1 rounded-md text-sm hover:bg-indigo-100 hover:text-indigo-700 transition";

  return (
    <div className="h-screen w-64 bg-[#e0e0e0] text-gray-800 flex flex-col py-8 px-4 shadow-[inset_6px_6px_12px_#bebebe,_inset_-6px_-6px_12px_#ffffff] fixed left-0 top-0 z-50 overflow-y-auto">
      <h2 className="text-2xl font-bold text-center mb-10 text-indigo-700">
        🛡️ Admin Panel
      </h2>

      <nav className="flex flex-col gap-4 flex-1 text-[15px] font-medium">
        <Link to="/" className={linkStyle}>
          <FaHome /> Home
        </Link>

        <Link to="/admin-dashboard" className={linkStyle}>
          <FaUserShield /> Dashboard
        </Link>

        <Link to="/admin/users" className={linkStyle}>
          <FaUsers /> Manage Users
        </Link>
        <Link to="/admin/rooms-bookings" className={linkStyle}>
          <FaUsers /> Room Bookings
        </Link>
        <Link to="/admin/checkin" className={linkStyle}>
          <FaUsers /> Check-In Management
        </Link>
        <Link to="/admin/services" className={linkStyle}>
          <FaUsers /> Services
        </Link>

        {/* Food Submenu */}
        <div>
          <button
            onClick={() => setShowFoodMenu(!showFoodMenu)}
            className="w-full flex items-center justify-between px-4 py-2 rounded-lg bg-[#f0f0f0] shadow-inner hover:bg-[#dcdcdc] transition"
          >
            <div className="flex items-center gap-3">
              <FaUtensils className="text-indigo-600" />
              <span className="text-gray-700">Food</span>
            </div>
            <span className="text-sm">{showFoodMenu ? "▲" : "▼"}</span>
          </button>

          {showFoodMenu && (
            <div className="ml-6 mt-2 flex flex-col gap-1">
              <Link to="/admin/food/add" className={subLinkStyle}>
                <FaPlus /> Add Food Item
              </Link>
              <Link to="/admin/food" className={subLinkStyle}>
                <FaEdit /> Manage Food
              </Link>
            </div>
          )}
        </div>

        {/* Room Submenu */}
        <div>
          <button
            onClick={() => setShowRoomMenu(!showRoomMenu)}
            className="w-full flex items-center justify-between px-4 py-2 rounded-lg bg-[#f0f0f0] shadow-inner hover:bg-[#dcdcdc] transition"
          >
            <div className="flex items-center gap-3">
              <FaBed className="text-indigo-600" />
              <span className="text-gray-700">Rooms</span>
            </div>
            <span className="text-sm">{showRoomMenu ? "▲" : "▼"}</span>
          </button>

          {showRoomMenu && (
            <div className="ml-6 mt-2 flex flex-col gap-1">
              <Link to="/admin/rooms/add" className={subLinkStyle}>
                <FaPlus /> Add Room
              </Link>
              <Link to="/admin/rooms" className={subLinkStyle}>
                <FaEdit /> Manage Rooms
              </Link>
            </div>
          )}
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="mt-auto flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-red-100 hover:text-red-600 transition"
        >
          <FaSignOutAlt /> Logout
        </button>
      </nav>
    </div>
  );
};

export default AdminSidebar;
