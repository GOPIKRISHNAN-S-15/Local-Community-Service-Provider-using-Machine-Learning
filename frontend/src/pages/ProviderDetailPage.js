import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaStar, FaMapMarkerAlt, FaPhone, FaEnvelope, FaCheckCircle, FaSmile, FaMeh, FaFrown, FaBriefcase, FaMoneyBillWave, FaClock, FaUserFriends } from 'react-icons/fa';
import { getProvider, getProviderSentimentSummary, trackInteraction } from '../api';
import { toast } from 'react-toastify';

const ProviderDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [provider, setProvider] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [sentimentSummary, setSentimentSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProviderDetails();
    fetchSentimentSummary();
  }, [id]);

  const fetchProviderDetails = async () => {
    setLoading(true);
    try {
      const response = await getProvider(id);
      setProvider(response.data.provider);
      setReviews(response.data.reviews || []);
      
      // Track view interaction
      await trackInteraction({
        user_id: 1,
        provider_id: parseInt(id),
        interaction_type: 'view'
      });
    } catch (error) {
      toast.error('Failed to load provider details');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSentimentSummary = async () => {
    try {
      const response = await getProviderSentimentSummary(id);
      if (response.data.success) {
        setSentimentSummary(response.data.summary);
      }
    } catch (error) {
      console.error('Error fetching sentiment summary:', error);
    }
  };

  const handleContact = async () => {
    await trackInteraction({
      user_id: 1,
      provider_id: parseInt(id),
      interaction_type: 'contact'
    });
    toast.success('📞 Contact information noted!', {
      position: "top-right",
      autoClose: 3000,
    });
  };

  const handleHire = async () => {
    await trackInteraction({
      user_id: 1,
      provider_id: parseInt(id),
      interaction_type: 'hire'
    });
    // Navigate to booking page
    navigate(`/booking/${id}`);
  };

  const getReliabilityColor = (score) => {
    if (score === 'Highly Reliable') return 'from-green-400 to-emerald-600';
    if (score === 'Moderately Reliable') return 'from-yellow-400 to-orange-600';
    return 'from-red-400 to-rose-600';
  };

  const getSentimentIcon = (label) => {
    if (label === 'Positive') return <FaSmile className="text-green-500" />;
    if (label === 'Negative') return <FaFrown className="text-red-500" />;
    return <FaMeh className="text-yellow-500" />;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-600 mb-4"></div>
          <p className="text-gray-600 text-xl">Loading provider details...</p>
        </div>
      </div>
    );
  }

  if (!provider) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl text-gray-600">Provider not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Card */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl shadow-2xl overflow-hidden mb-8"
        >
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-8 text-white">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between">
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
                  <h1 className="text-3xl md:text-4xl font-bold">{provider.name}</h1>
                  {provider.verified && (
                    <div className="flex items-center gap-1 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-sm font-bold">
                      <FaCheckCircle className="text-lg" />
                      Verified
                    </div>
                  )}
                </div>
                <p className="text-xl md:text-2xl text-purple-100 mb-4">{provider.service_type}</p>
                
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={`text-2xl ${i < Math.floor(provider.rating) ? 'text-yellow-300' : 'text-purple-300'}`}
                      />
                    ))}
                  </div>
                  <span className="text-2xl font-bold">{provider.rating?.toFixed(1)}</span>
                  <span className="text-purple-200">({provider.total_jobs} jobs completed)</span>
                </div>

                {provider.reliability_score && (
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className={`inline-block px-6 py-3 bg-gradient-to-r ${getReliabilityColor(provider.reliability_score)} rounded-full text-white font-bold text-lg shadow-lg`}
                  >
                    {provider.reliability_score}
                  </motion.div>
                )}
              </div>
              
              {/* Hourly Rate Badge */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-4 md:mt-0 bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-4 text-center"
              >
                <p className="text-purple-100 text-sm">Hourly Rate</p>
                <p className="text-3xl font-bold text-white">₹{provider.hourly_rate}<span className="text-lg">/hr</span></p>
              </motion.div>
            </div>
          </div>

          <div className="p-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl shadow-md hover:shadow-lg transition-all"
              >
                <FaBriefcase className="text-3xl text-blue-600 mb-2" />
                <p className="text-gray-600 text-sm">Experience</p>
                <p className="text-2xl font-bold text-blue-600">{provider.experience_years} Years</p>
              </motion.div>
              
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl shadow-md hover:shadow-lg transition-all"
              >
                <FaMoneyBillWave className="text-3xl text-green-600 mb-2" />
                <p className="text-gray-600 text-sm">Hourly Rate</p>
                <p className="text-2xl font-bold text-green-600">₹{provider.hourly_rate}/hr</p>
              </motion.div>
              
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl shadow-md hover:shadow-lg transition-all"
              >
                <FaUserFriends className="text-3xl text-purple-600 mb-2" />
                <p className="text-gray-600 text-sm">Completion Rate</p>
                <p className="text-2xl font-bold text-purple-600">{(provider.completion_rate * 100)?.toFixed(0)}%</p>
              </motion.div>
              
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-xl shadow-md hover:shadow-lg transition-all"
              >
                <FaClock className="text-3xl text-orange-600 mb-2" />
                <p className="text-gray-600 text-sm">Response Time</p>
                <p className="text-2xl font-bold text-orange-600">{provider.response_time?.toFixed(1)}h</p>
              </motion.div>
            </div>

            {/* Contact Information */}
            <div className="bg-gray-50 rounded-2xl p-6 mb-6">
              <h3 className="text-2xl font-bold mb-4">Contact Information</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="flex items-center gap-3 text-gray-700 p-3 bg-white rounded-lg">
                  <FaMapMarkerAlt className="text-purple-600 text-xl" />
                  <span className="text-lg">{provider.location}</span>
                </div>
                {provider.phone && (
                  <div className="flex items-center gap-3 text-gray-700 p-3 bg-white rounded-lg">
                    <FaPhone className="text-purple-600 text-xl" />
                    <span className="text-lg">{provider.phone}</span>
                  </div>
                )}
                {provider.email && (
                  <div className="flex items-center gap-3 text-gray-700 p-3 bg-white rounded-lg">
                    <FaEnvelope className="text-purple-600 text-xl" />
                    <span className="text-lg">{provider.email}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleContact}
                className="flex-1 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold text-lg hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg"
              >
                Contact Provider
              </button>
              <button
                onClick={handleHire}
                className="flex-1 px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-bold text-lg hover:from-green-700 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300 shadow-lg relative overflow-hidden"
              >
                <span className="relative z-10">Hire Now</span>
                <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-400 opacity-0 hover:opacity-20 transition-opacity duration-300"></div>
              </button>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Reviews Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl shadow-xl p-8"
            >
              <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Customer Reviews
              </h2>

              {reviews.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No reviews yet</p>
              ) : (
                <div className="space-y-6">
                  {reviews.map((review, index) => (
                    <motion.div
                      key={review.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="border-b border-gray-200 pb-6 last:border-0"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-bold text-lg">{review.user_name || 'Anonymous'}</p>
                          <div className="flex items-center gap-2">
                            {[...Array(5)].map((_, i) => (
                              <FaStar
                                key={i}
                                className={i < Math.floor(review.rating) ? 'text-yellow-400' : 'text-gray-300'}
                              />
                            ))}
                            <span className="text-gray-600">{review.rating}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {getSentimentIcon(review.sentiment_label)}
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            review.sentiment_label === 'Positive' ? 'bg-green-100 text-green-700' :
                            review.sentiment_label === 'Negative' ? 'bg-red-100 text-red-700' :
                            'bg-yellow-100 text-yellow-700'
                          }`}>
                            {review.sentiment_label}
                          </span>
                        </div>
                      </div>
                      <p className="text-gray-700 mb-2">{review.comment}</p>
                      <p className="text-sm text-gray-500">
                        {new Date(review.created_at).toLocaleDateString()}
                      </p>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>

          {/* Sentiment Summary Sidebar */}
          <div className="lg:col-span-1">
            {sentimentSummary && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="bg-white rounded-2xl shadow-xl p-6 sticky top-6"
              >
                <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Sentiment Analysis
                </h3>

                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-green-700">Positive</span>
                      <span className="text-2xl font-bold text-green-600">{sentimentSummary.positive}</span>
                    </div>
                    <div className="bg-green-200 h-3 rounded-full overflow-hidden">
                      <div
                        className="bg-green-600 h-full rounded-full transition-all duration-1000"
                        style={{ width: `${sentimentSummary.positive_percentage}%` }}
                      />
                    </div>
                    <p className="text-right text-sm text-green-700 mt-1">{sentimentSummary.positive_percentage}%</p>
                  </div>

                  <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-yellow-700">Neutral</span>
                      <span className="text-2xl font-bold text-yellow-600">{sentimentSummary.neutral}</span>
                    </div>
                    <div className="bg-yellow-200 h-3 rounded-full overflow-hidden">
                      <div
                        className="bg-yellow-600 h-full rounded-full transition-all duration-1000"
                        style={{ width: `${sentimentSummary.neutral_percentage}%` }}
                      />
                    </div>
                    <p className="text-right text-sm text-yellow-700 mt-1">{sentimentSummary.neutral_percentage}%</p>
                  </div>

                  <div className="bg-gradient-to-r from-red-50 to-rose-50 p-4 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-red-700">Negative</span>
                      <span className="text-2xl font-bold text-red-600">{sentimentSummary.negative}</span>
                    </div>
                    <div className="bg-red-200 h-3 rounded-full overflow-hidden">
                      <div
                        className="bg-red-600 h-full rounded-full transition-all duration-1000"
                        style={{ width: `${sentimentSummary.negative_percentage}%` }}
                      />
                    </div>
                    <p className="text-right text-sm text-red-700 mt-1">{sentimentSummary.negative_percentage}%</p>
                  </div>

                  <div className="bg-gradient-to-r from-purple-100 to-blue-100 p-4 rounded-xl mt-4">
                    <p className="text-sm text-gray-600 mb-2">Overall Sentiment</p>
                    <p className={`text-2xl font-bold ${
                      sentimentSummary.overall_sentiment === 'Positive' ? 'text-green-600' :
                      sentimentSummary.overall_sentiment === 'Negative' ? 'text-red-600' :
                      'text-yellow-600'
                    }`}>
                      {sentimentSummary.overall_sentiment}
                    </p>
                    <p className="text-sm text-gray-600 mt-2">
                      Avg Polarity: <span className="font-bold">{sentimentSummary.average_polarity}</span>
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProviderDetailPage;