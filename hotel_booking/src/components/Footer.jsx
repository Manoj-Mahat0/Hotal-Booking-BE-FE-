import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#f3f0ff] text-gray-800 px-6 md:px-16 py-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Logo & Tagline */}
        <div className="flex flex-col items-center md:items-start">
          <div className="w-20 h-20 flex items-center justify-center rounded-full bg-[#f3f0ff] shadow-neumorphism mb-3">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/6/6b/Logo_Tourism_Indonesia.png"
              alt="Logo"
              className="w-12 h-12"
            />
          </div>
          <p className="text-sm text-center md:text-left max-w-[200px]">
            Book your trip in minutes, get full control for much longer.
          </p>
        </div>

        {/* Company */}
        <div className="text-center md:text-left">
          <h4 className="font-bold text-lg mb-3">Company</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:underline">About</a></li>
            <li><a href="#" className="hover:underline">Careers</a></li>
            <li><a href="#" className="hover:underline">Mobile</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="text-center md:text-left">
          <h4 className="font-bold text-lg mb-3">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:underline">Help/FAQ</a></li>
            <li><a href="#" className="hover:underline">Press</a></li>
            <li><a href="#" className="hover:underline">Affiliates</a></li>
          </ul>
        </div>

        {/* More & Social */}
        <div className="flex flex-col items-center md:items-end">
          <h4 className="font-bold text-lg mb-3">More</h4>
          <ul className="space-y-2 text-sm mb-4 text-center md:text-right">
            <li><a href="#" className="hover:underline">Airlinesfees</a></li>
            <li><a href="#" className="hover:underline">Airline +</a></li>
            <li><a href="#" className="hover:underline">Low fare tips</a></li>
          </ul>

          {/* Social Icons */}
          <div className="flex gap-3 mb-3">
            {["facebook", "instagram", "twitter"].map((platform) => (
              <a key={platform} href="#">
                <div className="w-8 h-8 rounded-full bg-[#f3f0ff] shadow-neumorphism flex items-center justify-center hover:scale-110 transition">
                  <img
                    src={`https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/${platform}.svg`}
                    alt={platform}
                    className="w-4 h-4"
                  />
                </div>
              </a>
            ))}
          </div>

          {/* App Store Badges */}
          <div className="font-semibold text-sm mb-2">Discover our app</div>
          <div className="flex gap-2">
            <a href="#">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Google Play"
                className="h-8 hover:scale-105 transition"
              />
            </a>
            <a href="#">
              <img
                src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                alt="App Store"
                className="h-8 hover:scale-105 transition"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="text-center text-xs text-gray-600 mt-10 pt-4 border-t border-gray-300">
        © {new Date().getFullYear()} SystAio.com — All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
