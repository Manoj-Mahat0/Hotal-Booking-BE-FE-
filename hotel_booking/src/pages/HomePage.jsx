import React from "react";
import HeroSection from "../components/HeroSection"; // adjust path as needed
import RoomsSection from "../components/RoomsSection"; // adjust path as needed
import PopularDestinations from "../components/PopularDestinations"; // adjust path as needed
const HomePage = () => {
  return (
    <div className="w-screen min-h-screen overflow-x-hidden bg-gradient-to-r from-white via-purple-50 to-purple-100">
      <HeroSection />
    <RoomsSection />
<PopularDestinations />

      {/* (marquee banners or any other sections) */}
    </div>
  );
};

export default HomePage;
