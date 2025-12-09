import React from 'react';
import { motion } from 'framer-motion';
import { FaEye, FaRobot, FaUsers, FaChartLine, FaShieldAlt, FaHandshake } from 'react-icons/fa';

const VisionPage = () => {
  const visionPoints = [
    {
      icon: FaRobot,
      title: 'AI-Powered Recommendations',
      description: 'Leveraging machine learning algorithms to provide intelligent, personalized service provider suggestions based on user preferences and historical data.'
    },
    {
      icon: FaUsers,
      title: 'Community-Centric Approach',
      description: 'Building a trusted platform that connects local communities with verified service providers, fostering economic growth and employment opportunities.'
    },
    {
      icon: FaChartLine,
      title: 'Data-Driven Insights',
      description: 'Utilizing sentiment analysis and predictive models to ensure quality service delivery and continuous improvement based on customer feedback.'
    },
    {
      icon: FaShieldAlt,
      title: 'Trust & Reliability',
      description: 'Implementing ML-based reliability classification to help users make informed decisions and choose the most trustworthy service providers.'
    },
    {
      icon: FaHandshake,
      title: 'Seamless Experience',
      description: 'Providing an intuitive, user-friendly platform that simplifies the process of finding, evaluating, and connecting with local service providers.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-6 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full">
              <FaEye className="text-white text-5xl" />
            </div>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
            Our Vision
          </h1>
          <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            To revolutionize how communities connect with local service providers through
            the power of Artificial Intelligence and Machine Learning, creating a transparent,
            efficient, and trustworthy ecosystem.
          </p>
        </motion.div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 mb-12 transition-colors duration-300"
        >
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4 text-center">Our Mission</h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed text-center max-w-4xl mx-auto">
            We aim to empower local communities in Chennai and beyond by providing an intelligent
            platform that matches users with the right service providers. Using advanced machine
            learning models including Random Forest Classification, Hybrid Recommendation Systems,
            and NLP-based Sentiment Analysis, we ensure every connection is informed, reliable,
            and beneficial for both service seekers and providers.
          </p>
        </motion.div>

        {/* Vision Points Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visionPoints.map((point, index) => {
            const Icon = point.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl">
                    <Icon className="text-white text-3xl" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-900 mb-3 text-center">
                  {point.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-700 text-center leading-relaxed">
                  {point.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Technology Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl shadow-2xl p-8 text-white"
        >
          <h2 className="text-3xl font-bold mb-6 text-center">Powered by Advanced Technology</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <h3 className="text-xl font-bold mb-2">Machine Learning Models</h3>
              <p className="text-blue-100">Random Forest & Logistic Regression for reliability prediction</p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-bold mb-2">Hybrid Recommendations</h3>
              <p className="text-blue-100">Collaborative + Content-based filtering for personalized suggestions</p>
            </div>
            <div className="text-center">
              <h3 className="text-xl font-bold mb-2">Sentiment Analysis</h3>
              <p className="text-blue-100">NLP-powered review analysis using TextBlob & NLTK</p>
            </div>
          </div>
        </motion.div>

        {/* Future Goals */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-12 text-center"
        >
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">Looking Ahead</h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            We envision expanding our platform to serve communities across India, continuously
            improving our AI models, and creating more opportunities for local service providers
            while delivering exceptional experiences to our users.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default VisionPage;
