// src/pages/ManageRooms.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "../components/AdminSidebar";
import {
  FaDoorOpen,
  FaRupeeSign,
  FaInfoCircle,
  FaImages,
  FaHashtag,
} from "react-icons/fa";

const ManageRooms = () => {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8000/admin/rooms");
        setRooms(res.data);
      } catch (error) {
        console.error("Failed to fetch rooms", error);
      }
    };
    fetchRooms();
  }, []);

  return (
    <div className="flex bg-[#d3d3d3] min-h-screen">
      <AdminSidebar />
      <div className="ml-64 p-10 w-full">
        <h2 className="text-3xl font-bold text-indigo-700 mb-8 text-center">
          🛏️ Manage Rooms
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <div
              key={room.id}
              className="bg-[#e0e0e0] rounded-2xl p-5 shadow-[inset_6px_6px_12px_#bebebe,_inset_-6px_-6px_12px_#ffffff]"
            >
              <h3 className="text-xl font-semibold text-indigo-800 flex items-center gap-2 mb-2">
                <FaHashtag /> {room.room_number}
              </h3>

              <p className="flex items-center text-gray-700 gap-2 mb-1">
                <FaDoorOpen className="text-indigo-600" />
                Type: <span className="font-medium">{room.type}</span>
              </p>

              <p className="flex items-center text-gray-700 gap-2 mb-1">
                <FaRupeeSign className="text-green-600" />
                Price: ₹{room.price}
              </p>

              <p className="flex items-center text-gray-700 gap-2 mb-3">
                <FaInfoCircle className="text-yellow-600" />
                <span className="text-sm">{room.description}</span>
              </p>

              <div className="mt-2">
                <p className="text-sm font-semibold text-gray-600 mb-1 flex items-center gap-1">
                  <FaImages className="text-pink-500" /> Images:
                </p>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {room.images.map((img) => (
                    <img
                      key={img.id}
                      src={`http://127.0.0.1:8000${img.url}`}
                      alt="room"
                      className="w-20 h-20 object-cover rounded-xl shadow-neumorphism"
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ManageRooms;
