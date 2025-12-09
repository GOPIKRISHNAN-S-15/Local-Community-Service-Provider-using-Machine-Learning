import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import { FaCalendar, FaClock, FaMoneyBillWave, FaCheckCircle, FaHourglassHalf, FaTimesCircle, FaSyncAlt, FaExclamationTriangle, FaInfoCircle, FaStar, FaBell } from 'react-icons/fa';

const BookingsListPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState('all'); // all, pending, paid, completed
  const [userId, setUserId] = useState(null);
  const [showReviewSuccess, setShowReviewSuccess] = useState(false);

  useEffect(() => {
    fetchUserId();

    // Check if we came from feedback page
    if (location.state && location.state.fromFeedback) {
      setShowReviewSuccess(true);
      // Show success message
      if (location.state.message) {
        toast.success(location.state.message);
      }
      // Clear the state after showing the message
      window.history.replaceState({}, document.title, location.pathname);
    }
  }, []);

  useEffect(() => {
    if (userId) {
      fetchBookings();
    }
  }, [userId, location.key]); // Refresh when location key changes (new navigation)

  const fetchUserId = async () => {
    try {
      const response = await axios.get(
        'http://localhost:5000/api/check-auth',
        { withCredentials: true }
      );
      if (response.data.authenticated) {
        setUserId(response.data.user.id);
      } else {
        navigate('/login');
      }
    } catch (error) {
      navigate('/login');
    }
  };

  const fetchBookings = async () => {
    try {
      setRefreshing(true);
      const response = await axios.get(
        `http://localhost:5000/api/bookings/user/${userId}`,
        { withCredentials: true }
      );
      setBookings(response.data.bookings || []);
      setLoading(false);
      setRefreshing(false);
    } catch (error) {
      toast.error('Failed to load bookings');
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Add a function to refresh bookings from outside
  const refreshBookings = () => {
    if (userId) {
      fetchBookings();
      toast.info('Bookings refreshed!');
    }
  };

  // Expose refresh function to window for external calls
  useEffect(() => {
    window.refreshUserBookings = refreshBookings;
    return () => {
      delete window.refreshUserBookings;
    };
  }, [userId]);

  const handleRefresh = () => {
    if (userId) {
      fetchBookings();
      toast.info('Refreshing bookings...');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'Approved':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Booked':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Cancelled':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getPaymentStatusColor = (status) => {
    return status === 'Paid'
      ? 'bg-green-100 text-green-800 border-green-300'
      : 'bg-orange-100 text-orange-800 border-orange-300';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Completed':
        return <FaCheckCircle className="text-green-600" />;
      case 'Approved':
        return <FaCheckCircle className="text-blue-600" />;
      case 'Booked':
        return <FaHourglassHalf className="text-yellow-600" />;
      case 'Cancelled':
        return <FaTimesCircle className="text-red-600" />;
      default:
        return <FaHourglassHalf />;
    }
  };

  const formatDelayNotification = (serviceDescription) => {
    if (!serviceDescription || !serviceDescription.includes('[DELAY NOTIFICATION]')) {
      return null;
    }

    // Extract the delay notification part
    const parts = serviceDescription.split('[DELAY NOTIFICATION]');
    if (parts.length < 2) return null;

    const delayInfo = parts[1].split('\n')[0]; // Get first line after DELAY NOTIFICATION
    return delayInfo;
  };

  const filteredBookings = bookings.filter(booking => {
    if (filter === 'all') return true;
    if (filter === 'pending') return booking.payment_status === 'Pending';
    if (filter === 'paid') return booking.payment_status === 'Paid';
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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header with enhanced styling */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                My Bookings
              </h1>
              <p className="text-gray-600 mt-2">View and manage all your service bookings</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleRefresh}
              disabled={refreshing}
              className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-2xl font-bold hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 transition-all shadow-lg"
            >
              <FaSyncAlt className={refreshing ? 'animate-spin' : ''} />
              Refresh
            </motion.button>
          </div>
          <div className="h-1 w-32 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"></div>
        </motion.div>

        {/* Review Success Message */}
        {showReviewSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-5 bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 rounded-2xl flex items-center gap-4 shadow-md"
          >
            <FaStar className="text-green-500 text-3xl flex-shrink-0" />
            <div className="flex-1">
              <p className="font-bold text-green-800 text-lg">Review Submitted Successfully!</p>
              <p className="text-green-700">Thank you for your feedback. Your review has been recorded.</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowReviewSuccess(false)}
              className="text-green-500 hover:text-green-700 text-2xl flex-shrink-0"
            >
              ✕
            </motion.button>
          </motion.div>
        )}

        {/* Filters with enhanced styling */}
        <div className="mb-8 flex flex-wrap gap-3">
          {['all', 'pending', 'paid', 'completed'].map((filterType) => (
            <motion.button
              key={filterType}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(filterType)}
              className={`px-6 py-3 rounded-2xl font-bold transition-all shadow-md ${filter === filterType
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-purple-300 hover:shadow-lg'
                }`}
            >
              {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
            </motion.button>
          ))}
        </div>

        {/* Bookings List */}
        {filteredBookings.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-16 text-center border border-purple-100 dark:border-purple-800 transition-colors duration-300"
          >
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse"
              }}
              className="text-7xl mb-6"
            >
              📅
            </motion.div>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">No Bookings Found</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8 text-lg">You haven't made any bookings yet</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/services')}
              className="px-10 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-2xl font-bold hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl text-lg"
            >
              Browse Services
            </motion.button>
          </motion.div>
        ) : (
          <div className="space-y-6">
            {filteredBookings.map((booking, index) => (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{
                  y: -5,
                  boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                }}
                className="bg-white rounded-3xl shadow-lg overflow-hidden transition-all duration-300 border border-purple-100"
              >
                <div className="p-7">
                  {/* Header Row */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
                        {booking.provider_name}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 text-lg">{booking.provider_service_type}</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <span className={`px-5 py-2 rounded-2xl border-2 font-bold text-sm flex items-center gap-2 shadow-sm ${getStatusColor(booking.status)}`}>
                        {getStatusIcon(booking.status)}
                        {booking.status}
                      </span>
                      <span className={`px-5 py-2 rounded-2xl border-2 font-bold text-sm shadow-sm ${getPaymentStatusColor(booking.payment_status)}`}>
                        {booking.payment_status}
                      </span>
                    </div>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-6">
                    <div className="flex items-center gap-4 p-4 bg-purple-50 dark:bg-purple-900/30 rounded-2xl">
                      <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                        <FaCalendar className="text-purple-600 text-xl" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-wide">Date</p>
                        <p className="font-bold text-gray-800 dark:text-white">{booking.date}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-2xl">
                      <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                        <FaClock className="text-blue-600 text-xl" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-wide">Time</p>
                        <p className="font-bold text-gray-800 dark:text-white">{booking.time_slot}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-orange-50 dark:bg-orange-900/30 rounded-2xl">
                      <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                        <FaHourglassHalf className="text-orange-600 text-xl" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-wide">Hours</p>
                        <p className="font-bold text-gray-800 dark:text-white">{booking.hours_booked}h</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-green-50 dark:bg-green-900/30 rounded-2xl">
                      <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                        <FaMoneyBillWave className="text-green-600 text-xl" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-wide">Amount</p>
                        <p className="font-bold text-green-600 text-lg">₹{booking.total_amount}</p>
                      </div>
                    </div>
                  </div>

                  {/* Service Description */}
                  {booking.service_description && (
                    <div className="mb-6 p-5 bg-gray-50 rounded-2xl border border-gray-200">
                      <p className="text-sm text-gray-600 font-bold mb-2 flex items-center gap-2">
                        <FaInfoCircle className="text-purple-500" />
                        Service Description:
                      </p>
                      <p className="text-gray-800">{booking.service_description}</p>
                    </div>
                  )}

                  {/* Delay Notification Display */}
                  {booking.service_description && booking.service_description.includes('[DELAY NOTIFICATION]') && (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="mb-6 p-5 bg-gradient-to-r from-orange-50 to-amber-50 border-l-4 border-orange-500 rounded-2xl shadow-sm"
                    >
                      <div className="flex items-start gap-4">
                        <FaExclamationTriangle className="text-orange-500 text-2xl mt-0.5 flex-shrink-0" />
                        <div className="flex-1">
                          <h4 className="font-bold text-orange-800 flex items-center gap-2 text-lg">
                            <FaBell className="text-orange-600" />
                            Service Delay Notification
                          </h4>
                          <p className="text-orange-700 mt-2">
                            {formatDelayNotification(booking.service_description)}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-4 pt-6 border-t border-gray-200">
                    {booking.payment_status === 'Pending' && booking.status === 'Booked' && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate(`/payment/${booking.id}`)}
                        className="px-6 py-3 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-2xl font-bold hover:from-green-700 hover:to-teal-700 transition-all shadow-lg"
                      >
                        Complete Payment
                      </motion.button>
                    )}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => navigate(`/provider/${booking.provider_id}`)}
                      className="px-6 py-3 border-2 border-purple-600 text-purple-600 rounded-2xl font-bold hover:bg-purple-50 transition-all shadow-sm"
                    >
                      View Provider
                    </motion.button>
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

export default BookingsListPage;