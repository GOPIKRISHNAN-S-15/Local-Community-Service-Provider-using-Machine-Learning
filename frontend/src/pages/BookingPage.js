import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import { FaCalendar, FaClock, FaMoneyBillWave, FaUser, FaPhone, FaMapMarkerAlt, FaStar, FaInfoCircle, FaCheckCircle } from 'react-icons/fa';

const BookingPage = () => {
  const navigate = useNavigate();
  const { providerId } = useParams();
  const [provider, setProvider] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [availableTimeSlots, setAvailableTimeSlots] = useState([]);
  const [selectedSlots, setSelectedSlots] = useState([]);
  const [formData, setFormData] = useState({
    date: '',
    user_upi_id: '',
    service_description: '',
    payment_mode: 'Online'
  });

  // All possible time slots
  const allTimeSlots = [
    '09:00 AM - 10:00 AM',
    '10:00 AM - 11:00 AM',
    '11:00 AM - 12:00 PM',
    '12:00 PM - 01:00 PM',
    '02:00 PM - 03:00 PM',
    '03:00 PM - 04:00 PM',
    '04:00 PM - 05:00 PM',
    '05:00 PM - 06:00 PM'
  ];

  useEffect(() => {
    fetchProvider();
  }, [providerId]);

  useEffect(() => {
    // Initialize with all time slots
    setAvailableTimeSlots(allTimeSlots);
  }, []);

  useEffect(() => {
    // Fetch available time slots when date or provider changes
    if (formData.date && providerId) {
      fetchAvailableTimeSlots();
    } else {
      // Reset to all time slots if no date is selected
      setAvailableTimeSlots(allTimeSlots);
      // Reset selected slots if no date
      setSelectedSlots([]);
    }
  }, [formData.date, providerId]);

  const fetchProvider = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/providers/${providerId}`,
        { withCredentials: true }
      );
      setProvider(response.data.provider);
      setLoading(false);
    } catch (error) {
      toast.error('Failed to load provider details');
      navigate('/services');
    }
  };

  const fetchAvailableTimeSlots = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/bookings/available_slots?provider_id=${providerId}&date=${formData.date}`,
        { withCredentials: true }
      );

      if (response.data.success) {
        setAvailableTimeSlots(response.data.available_slots);

        // Remove any selected slots that are no longer available
        setSelectedSlots(prev => prev.filter(slot => response.data.available_slots.includes(slot)));
      }
    } catch (error) {
      console.error('Failed to fetch available time slots:', error);
      // Fallback to all time slots if API fails
      setAvailableTimeSlots(allTimeSlots);
    }
  };

  const toggleSlotSelection = (slot) => {
    setSelectedSlots(prev => {
      if (prev.includes(slot)) {
        // Remove slot
        return prev.filter(s => s !== slot);
      } else {
        // Add slot
        return [...prev, slot];
      }
    });
  };

  const calculateTotalAmount = () => {
    if (!provider) return 0;
    return provider.hourly_rate * selectedSlots.length;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate required fields
    if (!formData.date) {
      toast.error('Please select a date');
      return;
    }

    if (selectedSlots.length === 0) {
      toast.error('Please select at least one time slot');
      return;
    }

    // Validate UPI ID format only for Online Payment
    if (formData.payment_mode === 'Online' && !formData.user_upi_id.includes('@')) {
      toast.error('Please enter a valid UPI ID (e.g., username@okaxis)');
      return;
    }

    setSubmitting(true);

    try {
      const response = await axios.post(
        'http://localhost:5000/api/bookings/create',
        {
          provider_id: parseInt(providerId),
          date: formData.date,
          time_slot: selectedSlots.join(', '),
          hours_booked: selectedSlots.length,
          user_upi_id: formData.payment_mode === 'Online' ? formData.user_upi_id : '',
          payment_mode: formData.payment_mode,
          service_description: formData.service_description
        },
        { withCredentials: true }
      );

      if (response.data.success) {
        toast.success('Booking created successfully!', {
          position: "top-right",
          autoClose: 3000,
        });

        // If payment mode is Offline (Cash on Service), redirect to bookings list
        // Otherwise, proceed to payment page
        if (formData.payment_mode === 'Offline') {
          navigate('/bookings');
        } else {
          navigate(`/payment/${response.data.booking.id}`);
        }
      } else {
        toast.error(response.data.error || 'Failed to create booking');
      }
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to create booking');
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-purple-600"></div>
      </div>
    );
  }

  if (!provider) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Provider Not Found</h2>
          <button
            onClick={() => navigate('/services')}
            className="px-6 py-3 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700"
          >
            Back to Services
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden"
        >
          {/* Provider Info Header */}
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-8 text-white">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h1 className="text-3xl font-bold mb-2">{provider.name}</h1>
                <p className="text-blue-100 mb-4">{provider.service_type}</p>
                <div className="flex flex-wrap gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <FaMapMarkerAlt />
                    <span>{provider.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaPhone />
                    <span>{provider.contact}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaStar className="text-yellow-300" />
                    <span>{provider.rating} / 5.0</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm opacity-90">Hourly Rate</div>
                <div className="text-3xl font-bold">₹{provider.hourly_rate}</div>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            {/* Date Selection */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300 flex items-center gap-2">
                <FaCalendar className="text-purple-600" />
                Select Date
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:border-purple-500 focus:outline-none transition-all"
              />
            </div>

            {/* Time Slots Selection */}
            <div>
              <label className="block text-sm font-semibold mb-3 text-gray-700 dark:text-gray-300 flex items-center gap-2">
                <FaClock className="text-purple-600" />
                Select Time Slots ({selectedSlots.length} selected)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {allTimeSlots.map((slot) => {
                  const isAvailable = availableTimeSlots.includes(slot);
                  const isSelected = selectedSlots.includes(slot);

                  return (
                    <motion.button
                      key={slot}
                      type="button"
                      onClick={() => isAvailable && toggleSlotSelection(slot)}
                      disabled={!isAvailable}
                      whileHover={isAvailable ? { scale: 1.05 } : {}}
                      whileTap={isAvailable ? { scale: 0.95 } : {}}
                      className={`p-3 rounded-xl font-semibold text-sm transition-all border-2 ${isSelected
                        ? 'bg-purple-600 text-white border-purple-600 shadow-lg'
                        : isAvailable
                          ? 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:border-purple-400'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-600 border-gray-200 dark:border-gray-700 cursor-not-allowed'
                        }`}
                    >
                      {isSelected && <FaCheckCircle className="inline mr-1" />}
                      {slot}
                    </motion.button>
                  );
                })}
              </div>
              {!formData.date && (
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
                  <FaInfoCircle />
                  Please select a date first to see available time slots
                </p>
              )}
            </div>

            {/* Service Description */}
            <div>
              <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
                Service Description (Optional)
              </label>
              <textarea
                name="service_description"
                value={formData.service_description}
                onChange={handleChange}
                rows="3"
                className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:border-purple-500 focus:outline-none transition-all resize-none"
                placeholder="Any specific requirements or details..."
              />
            </div>

            {/* Payment Mode */}
            <div>
              <label className="block text-sm font-semibold mb-3 text-gray-700 dark:text-gray-300">
                Payment Mode
              </label>
              <div className="grid grid-cols-2 gap-4">
                <motion.button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, payment_mode: 'Online' }))}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`p-4 rounded-xl font-semibold transition-all border-2 ${formData.payment_mode === 'Online'
                    ? 'bg-purple-600 text-white border-purple-600 shadow-lg'
                    : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:border-purple-400'
                    }`}
                >
                  Online Payment (UPI)
                </motion.button>
                <motion.button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, payment_mode: 'Offline' }))}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`p-4 rounded-xl font-semibold transition-all border-2 ${formData.payment_mode === 'Offline'
                    ? 'bg-green-600 text-white border-green-600 shadow-lg'
                    : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:border-green-400'
                    }`}
                >
                  Cash on Service
                </motion.button>
              </div>
            </div>

            {/* UPI ID (only for Online Payment) */}
            {formData.payment_mode === 'Online' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300 flex items-center gap-2">
                  <FaUser className="text-purple-600" />
                  Your UPI ID
                </label>
                <input
                  type="text"
                  name="user_upi_id"
                  value={formData.user_upi_id}
                  onChange={handleChange}
                  required={formData.payment_mode === 'Online'}
                  className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:border-purple-500 focus:outline-none transition-all"
                  placeholder="yourname@okaxis"
                />
                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                  Enter your UPI ID for payment confirmation
                </p>
              </motion.div>
            )}

            {/* Price Summary */}
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-700 dark:to-gray-800 rounded-xl p-6 border-2 border-purple-200 dark:border-purple-800">
              <h3 className="text-lg font-bold mb-4 text-gray-800 dark:text-white">Booking Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Hourly Rate:</span>
                  <span className="font-semibold text-gray-800 dark:text-white">₹{provider.hourly_rate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Time Slots Selected:</span>
                  <span className="font-semibold text-gray-800 dark:text-white">{selectedSlots.length} slot(s)</span>
                </div>
                <div className="flex justify-between pt-3 border-t-2 border-purple-200 dark:border-purple-800">
                  <span className="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2">
                    <FaMoneyBillWave className="text-green-600" />
                    Total Amount:
                  </span>
                  <span className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                    ₹{calculateTotalAmount()}
                  </span>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => navigate('/services')}
                className="flex-1 py-4 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting || selectedSlots.length === 0}
                className="flex-1 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-bold hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <FaCalendar />
                    Confirm Booking
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default BookingPage;