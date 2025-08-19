import React, { useEffect, useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import { getAllRooms, bookRoomOffline } from "../Api";
import { toast } from "react-toastify";

const AdminRoomBookings = () => {
  const [rooms, setRooms] = useState([]);
  const [filteredRooms, setFilteredRooms] = useState([]);
  const [selectedType, setSelectedType] = useState("All");
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [userId, setUserId] = useState("");
  const [loading, setLoading] = useState(false);

  const roomTypes = [
    "All",
    "Executive",
    "Deluxe",
    "Standard",
    "Suite",
    "Economy",
    "Family",
    "Dulex",
  ];

  const fetchRooms = async () => {
    try {
      const data = await getAllRooms();
      setRooms(data);
      setFilteredRooms(
        selectedType === "All"
          ? data
          : data.filter((room) => room.type === selectedType)
      );
    } catch (error) {
      toast.error("Failed to fetch rooms.");
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  useEffect(() => {
    setFilteredRooms(
      selectedType === "All"
        ? rooms
        : rooms.filter((room) => room.type === selectedType)
    );
  }, [selectedType, rooms]);

  const handleBook = async () => {
    if (!startDate || !endDate || !selectedRoom) {
      return toast.error("Please fill all fields");
    }

    const today = new Date().toISOString().split("T")[0];
    if (startDate < today) return toast.error("Start date cannot be in the past");
    if (endDate <= startDate) return toast.error("End date must be after start date");

    setLoading(true);
    try {
      const token = localStorage.getItem("access_token");
      const payload = {
        room_id: selectedRoom.id,
        start_date: startDate,
        end_date: endDate,
        ...(userId && { user_id: parseInt(userId) }),
      };
      await bookRoomOffline(payload, token);
      toast.success("Room booked successfully!");
      setSelectedRoom(null);
      setStartDate("");
      setEndDate("");
      setUserId("");
      fetchRooms(); // refresh data
    } catch (error) {
      toast.error("Failed to book room");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex bg-[#d3d3d3] min-h-screen">
      <AdminSidebar />
      <div className="ml-64 p-8 w-full">
        <h1 className="text-3xl font-bold text-indigo-700 mb-6 text-center">
          🛏️ Room Bookings Overview
        </h1>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {roomTypes.map((type) => (
            <button
              key={type}
              className={`px-4 py-1 rounded-full border font-medium ${
                selectedType === type
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-indigo-600"
              }`}
              onClick={() => setSelectedType(type)}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Rooms */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-6">
          {filteredRooms.map((room) => (
            <div
              key={room.id}
              className={`p-6 rounded-xl shadow-md bg-white hover:shadow-lg transition-all duration-200 transform hover:scale-105 cursor-pointer`}
              onClick={() => setSelectedRoom(room)}
            >
              <h2
                className={`text-2xl font-extrabold text-center tracking-widest ${
                  room.is_available ? "text-green-600" : "text-red-600"
                }`}
              >
                {room.room_number}
              </h2>
              
            </div>
          ))}
        </div>

        {filteredRooms.length === 0 && (
          <p className="text-center py-6 text-gray-600">No rooms found.</p>
        )}

        {/* Modal */}
        {selectedRoom && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 w-full max-w-md">
              <h2 className="text-xl font-bold mb-4 text-indigo-600">
                Book Room {selectedRoom.room_number}
              </h2>

              <label className="block mb-2">Start Date</label>
              <input
                type="date"
                className="w-full border p-2 mb-4 rounded"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />

              <label className="block mb-2">End Date</label>
              <input
                type="date"
                className="w-full border p-2 mb-4 rounded"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />

              <label className="block mb-2">User ID (optional)</label>
              <input
                type="number"
                className="w-full border p-2 mb-4 rounded"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
              />

              <div className="flex justify-between">
                <button
                  onClick={() => setSelectedRoom(null)}
                  className="px-4 py-2 rounded bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  onClick={handleBook}
                  disabled={!selectedRoom.is_available || loading}
                  className={`px-4 py-2 rounded text-white ${
                    selectedRoom.is_available
                      ? "bg-indigo-600 hover:bg-indigo-700"
                      : "bg-gray-400 cursor-not-allowed"
                  }`}
                >
                  {loading ? "Booking..." : "Book Now"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminRoomBookings;
