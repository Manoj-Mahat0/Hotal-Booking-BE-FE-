import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signupUser, loginUser } from "../api";

const AuthModal = ({ onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        const res = await loginUser({
          email: formData.email,
          password: formData.password,
        });

        localStorage.setItem("access_token", res.access_token);
        localStorage.setItem("role", res.role);

        if (res.role === "USER") {
          navigate("/user-dashboard");
        } else if (res.role === "ADMIN") {
          navigate("/admin-dashboard");
        } else {
          alert("Unknown role!");
        }
      } else {
        const res = await signupUser({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: "USER",
        });
        alert(res.message || "Signup successful!");
      }

      onClose();
    } catch (err) {
      alert("Error: " + (err.response?.data?.detail || "Something went wrong"));
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-[#e0e0e0] rounded-xl w-full max-w-md p-8 relative shadow-[inset_4px_4px_8px_#bebebe,inset_-4px_-4px_8px_#ffffff]">
        {/* Close Button */}
        <button
          className="absolute top-3 right-4 text-2xl text-gray-600 hover:text-red-500"
          onClick={onClose}
        >
          &times;
        </button>

        {/* Toggle Buttons */}
        <div className="flex justify-center gap-6 mb-6">
          <button
            onClick={() => setIsLogin(true)}
            className={`text-lg font-semibold transition ${
              isLogin
                ? "text-indigo-600 border-b-2 border-indigo-600"
                : "text-gray-500"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`text-lg font-semibold transition ${
              !isLogin
                ? "text-indigo-600 border-b-2 border-indigo-600"
                : "text-gray-500"
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Form */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          {!isLogin && (
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-md text-gray-700 bg-[#e0e0e0] shadow-[inset_3px_3px_6px_#bebebe,inset_-3px_-3px_6px_#ffffff] focus:outline-none"
              required
            />
          )}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-md text-gray-700 bg-[#e0e0e0] shadow-[inset_3px_3px_6px_#bebebe,inset_-3px_-3px_6px_#ffffff] focus:outline-none"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-4 py-2 rounded-md text-gray-700 bg-[#e0e0e0] shadow-[inset_3px_3px_6px_#bebebe,inset_-3px_-3px_6px_#ffffff] focus:outline-none"
            required
          />
          <button
            type="submit"
            className="w-full py-2 rounded-md bg-indigo-500 text-white hover:bg-indigo-600 transition"
          >
            {isLogin ? "Login" : "Create Account"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AuthModal;
