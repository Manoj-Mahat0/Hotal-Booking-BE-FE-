import React from "react";
import "../components/RoomsSection"; // Assuming animation styles like .animate-marquee and .scroll-track are defined

const roomsData = [
  {
    id: 1,
    name: "Deluxe Suite",
    image: "https://source.unsplash.com/300x200/?hotel,room1",
    price: "$120/night",
  },
  {
    id: 2,
    name: "Sea View Room",
    image: "https://source.unsplash.com/300x200/?sea,view,room",
    price: "$180/night",
  },
  {
    id: 3,
    name: "Executive Room",
    image: "https://source.unsplash.com/300x200/?bedroom,hotel",
    price: "$150/night",
  },
  {
    id: 4,
    name: "Cozy Studio",
    image: "https://source.unsplash.com/300x200/?studio,room",
    price: "$90/night",
  },
  {
    id: 5,
    name: "Penthouse",
    image: "https://source.unsplash.com/300x200/?penthouse,room",
    price: "$300/night",
  },
];

const Rooms = () => {
  return (
    <div className="bg-[#f3f0ff] py-16 overflow-hidden">
      {/* Section Title */}
      <h2 className="text-center text-3xl font-bold mb-6 text-indigo-700">
        Explore Our Rooms
      </h2>

      {/* 🌟 Offer Banner */}
      <div className="max-w-4xl mx-auto bg-white shadow-neumorphism rounded-xl px-8 py-6 mb-12 text-center">
        <h3 className="text-xl md:text-2xl font-semibold text-gray-800">
          🎉 Special Offer: Get <span className="text-indigo-600">20% Off</span> on Your First Booking!
        </h3>
        <p className="text-gray-500 mt-2 text-sm md:text-base">
          Use code <strong>WELCOME20</strong> at checkout. Limited time offer.
        </p>
        <button className="mt-4 bg-indigo-500 text-white px-6 py-2 rounded-full hover:bg-indigo-600 transition">
          Claim Offer
        </button>
      </div>

      {/* 🏨 Rooms Scroll Section */}
      <div className="scroll-track px-8 animate-marquee">
        {roomsData.map((room) => (
          <div
            key={room.id}
            className="bg-white rounded-2xl shadow-md p-4 w-64 flex-shrink-0 mx-2"
            style={{ display: "table-cell", alignItems: "center" }}
          >
            <img
              src={room.image}
              alt={room.name}
              className="w-full h-40 object-cover rounded-xl mb-4"
            />
            <h3 className="text-lg font-semibold text-gray-800">{room.name}</h3>
            <p className="text-sm text-gray-500 mt-1">{room.price}</p>
            <button className="mt-4 bg-indigo-500 text-white px-4 py-2 rounded-full hover:bg-indigo-600 transition">
              Book Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Rooms;
