import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import {
  FaCalendar, FaClock, FaUser, FaPhone, FaCheckCircle,
  FaHourglassHalf, FaTimesCircle, FaExclamationTriangle,
  FaSyncAlt, FaBell, FaInfoCircle, FaStar, FaMapMarkerAlt, FaRupeeSign
} from 'react-icons/fa';

const ProviderBookingsPage = () => {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState('all'); // all, booked, approved, completed, cancelled
  const [providerId, setProviderId] = useState(null);
  const [provider, setProvider] = useState(null);
  const [delayForm, setDelayForm] = useState({
    bookingId: null,
    delay_reason: '',
    estimated_delay: ''
  });
  const [showDelayForm, setShowDelayForm] = useState(false);

  useEffect(() => {
    fetchProviderId();
  }, []);

  useEffect(() => {
    if (providerId) {
      fetchBookings();
      fetchProviderDetails();
    }
  }, [providerId]);

  const fetchProviderId = async () => {
    try {
      const response = await axios.get(
        'http://localhost:5000/api/check-auth',
        { withCredentials: true }
      );
      if (response.data.authenticated && response.data.is_provider) {
        setProviderId(response.data.user.id);
        setProvider(response.data.user);
      } else {
        navigate('/provider/login');
      }
    } catch (error) {
      navigate('/provider/login');
    }
  };

  const fetchProviderDetails = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/providers/${providerId}`,
        { withCredentials: true }
      );
      setProvider(response.data.provider);
    } catch (error) {
      console.error('Error fetching provider details:', error);
    }
  };

  const fetchBookings = async () => {
    try {
      setRefreshing(true);
      const response = await axios.get(
        `http://localhost:5000/api/bookings/provider/${providerId}`,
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

  const handleRefresh = () => {
    if (providerId) {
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

  const filteredBookings = bookings.filter(booking => {
    if (filter === 'all') return true;
    return booking.status.toLowerCase() === filter;
  });

  const handleDelaySubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.put(
        `http://localhost:5000/api/bookings/${delayForm.bookingId}/delay`,
        {
          delay_reason: delayForm.delay_reason,
          estimated_delay: delayForm.estimated_delay
        },
        { withCredentials: true }
      );

      if (response.data.success) {
        toast.success('Delay notification sent to user!', {
          position: "top-right",
          autoClose: 5000,
        });
        setShowDelayForm(false);
        setDelayForm({ bookingId: null, delay_reason: '', estimated_delay: '' });
        fetchBookings(); // Refresh bookings
      }
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to send delay notification');
    }
  };

  const openDelayForm = (bookingId) => {
    setDelayForm({
      bookingId: bookingId,
      delay_reason: '',
      estimated_delay: ''
    });
    setShowDelayForm(true);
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

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-green-50 to-teal-50 py-8 px-4">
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
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
                My Bookings
              </h1>
              <p className="text-gray-600 mt-2">View and manage all your service bookings</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleRefresh}
              disabled={refreshing}
              className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-2xl font-bold hover:from-green-700 hover:to-teal-700 disabled:opacity-50 transition-all shadow-lg"
            >
              <FaSyncAlt className={refreshing ? 'animate-spin' : ''} />
              Refresh
            </motion.button>
          </div>
          <div className="h-1 w-32 bg-gradient-to-r from-green-500 to-teal-500 rounded-full"></div>

          {/* Provider Info */}
          {provider && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-6 p-5 bg-white rounded-2xl shadow-md flex flex-wrap items-center gap-5 border border-green-100"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                  {provider.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-lg">{provider.name}</h3>
                  <p className="text-gray-600">{provider.service_type}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-800 rounded-full">
                <FaStar className="text-yellow-500" />
                <span className="font-bold">{provider.rating || 'No ratings yet'} ({provider.total_jobs || 0} jobs)</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-800 rounded-full">
                <FaMapMarkerAlt className="text-blue-600" />
                <span>{provider.location || 'Chennai'}</span>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Delay Notification Form Modal */}
        {showDelayForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-7"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                  <FaExclamationTriangle className="text-orange-500" />
                  Notify Delay
                </h3>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setShowDelayForm(false)}
                  className="text-gray-500 hover:text-gray-700 text-3xl"
                >
                  ×
                </motion.button>
              </div>

              <form onSubmit={handleDelaySubmit} className="space-y-5">
                <div>
                  <label className="block text-lg font-bold mb-3 text-gray-700">
                    Delay Reason
                  </label>
                  <textarea
                    value={delayForm.delay_reason}
                    onChange={(e) => setDelayForm({ ...delayForm, delay_reason: e.target.value })}
                    required
                    rows="4"
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:border-green-500 focus:outline-none transition-all shadow-sm"
                    placeholder="Explain the reason for the delay..."
                  />
                </div>

                <div>
                  <label className="block text-lg font-bold mb-3 text-gray-700">
                    Estimated Delay (minutes)
                  </label>
                  <input
                    type="number"
                    value={delayForm.estimated_delay}
                    onChange={(e) => setDelayForm({ ...delayForm, estimated_delay: e.target.value })}
                    min="1"
                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:border-green-500 focus:outline-none transition-all shadow-sm"
                    placeholder="Estimated delay in minutes"
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => setShowDelayForm(false)}
                    className="flex-1 py-4 border-2 border-gray-300 text-gray-700 rounded-2xl font-bold hover:bg-gray-50 transition-all shadow-sm"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="flex-1 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-2xl font-bold hover:from-orange-600 hover:to-red-600 transition-all flex items-center justify-center gap-3 shadow-lg"
                  >
                    <FaBell />
                    Send Notification
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}

        {/* Filters with enhanced styling */}
        <div className="mb-8 flex flex-wrap gap-3">
          {['all', 'booked', 'approved', 'completed', 'cancelled'].map((filterType) => (
            <motion.button
              key={filterType}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(filterType)}
              className={`px-6 py-3 rounded-2xl font-bold transition-all shadow-md ${filter === filterType
                  ? 'bg-gradient-to-r from-green-600 to-teal-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-green-300 hover:shadow-lg'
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
            className="bg-white rounded-3xl shadow-xl p-16 text-center border border-green-100"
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
            <h2 className="text-3xl font-bold text-gray-800 mb-4">No Bookings Found</h2>
            <p className="text-gray-600 mb-8 text-lg">You don't have any bookings yet</p>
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
                className="bg-white rounded-3xl shadow-lg overflow-hidden transition-all duration-300 border border-green-100"
              >
                <div className="p-7">
                  {/* Header Row */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-3">
                        {booking.user_name}
                        <span className="text-sm bg-purple-100 text-purple-800 px-3 py-1 rounded-full font-bold">
                          <FaStar className="inline mr-1" />
                          {booking.user_rating || 'New User'}
                        </span>
                      </h3>
                      <p className="text-gray-600">{booking.user_email}</p>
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
                    <div className="flex items-center gap-4 p-4 bg-green-50 rounded-2xl">
                      <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                        <FaCalendar className="text-green-600 text-xl" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 uppercase tracking-wide">Date</p>
                        <p className="font-bold text-gray-800">{booking.date}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-teal-50 rounded-2xl">
                      <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
                        <FaClock className="text-teal-600 text-xl" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 uppercase tracking-wide">Time</p>
                        <p className="font-bold text-gray-800">{booking.time_slot}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-orange-50 rounded-2xl">
                      <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                        <FaHourglassHalf className="text-orange-600 text-xl" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 uppercase tracking-wide">Hours</p>
                        <p className="font-bold text-gray-800">{booking.hours_booked}h</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-purple-50 rounded-2xl">
                      <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                        <FaRupeeSign className="text-purple-600 text-xl" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 uppercase tracking-wide">Amount</p>
                        <p className="font-bold text-purple-600 text-lg">₹{booking.total_amount}</p>
                      </div>
                    </div>
                  </div>

                  {/* User Contact Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                    <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-2xl">
                      <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                        <FaPhone className="text-blue-600 text-xl" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 uppercase tracking-wide">User Phone</p>
                        <p className="font-bold text-gray-800">{booking.user_phone || 'Not provided'}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-green-50 rounded-2xl">
                      <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                        <FaUser className="text-green-600 text-xl" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 uppercase tracking-wide">User UPI</p>
                        <p className="font-bold text-gray-800 text-sm">{booking.user_upi_id || 'Not provided'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Service Description */}
                  {booking.service_description && (
                    <div className="mb-6 p-5 bg-gray-50 rounded-2xl border border-gray-200">
                      <p className="text-sm text-gray-600 font-bold mb-2 flex items-center gap-2">
                        <FaInfoCircle className="text-green-600" />
                        Service Description:
                      </p>
                      <p className="text-gray-800">{booking.service_description}</p>
                    </div>
                  )}

                  {/* Delay Notification Display for Users */}
                  {booking.service_description && booking.service_description.includes('[DELAY NOTIFICATION]') && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="mb-6 p-5 bg-gradient-to-r from-orange-50 to-amber-50 border-l-4 border-orange-500 rounded-2xl shadow-sm"
                    >
                      <div className="flex items-start gap-4">
                        <FaExclamationTriangle className="text-orange-500 text-2xl mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="font-bold text-orange-800 flex items-center gap-2 text-lg">
                            <FaBell className="text-orange-600" />
                            Delay Notification
                          </h4>
                          <p className="text-orange-700 mt-2 text-sm">
                            {formatDelayNotification(booking.service_description)}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-4 pt-6 border-t border-gray-200">
                    {booking.status === 'Booked' && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => openDelayForm(booking.id)}
                        className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-2xl font-bold hover:from-orange-600 hover:to-red-600 transition-all flex items-center gap-2 shadow-lg"
                      >
                        <FaExclamationTriangle />
                        Notify Delay
                      </motion.button>
                    )}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => navigate(`/user/${booking.user_id}`)}
                      className="px-6 py-3 border-2 border-green-600 text-green-600 rounded-2xl font-bold hover:bg-green-50 transition-all flex items-center gap-2 shadow-sm"
                    >
                      <FaPhone />
                      Contact User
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

export default ProviderBookingsPage;