// src/components/RoomsSection.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import RoomCard from "./RoomCard";
import "./RoomsSection.css";

const RoomsSection = () => {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8000/admin/rooms");
        setRooms(res.data);
      } catch (err) {
        console.error("Failed to fetch rooms", err);
      }
    };
    fetchRooms();
  }, []);

  const duplicatedRooms = [...rooms, ...rooms, ...rooms]; // Infinite-like feel

  return (
  <section className="my-12 px-4 md:px-8 overflow-hidden">
    <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center text-indigo-700">
      Top Rooms
    </h2>

    <div className="relative overflow-hidden">
      <div className="scroll-track flex animate-marquee gap-6 mb-12 justify-center">
        {duplicatedRooms.map((room, idx) => (
          <div
            key={idx}
            className="rounded-3xl  p-3w-[280px] min-w-[280px] flex-shrink-0"
          >
            <RoomCard
              image={`http://127.0.0.1:8000${room.images?.[0]?.url || ""}`}
              name={room.room_number || "Room"}
              nights={`${room.type}`}
              rating={room.rating || 4.8}
              price={room.price}
              oldPrice={room.price + 100}
              features={["Free Wi-Fi", "Breakfast", "Room Service", "TV"]}
            />
          </div>
        ))}
      </div>
    </div>
  </section>
);


};

export default RoomsSection;
