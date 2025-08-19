// src/pages/AddRoom.jsx
import React, { useState } from "react";
import axios from "axios";
import AdminSidebar from "../components/AdminSidebar";
import {
  FaHashtag,
  FaDoorOpen,
  FaMoneyBill,
  FaClipboard,
  FaImage,
  FaPlus,
} from "react-icons/fa";

const AddRoom = () => {
  const [formData, setFormData] = useState({
    room_number: "",
    type: "",
    price: "",
    description: "",
    images: [],
  });

  const [previewURLs, setPreviewURLs] = useState([]);
  const [imageInputs, setImageInputs] = useState([0]); // one input by default

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "images") {
      const newFiles = [...files];
      const updatedImages = [...formData.images, ...newFiles];
      const newPreviews = newFiles.map((file) => URL.createObjectURL(file));
      setFormData((prev) => ({ ...prev, images: updatedImages }));
      setPreviewURLs((prev) => [...prev, ...newPreviews]);
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleAddImageInput = () => {
    setImageInputs([...imageInputs, imageInputs.length]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("access_token");

    const data = new FormData();
    data.append("room_number", formData.room_number);
    data.append("type", formData.type);
    data.append("price", formData.price);
    data.append("description", formData.description);
    formData.images.forEach((img) => data.append("images", img));

    try {
      await axios.post("http://127.0.0.1:8000/admin/room", data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      alert("Room added successfully!");
      setFormData({
        room_number: "",
        type: "",
        price: "",
        description: "",
        images: [],
      });
      setPreviewURLs([]);
      setImageInputs([0]);
    } catch (err) {
      alert("Error adding room.");
    }
  };

  const inputWrapper =
    "flex items-center gap-3 bg-[#e0e0e0] rounded-xl shadow-neumorphism px-4 py-3 focus-within:ring-2 ring-indigo-400";
  const inputField =
    "bg-transparent outline-none w-full text-gray-800 placeholder:text-gray-500";

  return (
    <div className="flex bg-white min-h-screen">
      <AdminSidebar />
      <div className="ml-64 w-full p-10">
        <div className="max-w-2xl mx-auto bg-white  p-8 rounded-2xl shadow-neumorphism-inner">
          <h2 className="text-3xl font-bold text-center text-indigo-700 mb-8">
            🏨 Add New Room
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Room Number */}
            <div className={inputWrapper}>
              <FaHashtag className="text-gray-500" />
              <input
                type="text"
                name="room_number"
                placeholder="Room Number"
                value={formData.room_number}
                onChange={handleChange}
                required
                className={inputField}
              />
            </div>

            {/* Type */}
            <div className={inputWrapper}>
              <FaDoorOpen className="text-gray-500" />
              <input
                type="text"
                name="type"
                placeholder="Room Type"
                value={formData.type}
                onChange={handleChange}
                required
                className={inputField}
              />
            </div>

            {/* Price */}
            <div className={inputWrapper}>
              <FaMoneyBill className="text-gray-500" />
              <input
                type="number"
                name="price"
                placeholder="Room Price"
                value={formData.price}
                onChange={handleChange}
                required
                className={inputField}
              />
            </div>

            {/* Description */}
            <div className={inputWrapper}>
              <FaClipboard className="text-gray-500" />
              <textarea
                name="description"
                placeholder="Room Description"
                value={formData.description}
                onChange={handleChange}
                required
                className={`${inputField} resize-none h-24`}
              />
            </div>

            {/* Dynamic Image Inputs */}
            <div className="space-y-4">
              <label className="font-semibold text-gray-700 flex items-center gap-2">
                <FaImage />
                Upload Room Images
              </label>

              {imageInputs.map((_, index) => (
                <div className={inputWrapper} key={index}>
                  <FaImage className="text-gray-500" />
                  <input
                    type="file"
                    name="images"
                    accept="image/*"
                    onChange={handleChange}
                    className="w-full text-sm text-gray-500 file:mr-4 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-indigo-100 file:text-indigo-700 hover:file:bg-indigo-200"
                  />
                </div>
              ))}

              <button
                type="button"
                onClick={handleAddImageInput}
                className="flex items-center gap-2 text-indigo-700 hover:text-indigo-900 font-medium"
              >
                <FaPlus /> Add More Images
              </button>
            </div>

            {/* Image Previews */}
            {previewURLs.length > 0 && (
              <div className="flex flex-wrap gap-4 mt-4 justify-center">
                {previewURLs.map((url, i) => (
                  <img
                    key={i}
                    src={url}
                    alt={`preview-${i}`}
                    className="w-24 h-24 object-cover rounded-xl shadow-neumorphism"
                  />
                ))}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-indigo-600 text-white font-semibold shadow-neumorphism hover:bg-indigo-700 transition"
            >
              ➕ Submit Room
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddRoom;
