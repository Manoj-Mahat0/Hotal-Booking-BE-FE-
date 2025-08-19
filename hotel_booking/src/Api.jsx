// api.jsx
import axios from "axios";
import { BASE_URL } from "./Config";

// Axios instance
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// === Auth ===
export const signupUser = async (data) => {
  const response = await api.post("/user/signup", data);
  return response.data;
};

export const loginUser = async (data) => {
  const response = await api.post("/user/login", data);
  return response.data;
};

// === ADMIN ROOM APIs ===
export const getAllRooms = async () => {
  const response = await api.get("/admin/rooms");
  return response.data;
};

export const bookRoomOffline = async (data, token) => {
  const response = await api.post("/admin/book-room/offline", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

// === ADMIN SERVICE APIs ===
export const getAllServices = async (token) => {
  const response = await api.get("/admin/service", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const addService = async (data, token) => {
  const response = await api.post("/admin/service", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const updateService = async (id, data, token) => {
  const response = await api.put(`/admin/service/${id}`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const deleteService = async (id, token) => {
  const response = await api.delete(`/admin/service/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

// === FOOD APIs ===
export const getAllFoodItems = async () => {
  const response = await api.get("/admin/admin/food");
  return response.data;
};

export const addFoodItem = async (data, token) => {
  const response = await api.post("/admin/admin/food/add", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const updateFoodItem = async (id, data, token) => {
  const response = await api.put(`/admin/admin/food/${id}`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const deleteFoodItem = async (id, token) => {
  const response = await api.delete(`/admin/admin/food/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

// === CHECK-IN APIs ===
export const getBookingSummary = async (token) => {
  const response = await api.get("/admin/admin/booking-summary", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const checkinBooking = async (bookingId, photoFile, token) => {
  const formData = new FormData();
  formData.append('photo', photoFile);

  const response = await api.post(`/admin/admin/booking/${bookingId}/checkin`, formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export default api;
