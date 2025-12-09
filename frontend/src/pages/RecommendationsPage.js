import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaMapMarkerAlt, FaRobot, FaHeart, FaHistory } from 'react-icons/fa';
import { getRecommendations, trackInteraction } from '../api';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const RecommendationsPage = () => {
  const navigate = useNavigate();
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState(null);
  const [bookingHistory, setBookingHistory] = useState([]);

  useEffect(() => {
    fetchUserAndRecommendations();
  }, []);

  const fetchUserAndRecommendations = async () => {
    try {
      // Get current authenticated user
      const authResponse = await axios.get(
        'http://localhost:5000/api/check-auth',
        { withCredentials: true }
      );
      
      if (authResponse.data.authenticated) {
        const currentUserId = authResponse.data.user.id;
        setUserId(currentUserId);
        
        // Fetch user's booking history
        const bookingsResponse = await axios.get(
          `http://localhost:5000/api/bookings/user/${currentUserId}`,
          { withCredentials: true }
        );
        
        const userBookings = bookingsResponse.data.bookings || [];
        setBookingHistory(userBookings);
        
        // Automatically fetch ML recommendations based on history
        await fetchRecommendations(currentUserId);
      } else {
        toast.error('Please login to view recommendations');
        navigate('/login');
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Failed to load user data');
      navigate('/login');
    }
  };

  const fetchRecommendations = async (currentUserId) => {
    setLoading(true);
    try {
      const data = {
        user_id: currentUserId,
        n_recommendations: 6  // Get 6 recommendations based on ML model
      };

      const response = await getRecommendations(data);
      
      if (response.data.success) {
        setRecommendations(response.data.recommendations || []);
        toast.success('✨ ML recommendations generated based on your booking history!');
      } else {
        toast.info('No recommendations available yet. Try booking some services!');
      }
    } catch (error) {
      toast.error('Error fetching recommendations');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleProviderClick = async (provider) => {
    try {
      await trackInteraction({
        user_id: userId,
        provider_id: provider.id,
        interaction_type: 'view'
      });
    } catch (error) {
      console.error('Error tracking interaction:', error);
    }
    
    navigate(`/provider/${provider.id}`);
  };

  const handleFavorite = async (provider) => {
    try {
      await trackInteraction({
        user_id: userId,
        provider_id: provider.id,
        interaction_type: 'favorite'
      });
      toast.success(`❤️ Added ${provider.name} to favorites!`);
    } catch (error) {
      console.error('Error adding favorite:', error);
    }
  };

  const getReliabilityColor = (score) => {
    if (score === 'Highly Reliable') return 'text-green-600 bg-green-100';
    if (score === 'Moderately Reliable') return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <FaRobot className="text-6xl text-purple-600 animate-bounce" />
          </div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
            ML-Powered Recommendations
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Personalized service provider recommendations powered by machine learning,
            based on your booking history and preferences
          </p>
        </motion.div>

        {/* Booking History Summary */}
        {bookingHistory.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl shadow-lg p-6 mb-8 max-w-2xl mx-auto border-2 border-purple-200"
          >
            <div className="flex items-center gap-3 mb-4">
              <FaHistory className="text-3xl text-purple-600" />
              <h3 className="text-xl font-bold text-gray-800">Your Booking History</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-xl text-center shadow">
                <p className="text-2xl font-bold text-purple-600">{bookingHistory.length}</p>
                <p className="text-sm text-gray-600">Total Bookings</p>
              </div>
              <div className="bg-white p-4 rounded-xl text-center shadow">
                <p className="text-2xl font-bold text-green-600">
                  {bookingHistory.filter(b => b.payment_status === 'Paid').length}
                </p>
                <p className="text-sm text-gray-600">Paid</p>
              </div>
              <div className="bg-white p-4 rounded-xl text-center shadow">
                <p className="text-2xl font-bold text-blue-600">
                  {bookingHistory.filter(b => b.status === 'Approved').length}
                </p>
                <p className="text-sm text-gray-600">Approved</p>
              </div>
              <div className="bg-white p-4 rounded-xl text-center shadow">
                <p className="text-2xl font-bold text-orange-600">
                  {[...new Set(bookingHistory.map(b => b.provider_service_type))].length}
                </p>
                <p className="text-sm text-gray-600">Service Types</p>
              </div>
            </div>
            <p className="text-center text-sm text-gray-600 mt-4">
              Recommendations are tailored based on your past bookings and interactions
            </p>
          </motion.div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-600 mb-4"></div>
            <p className="text-gray-600 text-lg">Analyzing your preferences with ML algorithms...</p>
          </div>
        )}

        {/* Recommendations Results */}
        {!loading && recommendations.length > 0 && (
          <div>
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
            >
              Your Top Recommended Providers
            </motion.h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendations.map((provider, index) => (
                <motion.div
                  key={provider.id}
                  initial={{ opacity: 0, scale: 0.8, y: 50 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden"
                >
                  {/* Rank Badge */}
                  <div className="absolute top-4 right-4 z-10">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-lg">#{index + 1}</span>
                    </div>
                  </div>

                  {/* Card Header */}
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6 text-white">
                    <h3 className="text-2xl font-bold mb-1">{provider.name}</h3>
                    <p className="text-purple-100 text-lg">{provider.service_type}</p>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <FaStar
                            key={i}
                            className={i < Math.floor(provider.rating) ? 'text-yellow-400 text-xl' : 'text-gray-300 text-xl'}
                          />
                        ))}
                      </div>
                      <span className="font-bold text-xl">{provider.rating?.toFixed(1)}</span>
                    </div>

                    {/* Reliability */}
                    {provider.reliability_score && (
                      <div className="mb-4">
                        <span className={`px-4 py-2 rounded-full text-sm font-bold ${getReliabilityColor(provider.reliability_score)}`}>
                          {provider.reliability_score}
                        </span>
                      </div>
                    )}

                    {/* Location */}
                    <div className="flex items-center gap-2 text-gray-600 mb-4">
                      <FaMapMarkerAlt className="text-purple-500" />
                      <span>{provider.location}</span>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="bg-purple-50 p-3 rounded-lg text-center">
                        <p className="text-purple-600 font-bold text-lg">{provider.total_jobs}</p>
                        <p className="text-gray-600 text-xs">Jobs Done</p>
                      </div>
                      <div className="bg-pink-50 p-3 rounded-lg text-center">
                        <p className="text-pink-600 font-bold text-lg">{provider.experience_years}y</p>
                        <p className="text-gray-600 text-xs">Experience</p>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleProviderClick(provider)}
                        className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-lg"
                      >
                        View Details
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleFavorite(provider);
                        }}
                        className="px-4 py-3 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transform hover:scale-110 transition-all duration-300"
                      >
                        <FaHeart />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && recommendations.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <FaRobot className="text-8xl text-gray-300 mx-auto mb-6" />
            <p className="text-2xl text-gray-600 mb-2">
              Ready to discover amazing service providers?
            </p>
            <p className="text-gray-500">
              Click the button above to get your personalized recommendations
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default RecommendationsPage;
