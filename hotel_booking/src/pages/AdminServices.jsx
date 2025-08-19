import React, { useEffect, useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import {
  getAllServices,
  addService,
  updateService,
  deleteService,
} from "../Api";
import { toast } from "react-toastify";
import { FaPlus, FaEdit, FaTrashAlt, FaSoap } from "react-icons/fa";

const AdminServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: "", charges: "" });
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const token = localStorage.getItem("access_token");

  const fetchServices = async () => {
    try {
      setLoading(true);
      const data = await getAllServices(token);
      setServices(data);
    } catch (error) {
      toast.error("Failed to fetch services");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const openModal = (service = null) => {
    if (service) {
      setFormData({ name: service.name, charges: service.charges });
      setEditId(service.id);
      setIsEdit(true);
    } else {
      setFormData({ name: "", charges: "" });
      setEditId(null);
      setIsEdit(false);
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setFormData({ name: "", charges: "" });
    setIsEdit(false);
    setEditId(null);
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.charges) {
      return toast.error("Please fill all fields");
    }

    try {
      if (isEdit) {
        await updateService(editId, formData, token);
        toast.success("Service updated successfully");
      } else {
        await addService(formData, token);
        toast.success("Service added successfully");
      }
      closeModal();
      fetchServices();
    } catch (error) {
      toast.error("Failed to save service");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this service?")) return;
    try {
      await deleteService(id, token);
      toast.success("Service deleted successfully");
      fetchServices();
    } catch (error) {
      toast.error("Failed to delete service");
    }
  };

  return (
    <div className="flex bg-[#e0e0e0] min-h-screen">
      <AdminSidebar />
      <div className="pl-64 p-6 w-full relative">
        <h1 className="text-3xl font-bold text-indigo-700 mb-8 text-center">
          🧼 Manage Hotel Services
        </h1>

        {/* Floating Add Button */}
        <button
          className="fixed bottom-8 right-8 bg-indigo-600 hover:bg-indigo-700 text-white p-4 rounded-full shadow-lg"
          onClick={() => openModal()}
        >
          <FaPlus />
        </button>

        {/* Services Grid */}
<div className="p-4 ">
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
    {loading ? (
      <p className="text-center col-span-full text-gray-500 text-lg">
        Loading...
      </p>
    ) : services.length === 0 ? (
      <p className="text-center col-span-full text-gray-500 text-lg">
        No services available
      </p>
    ) : (
      services.map((service) => (
        <div
          key={service.id}
          className="bg-white rounded-xl border border-gray-200 shadow-md p-5 flex flex-col justify-between hover:shadow-lg transition"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-full bg-indigo-100">
              <FaSoap className="text-indigo-600 text-xl" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 truncate">
              {service.name}
            </h3>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            💰 <span className="font-medium">Charges:</span> ₹{service.charges}
          </p>
          <div className="flex justify-between gap-2">
            <button
              onClick={() => openModal(service)}
              className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-white text-sm py-2 rounded-md"
            >
              <div className="flex items-center justify-center gap-1">
                <FaEdit />
              </div>
            </button>
            <button
              onClick={() => handleDelete(service.id)}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white text-sm py-2 rounded-md"
            >
              <div className="flex items-center justify-center gap-1">
                <FaTrashAlt />
              </div>
            </button>
          </div>
        </div>
      ))
    )}
  </div>
</div>


        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 shadow-xl w-full max-w-md">
              <h2 className="text-xl font-semibold text-indigo-700 mb-4">
                {isEdit ? "✏️ Edit Service" : "➕ Add New Service"}
              </h2>
              <input
                name="name"
                placeholder="Service Name"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full mb-4 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <input
                name="charges"
                type="number"
                placeholder="Charges"
                value={formData.charges}
                onChange={handleInputChange}
                className="w-full mb-6 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <div className="flex justify-end gap-3">
                <button
                  onClick={closeModal}
                  className="bg-gray-200 hover:bg-gray-300 text-black px-4 py-2 rounded"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded"
                >
                  {isEdit ? "Update" : "Add"} Service
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminServices;
