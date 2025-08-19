import React from "react";

const destinations = [
  {
    image: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=400&q=80",
    name: "Wae Rebo",
  },
  {
    image: "https://images.unsplash.com/photo-1465156799763-2c087c332922?auto=format&fit=crop&w=400&q=80",
    name: "Mount Rinjani",
  },
  {
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80",
    name: "Pura Ulun Danu",
  },
  {
    image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=400&q=80",
    name: "Komodo Island",
  },
  {
    image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80",
    name: "Lake Toba",
  },
  {
    image: "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=400&q=80",
    name: "Borobudur",
  },
  {
    image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80",
    name: "Bali Beach",
  },
  {
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=400&q=80",
    name: "Mount Bromo",
  },
  {
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
    name: "Raja Ampat",
  },
  {
    image: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=400&q=80",
    name: "Gili Islands",
  },
  {
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=400&q=80",
    name: "Pink Beach",
  },
];

const PopularDestinations = () => (
  <section className="my-12 px-4 md:px-8 overflow-hidden">
    <h2 className="text-2xl md:text-3xl font-bold text-center mb-1">Popular Destinations</h2>
    <p className="text-center text-gray-500 mb-6 text-sm md:text-base">
      Vacations to make your experience enjoyable in Indonesia!
    </p>
    <div className="flex overflow-x-auto hide-scrollbar gap-4 pb-4">
      {destinations.map((dest, idx) => (
        <div
          key={idx}
          className="bg-white rounded-2xl shadow-md p-3 w-60 flex-shrink-0 mx-2"
        >
          <img
            src={dest.image}
            alt={dest.name}
            className="rounded-xl w-full h-36 object-cover mb-3"
          />
          <div className="font-semibold text-lg text-center">{dest.name}</div>
        </div>
      ))}
    </div>
  </section>
);

export default PopularDestinations;