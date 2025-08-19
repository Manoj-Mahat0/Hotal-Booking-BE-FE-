import React from "react";
import { FaPlay } from "react-icons/fa";
import travelImage from "../assets/hero.png";

const brands = [
  { icon: "🟣", name: "tripadvisor" },
  { icon: "🟣", name: "Expedia" },
  { icon: "🟣", name: "Booking.com" },
  { icon: "🟣", name: "airbnb" },
  { icon: "🟣", name: "ORBITZ" },
];

const brandsYellow = [
  { icon: "🟡", name: "tripadvisor" },
  { icon: "🟡", name: "Expedia" },
  { icon: "🟡", name: "Booking.com" },
  { icon: "🟡", name: "airbnb" },
  { icon: "🟡", name: "ORBITZ" },
];

const HeroSection = () => {
  return (
<div className="w-full min-h-[80vh] overflow-x-hidden bg-[#e0e0e0]">
      {/* Header section */}
      <div className="relative max-w-screen-2xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-8 px-4 md:px-8 py-12">
        {/* Left Column */}
        <div className="w-full md:w-1/2 z-10 text-center md:text-left">
          <h1 className="text-3xl md:text-5xl font-bold leading-tight text-gray-800">
            <span className="text-indigo-600">Life is a journey</span>, not a destination
          </h1>
          <p className="mt-4 text-base md:text-lg text-gray-600">
            Let’s start your journey with us, your dream will come true...
          </p>
          <div className="mt-6 flex flex-col sm:flex-row justify-center md:justify-start gap-4">
            <button className="bg-[#e0e0e0] px-6 py-3 rounded-full shadow-neumorphism text-gray-700 hover:shadow-neumorphism-inset transition">
              Explore Destinations
            </button>
            <button className="flex items-center gap-2 text-gray-800 font-medium hover:underline justify-center">
              <FaPlay className="text-yellow-500" />
              Watch how it works
            </button>
          </div>
        </div>

        {/* Right Column */}
        <div className="w-full md:w-1/2 relative flex justify-center z-10">
          <img
            src={travelImage}
            alt="Travel illustration"
            className="w-full max-w-sm sm:max-w-md md:max-w-lg object-contain drop-shadow-md"
          />

          {/* Top Floating Card */}
          <div className="absolute top-2 right-2 sm:top-4 sm:right-4 bg-[#e0e0e0] shadow-neumorphism px-4 py-3 sm:px-5 sm:py-4 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 min-w-[140px] sm:min-w-[180px]">
            <span className="text-xl sm:text-2xl">📦</span>
            <div>
              <div className="text-base sm:text-lg font-bold text-gray-800">250k</div>
              <div className="text-xs text-gray-500 font-medium">Plan Your Trip</div>
            </div>
          </div>

          {/* Bottom Floating Card */}
          <div className="absolute left-2 sm:left-0 bottom-[-36px] sm:bottom-[-32px] bg-[#e0e0e0] shadow-neumorphism rounded-xl p-3 sm:p-4 flex items-center gap-3 sm:gap-4 min-w-[220px] sm:min-w-[260px]">
            <div className="bg-yellow-100 p-2 rounded-full text-lg">📅</div>
            <div>
              <h4 className="font-semibold text-sm sm:text-base">Upcoming Trips</h4>
              <p className="text-xs sm:text-sm text-gray-500">Today at 12:00 PM</p>
            </div>
            <button className="ml-auto bg-rose-500 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm hover:bg-rose-600">
              Join Now
            </button>
          </div>
        </div>
      </div>

      {/* Banners Section */}
      <div className="relative" style={{ minHeight: 100 }}>
        {/* Purple Banner */}
        <div
          className="absolute left-0 w-full h-12 sm:h-14 bg-[#d0ceff] rotate-[-3deg] z-10 overflow-hidden flex items-center shadow-inner-neumorphism"
          style={{ top: "36px" }}
        >
          <div className="w-full">
            <div
              className="flex items-center gap-10 sm:gap-16 text-sm sm:text-lg"
              style={{
                display: "inline-flex",
                minWidth: "max-content",
                animation: "marquee-left 20s linear infinite",
              }}
            >
              {[...brands, ...brands].map((brand, idx) => (
                <span key={idx} className="text-gray-800 font-bold flex items-center whitespace-nowrap">
                  <span className="mr-2">{brand.icon}</span> {brand.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Yellow Banner */}
        <div
          className="absolute left-0 w-full h-10 sm:h-12 bg-[#fff3b0] rotate-[4deg] z-0 overflow-hidden flex items-center shadow-inner-neumorphism"
          style={{ top: "72px" }}
        >
          <div className="w-full">
            <div
              className="flex items-center gap-10 sm:gap-16 text-sm sm:text-lg"
              style={{
                display: "inline-flex",
                minWidth: "max-content",
                animation: "marquee-right 20s linear infinite",
              }}
            >
              {[...brandsYellow, ...brandsYellow].map((brand, idx) => (
                <span key={idx} className="text-gray-700 font-bold flex items-center opacity-70 whitespace-nowrap">
                  <span className="mr-2">{brand.icon}</span> {brand.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Marquee Animation */}
      <style>
        {`
          @keyframes marquee-left {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          @keyframes marquee-right {
            0% { transform: translateX(-50%); }
            100% { transform: translateX(0); }
          }
        `}
      </style>
    </div>
  );
};

export default HeroSection;
