import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import { FaCheckCircle, FaMoneyBillWave, FaCopy, FaInfoCircle, FaQrcode } from 'react-icons/fa';

const PaymentPage = () => {
  const navigate = useNavigate();
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [confirming, setConfirming] = useState(false);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    fetchUserId();
  }, []);

  useEffect(() => {
    if (userId) {
      fetchBookingDetails();
    }
  }, [userId, bookingId]);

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

  const fetchBookingDetails = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/bookings/user/${userId}`,
        { withCredentials: true }
      );
      const foundBooking = response.data.bookings.find(b => b.id === parseInt(bookingId));
      if (foundBooking) {
        setBooking(foundBooking);
      }
      setLoading(false);
    } catch (error) {
      toast.error('Failed to load booking details');
      setLoading(false);
    }
  };

  const handlePaymentConfirmation = async () => {
    setConfirming(true);
    try {
      const response = await axios.post(
        'http://localhost:5000/api/bookings/payment/confirm',
        { booking_id: parseInt(bookingId) },
        { withCredentials: true }
      );

      if (response.data.success) {
        toast.success('Payment confirmed successfully!', {
          position: "top-right",
          autoClose: 3000,
        });
        // Force page reload to refresh bookings
        setTimeout(() => {
          window.location.href = '/bookings';
        }, 1500);
      }
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to confirm payment');
    } finally {
      setConfirming(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!', {
      position: "top-right",
      autoClose: 2000,
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-purple-600"></div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Booking Not Found</h2>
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

  const demoUPIId = booking.provider_upi_id || 'provider@upi';

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-green-50 to-teal-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4 transition-colors duration-300">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden transition-colors duration-300"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-green-600 to-teal-600 p-8 text-white text-center">
            <FaMoneyBillWave className="text-6xl mx-auto mb-4" />
            <h1 className="text-3xl font-bold mb-2">Payment</h1>
            <p className="opacity-90">Complete your payment to confirm booking</p>
          </div>

          {/* Booking Summary */}
          <div className="p-8 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Booking Summary</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-300">Provider:</span>
                <span className="font-semibold text-gray-800 dark:text-white">{booking.provider_name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-300">Service:</span>
                <span className="font-semibold text-gray-800 dark:text-white">{booking.provider_service_type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-300">Date:</span>
                <span className="font-semibold text-gray-800 dark:text-white">{booking.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-300">Time Slot:</span>
                <span className="font-semibold text-gray-800 dark:text-white">{booking.time_slot}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-300">Hours Booked:</span>
                <span className="font-semibold text-gray-800 dark:text-white">{booking.hours_booked} hour(s)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-300">Your UPI ID:</span>
                <span className="font-mono font-semibold text-purple-600">{booking.user_upi_id}</span>
              </div>
              <div className="flex justify-between pt-3 border-t-2 border-gray-200">
                <span className="text-lg font-bold text-gray-800 dark:text-white">Total Amount:</span>
                <span className="text-2xl font-bold text-green-600">₹{booking.total_amount}</span>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="p-8">
            <h2 className="text-xl font-bold mb-6 text-gray-800 dark:text-white text-center">Pay via UPI</h2>

            {/* QR Code Section */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-8"
            >
              <div className="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-2xl p-8 border-2 border-purple-200 dark:border-purple-700 shadow-lg">
                <div className="text-center mb-4">
                  <p className="text-gray-700 dark:text-gray-300 font-semibold mb-2 flex items-center justify-center gap-2">
                    <FaQrcode className="text-purple-600" />
                    Scan QR Code to Pay
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Use any UPI app (Google Pay, PhonePe, Paytm, etc.)</p>
                </div>

                {/* Demo QR Code */}
                <motion.div
                  animate={{
                    boxShadow: ["0px 0px 0px rgba(168, 85, 247, 0)", "0px 0px 20px rgba(168, 85, 247, 0.5)", "0px 0px 0px rgba(168, 85, 247, 0)"]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="bg-white p-6 rounded-xl mx-auto max-w-xs"
                >
                  <div className="aspect-square bg-white rounded-lg flex items-center justify-center overflow-hidden">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" className="w-full h-full">
                      {/* Simple QR Code Pattern */}
                      <rect width="200" height="200" fill="white" />
                      {/* Corner markers */}
                      <rect x="10" y="10" width="50" height="50" fill="black" />
                      <rect x="20" y="20" width="30" height="30" fill="white" />
                      <rect x="25" y="25" width="20" height="20" fill="black" />

                      <rect x="140" y="10" width="50" height="50" fill="black" />
                      <rect x="150" y="20" width="30" height="30" fill="white" />
                      <rect x="155" y="25" width="20" height="20" fill="black" />

                      <rect x="10" y="140" width="50" height="50" fill="black" />
                      <rect x="20" y="150" width="30" height="30" fill="white" />
                      <rect x="25" y="155" width="20" height="20" fill="black" />

                      {/* Data pattern */}
                      <rect x="70" y="10" width="10" height="10" fill="black" />
                      <rect x="90" y="10" width="10" height="10" fill="black" />
                      <rect x="110" y="10" width="10" height="10" fill="black" />
                      <rect x="80" y="20" width="10" height="10" fill="black" />
                      <rect x="100" y="20" width="10" height="10" fill="black" />
                      <rect x="70" y="30" width="10" height="10" fill="black" />
                      <rect x="90" y="30" width="10" height="10" fill="black" />
                      <rect x="110" y="30" width="10" height="10" fill="black" />

                      <rect x="10" y="70" width="10" height="10" fill="black" />
                      <rect x="30" y="70" width="10" height="10" fill="black" />
                      <rect x="50" y="70" width="10" height="10" fill="black" />
                      <rect x="20" y="80" width="10" height="10" fill="black" />
                      <rect x="40" y="80" width="10" height="10" fill="black" />
                      <rect x="10" y="90" width="10" height="10" fill="black" />
                      <rect x="30" y="90" width="10" height="10" fill="black" />
                      <rect x="50" y="90" width="10" height="10" fill="black" />

                      <rect x="70" y="70" width="10" height="10" fill="black" />
                      <rect x="90" y="70" width="10" height="10" fill="black" />
                      <rect x="110" y="70" width="10" height="10" fill="black" />
                      <rect x="130" y="70" width="10" height="10" fill="black" />
                      <rect x="150" y="70" width="10" height="10" fill="black" />
                      <rect x="170" y="70" width="10" height="10" fill="black" />
                      <rect x="80" y="80" width="10" height="10" fill="black" />
                      <rect x="100" y="80" width="10" height="10" fill="black" />
                      <rect x="120" y="80" width="10" height="10" fill="black" />
                      <rect x="140" y="80" width="10" height="10" fill="black" />
                      <rect x="160" y="80" width="10" height="10" fill="black" />
                      <rect x="180" y="80" width="10" height="10" fill="black" />
                      <rect x="70" y="90" width="10" height="10" fill="black" />
                      <rect x="90" y="90" width="10" height="10" fill="black" />
                      <rect x="110" y="90" width="10" height="10" fill="black" />
                      <rect x="130" y="90" width="10" height="10" fill="black" />
                      <rect x="150" y="90" width="10" height="10" fill="black" />
                      <rect x="170" y="90" width="10" height="10" fill="black" />

                      <rect x="70" y="110" width="10" height="10" fill="black" />
                      <rect x="90" y="110" width="10" height="10" fill="black" />
                      <rect x="110" y="110" width="10" height="10" fill="black" />
                      <rect x="130" y="110" width="10" height="10" fill="black" />
                      <rect x="150" y="110" width="10" height="10" fill="black" />
                      <rect x="170" y="110" width="10" height="10" fill="black" />
                      <rect x="80" y="120" width="10" height="10" fill="black" />
                      <rect x="100" y="120" width="10" height="10" fill="black" />
                      <rect x="120" y="120" width="10" height="10" fill="black" />
                      <rect x="140" y="120" width="10" height="10" fill="black" />
                      <rect x="160" y="120" width="10" height="10" fill="black" />
                      <rect x="180" y="120" width="10" height="10" fill="black" />

                      <rect x="10" y="110" width="10" height="10" fill="black" />
                      <rect x="30" y="110" width="10" height="10" fill="black" />
                      <rect x="50" y="110" width="10" height="10" fill="black" />
                      <rect x="20" y="120" width="10" height="10" fill="black" />
                      <rect x="40" y="120" width="10" height="10" fill="black" />

                      <rect x="70" y="140" width="10" height="10" fill="black" />
                      <rect x="90" y="140" width="10" height="10" fill="black" />
                      <rect x="110" y="140" width="10" height="10" fill="black" />
                      <rect x="130" y="140" width="10" height="10" fill="black" />
                      <rect x="150" y="140" width="10" height="10" fill="black" />
                      <rect x="170" y="140" width="10" height="10" fill="black" />
                      <rect x="80" y="150" width="10" height="10" fill="black" />
                      <rect x="100" y="150" width="10" height="10" fill="black" />
                      <rect x="120" y="150" width="10" height="10" fill="black" />
                      <rect x="140" y="150" width="10" height="10" fill="black" />
                      <rect x="160" y="150" width="10" height="10" fill="black" />
                      <rect x="180" y="150" width="10" height="10" fill="black" />
                      <rect x="70" y="160" width="10" height="10" fill="black" />
                      <rect x="90" y="160" width="10" height="10" fill="black" />
                      <rect x="110" y="160" width="10" height="10" fill="black" />
                      <rect x="130" y="160" width="10" height="10" fill="black" />
                      <rect x="150" y="160" width="10" height="10" fill="black" />
                      <rect x="170" y="160" width="10" height="10" fill="black" />
                      <rect x="80" y="170" width="10" height="10" fill="black" />
                      <rect x="100" y="170" width="10" height="10" fill="black" />
                      <rect x="120" y="170" width="10" height="10" fill="black" />
                      <rect x="140" y="170" width="10" height="10" fill="black" />
                      <rect x="160" y="170" width="10" height="10" fill="black" />
                      <rect x="180" y="170" width="10" height="10" fill="black" />
                      <rect x="70" y="180" width="10" height="10" fill="black" />
                      <rect x="90" y="180" width="10" height="10" fill="black" />
                      <rect x="110" y="180" width="10" height="10" fill="black" />
                      <rect x="130" y="180" width="10" height="10" fill="black" />
                      <rect x="150" y="180" width="10" height="10" fill="black" />
                      <rect x="170" y="180" width="10" height="10" fill="black" />
                    </svg>
                  </div>
                  <p className="text-center text-xs text-gray-500 mt-4">
                    Scan to pay ₹{booking.total_amount} to {booking.provider_name}
                  </p>
                </motion.div>
              </div>
            </motion.div>

            {/* UPI ID Section */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="mb-8"
            >
              <div className="bg-gray-50 rounded-xl p-6 border-2 border-gray-200 shadow-lg">
                <p className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <FaInfoCircle className="text-blue-600" />
                  Pay to Provider's UPI ID:
                </p>
                <div className="flex items-center gap-3 bg-white p-4 rounded-lg border-2 border-purple-200 shadow-md">
                  <code className="flex-1 text-purple-600 font-mono font-bold text-lg">
                    {demoUPIId}
                  </code>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => copyToClipboard(demoUPIId)}
                    className="p-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all shadow-md hover:shadow-lg"
                    title="Copy UPI ID"
                  >
                    <FaCopy />
                  </motion.button>
                </div>
                <p className="text-xs text-gray-600 mt-3 flex items-center gap-1">
                  <FaInfoCircle className="text-blue-500" />
                  Amount to pay: <strong>₹{booking.total_amount}</strong>
                </p>
              </div>
            </motion.div>

            {/* Instructions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mb-8 bg-blue-50 rounded-xl p-6 border-2 border-blue-200 shadow-md"
            >
              <p className="font-semibold text-blue-800 mb-3 flex items-center gap-2">
                <FaInfoCircle className="text-blue-600" />
                Payment Instructions:
              </p>
              <ol className="text-sm text-blue-700 space-y-2 list-decimal list-inside">
                <li>Scan the QR code or copy the UPI ID</li>
                <li>Open your UPI app (Google Pay, PhonePe, Paytm, etc.)</li>
                <li>Enter amount: <strong>₹{booking.total_amount}</strong></li>
                <li>Complete the payment</li>
                <li>Click "I Have Paid" button below after successful payment</li>
              </ol>
            </motion.div>

            {/* Payment Confirmation Button */}
            <div className="space-y-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handlePaymentConfirmation}
                disabled={confirming || booking.payment_status === 'Paid'}
                className="w-full py-4 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-xl font-bold text-lg hover:from-green-700 hover:to-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-3 shadow-lg"
              >
                {confirming ? (
                  <>
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                    Confirming...
                  </>
                ) : booking.payment_status === 'Paid' ? (
                  <>
                    <FaCheckCircle />
                    Payment Already Confirmed
                  </>
                ) : (
                  <>
                    <FaCheckCircle />
                    I Have Paid
                  </>
                )}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/services')}
                className="w-full py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-all shadow-md"
              >
                Cancel & Go Back
              </motion.button>
            </div>

            {/* Demo Notice */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-6 p-4 bg-yellow-50 border-2 border-yellow-200 rounded-xl"
            >
              <p className="text-sm text-yellow-800">
                <strong>⚠️ Demo Mode:</strong> This is a demonstration. Click "I Have Paid" to simulate payment confirmation without actual transaction.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PaymentPage;