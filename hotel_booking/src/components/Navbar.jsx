import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";
import Auth from "../components/AuthModal";

const Navbar = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
<nav className="flex items-center justify-between px-6 md:px-12 py-4 bg-[#e0e0e0] shadow-neumorphism">
        {/* Logo */}
        <div className="text-2xl font-extrabold text-indigo-700 tracking-wide">
          ✈️ TripNest
        </div>

        {/* Navigation Links */}
        <ul className="hidden md:flex gap-8 font-semibold text-gray-700">
          {["Home", "About Us", "Rooms", "Food", "Contact"].map((label, index) => (
            <li key={index}>
              <Link
                to={`/${label.toLowerCase().replace(/\s/g, "")}`}
                className="hover:text-indigo-600 transition duration-200"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Search & Auth Button */}
        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <input
              type="text"
              placeholder="Search"
              className="pl-10 pr-4 py-2 rounded-full bg-[#e0e0e0] text-gray-800 border-none shadow-inner-neumorphism focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
            />
            <FaSearch className="absolute left-3 top-2.5 text-gray-500" />
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="px-5 py-2 rounded-full text-sm font-medium text-gray-700 bg-[#e0e0e0] shadow-neumorphism hover:shadow-neumorphism-inset active:scale-95 transition"
          >
            Login / Sign Up
          </button>
        </div>
      </nav>

      {/* Auth Modal */}
      {showModal && <Auth onClose={() => setShowModal(false)} />}
    </>
  );
};

export default Navbar;
