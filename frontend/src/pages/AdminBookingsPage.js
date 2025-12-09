import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import { FaCalendar, FaClock, FaMoneyBillWave, FaCheckCircle, FaHourglassHalf, FaTimesCircle, FaSyncAlt, FaCheck, FaTimes } from 'react-icons/fa';

const AdminBookingsPage = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    checkAuth();
    fetchBookings();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/check-auth', { withCredentials: true });
      if (!response.data.authenticated || !response.data.is_admin) {
        toast.error('Admin access required');
        navigate('/login');
      }
    } catch (error) {
      navigate('/login');
    }
  };

  const fetchBookings = async () => {
    try {
      const response = await axios.get(
        'http://localhost:5000/api/bookings/all',
        { withCredentials: true }
      );
      setBookings(response.data.bookings || []);
      setLoading(false);
    } catch (error) {
      toast.error('Failed to load bookings');
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchBookings();
    setRefreshing(false);
    toast.success('Bookings refreshed');
  };

  const handleApprove = async (bookingId) => {
    try {
      const response = await axios.put(
        `http://localhost:5000/api/bookings/${bookingId}/status`,
        { status: 'Approved' },
        { withCredentials: true }
      );

      if (response.data.success) {
        toast.success('Booking approved successfully!');
        fetchBookings();
      }
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to approve booking');
    }
  };

  const handleReject = async (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        const response = await axios.put(
          `http://localhost:5000/api/bookings/${bookingId}/status`,
          { status: 'Cancelled' },
          { withCredentials: true }
        );

        if (response.data.success) {
          toast.success('Booking cancelled');
          fetchBookings();
        }
      } catch (error) {
        toast.error(error.response?.data?.error || 'Failed to cancel booking');
      }
    }
  };

  const handleComplete = async (bookingId) => {
    try {
      const response = await axios.put(
        `http://localhost:5000/api/bookings/${bookingId}/status`,
        { status: 'Completed' },
        { withCredentials: true }
      );

      if (response.data.success) {
        toast.success('Booking marked as completed');
        fetchBookings();
      }
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to update booking');
    }
  };

  const getStatusIcon = (status) => {
    if (status === 'Completed') return <FaCheckCircle />;
    if (status === 'Cancelled') return <FaTimesCircle />;
    if (status === 'Approved') return <FaCheck />;
    return <FaHourglassHalf />;
  };

  const getStatusColor = (status) => {
    if (status === 'Completed') return 'border-green-500 bg-green-50 text-green-700';
    if (status === 'Cancelled') return 'border-red-500 bg-red-50 text-red-700';
    if (status === 'Approved') return 'border-blue-500 bg-blue-50 text-blue-700';
    return 'border-yellow-500 bg-yellow-50 text-yellow-700';
  };

  const getPaymentStatusColor = (status) => {
    if (status === 'Paid') return 'border-green-500 bg-green-50 text-green-700';
    return 'border-orange-500 bg-orange-50 text-orange-700';
  };

  const filteredBookings = bookings.filter(booking => {
    if (filter === 'all') return true;
    if (filter === 'pending') return booking.status === 'Booked';
    if (filter === 'approved') return booking.status === 'Approved';
    if (filter === 'completed') return booking.status === 'Completed';
    return true;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex justify-between items-center mb-2">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
              All Bookings (Admin)
            </h1>
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="flex items-center gap-2 px-4 py-2 bg-orange-600 text-white rounded-xl font-semibold hover:bg-orange-700 disabled:opacity-50 transition-all"
            >
              <FaSyncAlt className={refreshing ? 'animate-spin' : ''} />
              Refresh
            </button>
          </div>
          <p className="text-gray-600">Manage and approve customer bookings</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <div className="bg-white p-4 rounded-xl shadow">
            <p className="text-gray-600 text-sm">Total</p>
            <p className="text-2xl font-bold text-purple-600">{bookings.length}</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <p className="text-gray-600 text-sm">Pending</p>
            <p className="text-2xl font-bold text-yellow-600">{bookings.filter(b => b.status === 'Booked').length}</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <p className="text-gray-600 text-sm">Approved</p>
            <p className="text-2xl font-bold text-blue-600">{bookings.filter(b => b.status === 'Approved').length}</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <p className="text-gray-600 text-sm">Completed</p>
            <p className="text-2xl font-bold text-green-600">{bookings.filter(b => b.status === 'Completed').length}</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow">
            <p className="text-gray-600 text-sm">Cancelled</p>
            <p className="text-2xl font-bold text-red-600">{bookings.filter(b => b.status === 'Cancelled').length}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 flex gap-3 flex-wrap">
          {['all', 'pending', 'approved', 'completed'].map((filterType) => (
            <button
              key={filterType}
              onClick={() => setFilter(filterType)}
              className={`px-6 py-2 rounded-xl font-semibold transition-all ${filter === filterType
                ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg'
                : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-orange-300'
                }`}
            >
              {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
            </button>
          ))}
        </div>

        {/* Bookings List */}
        {filteredBookings.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-2xl shadow-lg p-12 text-center"
          >
            <div className="text-6xl mb-4">📋</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">No Bookings Found</h2>
            <p className="text-gray-600">No bookings match the selected filter</p>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {filteredBookings.map((booking, index) => (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all"
              >
                <div className="p-6">
                  {/* Header Row */}
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 mb-1">
                        Booking #{booking.id}
                      </h3>
                      <p className="text-gray-600">User: {booking.user_name} ({booking.user_email})</p>
                      <p className="text-gray-600">Provider: {booking.provider_name} - {booking.provider_service_type}</p>
                    </div>
                    <div className="flex gap-2">
                      <span className={`px-4 py-2 rounded-lg border-2 font-semibold text-sm flex items-center gap-2 ${getStatusColor(booking.status)}`}>
                        {getStatusIcon(booking.status)}
                        {booking.status}
                      </span>
                      <span className={`px-4 py-2 rounded-lg border-2 font-semibold text-sm ${getPaymentStatusColor(booking.payment_status)}`}>
                        {booking.payment_status}
                      </span>
                    </div>
                  </div>

                  {/* Details Grid */}
                  <div className="grid md:grid-cols-4 gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <FaCalendar className="text-purple-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Date</p>
                        <p className="font-semibold text-gray-800">{booking.date}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <FaClock className="text-blue-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Time</p>
                        <p className="font-semibold text-gray-800">{booking.time_slot}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                        <FaHourglassHalf className="text-orange-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Hours</p>
                        <p className="font-semibold text-gray-800">{booking.hours_booked}h</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <FaMoneyBillWave className="text-green-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">Amount</p>
                        <p className="font-bold text-green-600 text-lg">₹{booking.total_amount}</p>
                      </div>
                    </div>
                  </div>

                  {/* Service Description */}
                  {booking.service_description && (
                    <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-600 font-semibold mb-1">Service Description:</p>
                      <p className="text-gray-800">{booking.service_description}</p>
                    </div>
                  )}

                  {/* User UPI */}
                  {booking.user_upi_id && (
                    <div className="mb-4 p-4 bg-purple-50 rounded-lg">
                      <p className="text-sm text-gray-600 font-semibold mb-1">User UPI ID:</p>
                      <p className="text-purple-700 font-mono">{booking.user_upi_id}</p>
                    </div>
                  )}

                  {/* Payment Mode */}
                  <div className="mb-4 p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-gray-600 font-semibold mb-1">Payment Mode:</p>
                    <p className="font-semibold text-blue-700">{booking.payment_mode}</p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4 border-t border-gray-200">
                    {booking.status === 'Booked' && booking.payment_status === 'Paid' && (
                      <button
                        onClick={() => handleApprove(booking.id)}
                        className="px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all flex items-center gap-2"
                      >
                        <FaCheck /> Approve
                      </button>
                    )}
                    {booking.status === 'Approved' && (
                      <button
                        onClick={() => handleComplete(booking.id)}
                        className="px-6 py-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-semibold hover:from-green-700 hover:to-emerald-700 transition-all flex items-center gap-2"
                      >
                        <FaCheckCircle /> Complete
                      </button>
                    )}
                    {booking.status !== 'Cancelled' && booking.status !== 'Completed' && (
                      <button
                        onClick={() => handleReject(booking.id)}
                        className="px-6 py-2 border-2 border-red-600 text-red-600 rounded-xl font-semibold hover:bg-red-50 transition-all flex items-center gap-2"
                      >
                        <FaTimes /> Cancel
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminBookingsPage;
