// src/components/PrivateRoute.jsx
import React, { useState, useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";

const PrivateRoute = ({ children, requiredRole }) => {
  const token = localStorage.getItem("access_token");
  const role = localStorage.getItem("role");

  const [showDeniedModal, setShowDeniedModal] = useState(false);
  const [shouldRedirect, setShouldRedirect] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (!token || role !== requiredRole) {
      setShowDeniedModal(true);
      const timeout = setTimeout(() => {
        setShouldRedirect(true);
      }, 3000); // redirect after 3 seconds
      return () => clearTimeout(timeout);
    }
  }, [token, role, requiredRole]);

  if (shouldRedirect) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  if (!token || role !== requiredRole) {
    return (
      <>
        {showDeniedModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-sm text-center">
              <h2 className="text-xl font-bold text-red-600 mb-3">Access Denied</h2>
              <p className="text-gray-700 mb-4">
                You must be logged in as <strong>{requiredRole}</strong> to access this page.
              </p>
              <button
                onClick={() => setShouldRedirect(true)}
                className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
              >
                Go to Home
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return children;
};

export default PrivateRoute;
