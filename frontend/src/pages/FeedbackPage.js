import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import { FaStar, FaComment, FaUser, FaCalendar, FaCheckCircle, FaRobot, FaChartBar } from 'react-icons/fa';

const FeedbackPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [userId, setUserId] = useState(null);
  const [completedBookings, setCompletedBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [formData, setFormData] = useState({
    rating: 5,
    comment: ''
  });
  const [sentimentResult, setSentimentResult] = useState(null);

  useEffect(() => {
    fetchUserId();
  }, []);

  useEffect(() => {
    if (userId) {
      fetchCompletedBookings();
    }
  }, [userId]);

  const fetchUserId = async () => {
    try {
      const response = await axios.get(
        'http://localhost:5000/api/check-auth',
        { withCredentials: true }
      );
      if (response.data.authenticated && !response.data.is_admin && !response.data.is_provider) {
        setUserId(response.data.user.id);
      } else {
        navigate('/login');
      }
    } catch (error) {
      navigate('/login');
    }
  };

  const fetchCompletedBookings = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/bookings/user/${userId}`,
        { withCredentials: true }
      );

      // Filter for completed bookings that don't have reviews yet
      const completed = response.data.bookings.filter(booking =>
        booking.status === 'Completed' &&
        !booking.has_review
      );

      setCompletedBookings(completed);
      setLoading(false);
    } catch (error) {
      toast.error('Failed to load bookings');
      setLoading(false);
    }
  };

  const analyzeSentiment = async () => {
    if (!formData.comment.trim()) {
      toast.error('Please enter a review comment first');
      return;
    }

    setAnalyzing(true);
    try {
      const response = await axios.post(
        'http://localhost:5000/api/analyze_review',
        { text: formData.comment },
        { withCredentials: true }
      );

      if (response.data.success) {
        setSentimentResult(response.data.sentiment);
        toast.success('Sentiment analyzed successfully!');
      }
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to analyze sentiment');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedBooking) {
      toast.error('Please select a booking to review');
      return;
    }

    if (!formData.comment.trim()) {
      toast.error('Please enter a review comment');
      return;
    }

    setIsSubmitting(true);

    try {
      // Log the data being sent for debugging
      const reviewData = {
        user_id: userId,
        provider_id: selectedBooking.provider_id,
        booking_id: selectedBooking.id,
        rating: formData.rating,
        comment: formData.comment,
        sentiment: sentimentResult // Include sentiment data if available
      };

      console.log('Sending review data:', reviewData);

      const response = await axios.post(
        'http://localhost:5000/api/reviews',
        reviewData,
        {
          withCredentials: true,
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      console.log('Review submission response:', response);

      if (response.data.success) {
        // Show success message
        toast.success('Thank you for your feedback!', {
          position: "top-right",
          autoClose: 3000,
        });

        // Reset the form
        setFormData({ rating: 5, comment: '' });
        setSentimentResult(null);

        // Update the bookings list to remove the reviewed booking
        setCompletedBookings(prev =>
          prev.filter(booking => booking.id !== selectedBooking.id)
        );

        // Reset selected booking
        setSelectedBooking(null);

        // Show success message
        toast.success('Review submitted successfully!', {
          position: "top-right",
          autoClose: 2000,
        });
      } else {
        // Handle case where response is successful but data.success is false
        console.error('Review submission failed:', response.data);
        toast.error(response.data.error || 'Failed to submit review. Please try again.', {
          position: "top-right",
          autoClose: 3000,
        });
      }
    } catch (error) {
      console.error('Error submitting review:', error);
      console.error('Error response:', error.response);
      toast.error(error.response?.data?.error || error.response?.data?.message || 'Failed to submit review. Please try again.', {
        position: "top-right",
        autoClose: 3000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBookingSelect = (booking) => {
    setSelectedBooking(booking);
    setFormData({ rating: 5, comment: '' });
    setSentimentResult(null);
  };

  const classifyProviderReliability = async (providerId) => {
    try {
      const providerResponse = await axios.get(
        `http://localhost:5000/api/providers/${providerId}`,
        { withCredentials: true }
      );

      const provider = providerResponse.data.provider;

      // Prepare data for ML classification
      const classificationData = {
        experience_years: provider.experience_years,
        rating: provider.rating,
        total_jobs: provider.total_jobs,
        completion_rate: provider.completion_rate,
        response_time: provider.response_time,
        verified: provider.verified ? 1 : 0
      };

      const response = await axios.post(
        'http://localhost:5000/api/classify_provider',
        classificationData,
        { withCredentials: true }
      );

      if (response.data.success) {
        toast.info(`Provider classified as: ${response.data.prediction}`);
        return response.data.prediction;
      }
    } catch (error) {
      console.error('Classification error:', error);
    }
    return null;
  };

  // Add this useEffect to handle navigation from feedback page
  useEffect(() => {
    if (location.state && location.state.fromFeedback) {
      // Clear the state after showing the message
      window.history.replaceState({}, document.title, location.pathname);
    }
  }, [location.state]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8 px-4 transition-colors duration-300">
      <div className="max-w-4xl mx-auto">
        {/* Header with enhanced animation */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-8 text-center"
        >
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mb-4">
            Share Your Experience
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-gray-600 text-lg max-w-2xl mx-auto"
          >
            Help us improve by sharing your feedback on completed services
          </motion.p>
          <div className="mt-4 h-1 w-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto"></div>
        </motion.div>

        {completedBookings.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl shadow-xl p-12 text-center border border-purple-100"
          >
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse"
              }}
            >
              <FaCheckCircle className="text-6xl text-green-500 mx-auto mb-4" />
            </motion.div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">No Completed Bookings</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              You don't have any completed bookings that need feedback yet.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/services')}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl font-bold hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg hover:shadow-xl"
            >
              Browse Services
            </motion.button>
          </motion.div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {/* Booking Selection with enhanced styling */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-3xl shadow-xl p-6 border border-purple-100"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Select Service to Review</h2>
                <div className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-semibold">
                  {completedBookings.length} pending
                </div>
              </div>
              <div className="space-y-4 max-h-96 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-purple-200 scrollbar-track-purple-50 rounded-lg">
                {completedBookings.map((booking, index) => (
                  <motion.div
                    key={booking.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                    whileHover={{
                      scale: 1.02,
                      boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
                    }}
                    onClick={() => handleBookingSelect(booking)}
                    className={`p-5 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${selectedBooking?.id === booking.id
                      ? 'border-purple-500 bg-gradient-to-r from-purple-50 to-pink-50 shadow-md'
                      : 'border-gray-200 hover:border-purple-300 bg-white'
                      }`}
                  >
                    <div className="flex items-center gap-4 mb-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white font-bold">
                        {booking.provider_name.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800 text-lg">{booking.provider_name}</h3>
                        <p className="text-sm text-gray-600">{booking.provider_service_type}</p>
                      </div>
                      <div className="flex items-center text-yellow-500">
                        <FaStar className="mr-1" />
                        <span className="font-bold">{booking.provider_rating?.toFixed(1) || 'N/A'}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-500">
                      <FaCalendar className="text-purple-400" />
                      <span>{booking.date} at {booking.time_slot}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Feedback Form with enhanced styling */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-white rounded-3xl shadow-xl p-6 border border-purple-100"
            >
              <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
                {selectedBooking ? `Review ${selectedBooking.provider_name}` : 'Your Feedback'}
              </h2>

              {selectedBooking ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Provider Info */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl border border-purple-200"
                  >
                    <div className="w-14 h-14 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center text-white font-bold text-xl">
                      {selectedBooking.provider_name.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800 text-lg">{selectedBooking.provider_name}</h3>
                      <p className="text-gray-600">{selectedBooking.provider_service_type}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {selectedBooking.date} at {selectedBooking.time_slot}
                      </p>
                    </div>
                  </motion.div>

                  {/* Rating with enhanced stars */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    <label className="block text-lg font-bold mb-3 text-gray-800">
                      Rating
                    </label>
                    <div className="flex gap-2 justify-center mb-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <motion.button
                          key={star}
                          type="button"
                          whileHover={{ scale: 1.2 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => setFormData({ ...formData, rating: star })}
                          className="text-4xl focus:outline-none transition-all"
                        >
                          <FaStar
                            className={
                              star <= formData.rating
                                ? 'text-yellow-400 drop-shadow-lg'
                                : 'text-gray-300'
                            }
                          />
                        </motion.button>
                      ))}
                    </div>
                    <p className="text-center text-gray-600 font-medium">
                      {formData.rating === 1 && 'Poor'}
                      {formData.rating === 2 && 'Fair'}
                      {formData.rating === 3 && 'Good'}
                      {formData.rating === 4 && 'Very Good'}
                      {formData.rating === 5 && 'Excellent'}
                    </p>
                  </motion.div>

                  {/* Comment */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                  >
                    <label className="block text-lg font-bold mb-3 text-gray-800">
                      <FaComment className="inline mr-2 text-purple-600" />
                      Your Review
                    </label>
                    <textarea
                      value={formData.comment}
                      onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                      rows="5"
                      className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:border-purple-500 focus:outline-none transition-all shadow-sm hover:shadow-md"
                      placeholder="Share your experience with this service provider..."
                    />
                  </motion.div>

                  {/* Sentiment Analysis Result */}
                  {sentimentResult && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-5 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-200"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <FaRobot className="text-blue-600 text-xl" />
                        <h3 className="font-bold text-blue-800 text-lg">Sentiment Analysis</h3>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div className="bg-white p-3 rounded-xl">
                          <p className="text-gray-600">Sentiment</p>
                          <p className="font-bold capitalize text-lg">{sentimentResult.sentiment_label}</p>
                        </div>
                        <div className="bg-white p-3 rounded-xl">
                          <p className="text-gray-600">Score</p>
                          <p className="font-bold text-lg">{sentimentResult.polarity.toFixed(3)}</p>
                        </div>
                      </div>
                      <div className="mt-4">
                        <p className="text-gray-600 mb-2">Confidence Level</p>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.abs(sentimentResult.polarity) * 100}%` }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="bg-gradient-to-r from-blue-500 to-indigo-500 h-3 rounded-full"
                          ></motion.div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Action Buttons */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="flex gap-4 pt-4"
                  >
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      type="button"
                      onClick={analyzeSentiment}
                      disabled={analyzing || !formData.comment.trim()}
                      className="flex-1 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl font-bold hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
                    >
                      {analyzing ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                          Analyzing...
                        </>
                      ) : (
                        <>
                          <FaRobot />
                          Analyze Sentiment
                        </>
                      )}
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl font-bold hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                          Submitting...
                        </>
                      ) : (
                        <>
                          <FaChartBar />
                          Submit Review
                        </>
                      )}
                    </motion.button>
                  </motion.div>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-center py-16"
                >
                  <FaComment className="text-6xl text-gray-300 mx-auto mb-6" />
                  <p className="text-gray-500 text-lg">
                    Select a completed booking to leave your feedback
                  </p>
                </motion.div>
              )}
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FeedbackPage;