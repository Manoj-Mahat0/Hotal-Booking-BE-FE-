import React, { useState, useEffect } from 'react';
import AdminSidebar from '../components/AdminSidebar';
import PhotoCapture from '../components/PhotoCapture';
import { checkinBooking, getBookingSummary } from '../Api';

const CheckInManagement = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showPhotoCapture, setShowPhotoCapture] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [checkingIn, setCheckingIn] = useState(false);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('access_token');
      const data = await getBookingSummary(token);
      setBookings(data);
      setError('');
    } catch (err) {
      setError('Failed to fetch bookings');
      console.error('Error fetching bookings:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckIn = (booking) => {
    setSelectedBooking(booking);
    setShowPhotoCapture(true);
  };

  const handlePhotoCapture = async (photoFile) => {
    if (!selectedBooking) return;

    try {
      setCheckingIn(true);
      const token = localStorage.getItem('access_token');
      await checkinBooking(selectedBooking.booking_id, photoFile, token);
      
      // Refresh bookings
      await fetchBookings();
      
      setShowPhotoCapture(false);
      setSelectedBooking(null);
      alert('Guest checked in successfully!');
    } catch (err) {
      setError('Failed to check in guest. Please try again.');
      console.error('Check-in error:', err);
    } finally {
      setCheckingIn(false);
    }
  };

  const handleClosePhotoCapture = () => {
    setShowPhotoCapture(false);
    setSelectedBooking(null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'Accepted':
        return 'bg-blue-100 text-blue-800';
      case 'Checked In':
        return 'bg-green-100 text-green-800';
      case 'Checked Out':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const canCheckIn = (booking) => {
    return booking.status === 'Accepted' || booking.status === 'Pending';
  };

  if (loading) {
    return (
      <div className="flex">
        <AdminSidebar />
        <div className="flex-1 ml-64">
          <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
            <div className="text-center">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600 mx-auto"></div>
              <p className="mt-6 text-gray-600 text-lg font-medium">Loading bookings...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex">
      <AdminSidebar />
      <div className="flex-1 ml-64">
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="text-center">
                <h1 className="text-3xl font-bold mb-2">🏨 Guest Check-In Management</h1>
                <p className="text-lg opacity-90">Manage guest check-ins with photo capture</p>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                <p className="text-red-600">{error}</p>
              </div>
            )}

            {/* Bookings Grid */}
            {bookings.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl shadow-lg">
                <div className="text-gray-400 text-8xl mb-6">🏨</div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">No Bookings Found</h3>
                <p className="text-gray-600 text-lg">No bookings are currently available for check-in.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {bookings.map((booking) => (
                  <div
                    key={booking.booking_id}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                  >
                    {/* Guest Photo */}
                    <div className="h-48 bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
                      {booking.guest_photo ? (
                        <img
                          src={`${process.env.REACT_APP_API_URL || 'http://127.0.0.1:8002'}${booking.guest_photo}`}
                          alt="Guest photo"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="text-center text-gray-500">
                          <div className="text-6xl mb-2">👤</div>
                          <p className="text-sm">No photo</p>
                        </div>
                      )}
                    </div>

                    {/* Booking Details */}
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900">
                            {booking.user?.name || 'Guest User'}
                          </h3>
                          <p className="text-gray-600 text-sm">
                            Room {booking.room?.room_number} - {booking.room?.type}
                          </p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(booking.status)}`}>
                          {booking.status}
                        </span>
                      </div>

                      <div className="space-y-2 text-sm text-gray-600 mb-4">
                        <div className="flex justify-between">
                          <span>Check-in:</span>
                          <span className="font-medium">{new Date(booking.checkin_date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Check-out:</span>
                          <span className="font-medium">{new Date(booking.checkout_date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Duration:</span>
                          <span className="font-medium">{booking.total_days} days</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Total Cost:</span>
                          <span className="font-medium">₹{booking.total_cost}</span>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2">
                        {canCheckIn(booking) ? (
                          <button
                            onClick={() => handleCheckIn(booking)}
                            disabled={checkingIn}
                            className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold text-sm"
                          >
                            {checkingIn ? 'Checking In...' : '📸 Check In'}
                          </button>
                        ) : (
                          <button
                            disabled
                            className="flex-1 px-4 py-2 bg-gray-300 text-gray-500 rounded-lg cursor-not-allowed font-semibold text-sm"
                          >
                            {booking.status === 'Checked In' ? '✅ Already Checked In' : '❌ Cannot Check In'}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Photo Capture Modal */}
      {showPhotoCapture && (
        <PhotoCapture
          onPhotoCapture={handlePhotoCapture}
          onClose={handleClosePhotoCapture}
        />
      )}
    </div>
  );
};

export default CheckInManagement;
