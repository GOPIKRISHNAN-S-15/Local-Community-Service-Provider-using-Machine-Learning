import React from 'react';
import { motion } from 'framer-motion';
import { FaTools, FaBolt, FaPaintRoller, FaCar, FaBook, FaBroom, FaTree, FaWrench } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const serviceIcons = {
  'Electrician': FaBolt,
  'Plumber': FaTools,
  'Painter': FaPaintRoller,
  'Driver': FaCar,
  'Tutor': FaBook,
  'Cleaner': FaBroom,
  'Gardener': FaTree,
  'Carpenter': FaWrench,
};

const serviceColors = [
  'from-blue-500 to-purple-600',
  'from-purple-500 to-pink-600',
  'from-pink-500 to-orange-600',
  'from-orange-500 to-yellow-600',
  'from-green-500 to-teal-600',
  'from-teal-500 to-cyan-600',
  'from-cyan-500 to-blue-600',
  'from-indigo-500 to-purple-600',
];

const HomePage = () => {
  const navigate = useNavigate();
  const services = Object.keys(serviceIcons);

  const handleServiceClick = (service) => {
    navigate(`/services?type=${service}`);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section with Animated Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500 dark:from-purple-900 dark:via-blue-900 dark:to-cyan-900 text-white py-16 px-6 transition-colors duration-300">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl animate-pulse-slow"></div>
          <div className="absolute top-0 right-0 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse-slow animation-delay-2000"></div>
          <div className="absolute bottom-0 left-1/2 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse-slow animation-delay-4000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            Find Trusted Services
            <br />
            <span className="text-yellow-300">Near You</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto"
          >
            AI-Powered Community Service Provider Platform
            <br />
            <span className="text-lg">
              Connecting you with verified, reliable local professionals
            </span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex justify-center gap-4"
          >
            <Button
              onClick={() => navigate('/services')}
              size="large"
              variant="secondary"
              className="rounded-full"
            >
              Find Services
            </Button>
            <Button
              onClick={() => navigate('/recommendations')}
              size="large"
              variant="outline"
              className="rounded-full text-white border-white hover:text-purple-600 hover:bg-white"
            >
              Get Recommendations
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Floating Service Icons */}
      <section className="py-16 px-6 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"
          >
            Our Services
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const Icon = serviceIcons[service];
              const colorClass = serviceColors[index % serviceColors.length];

              return (
                <motion.div
                  key={service}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  onClick={() => handleServiceClick(service)}
                  className="cursor-pointer"
                >
                  <div className={`bg-gradient-to-br ${colorClass} p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 text-white text-center float-animation`}
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    <Icon className="text-6xl mx-auto mb-4" />
                    <h3 className="text-xl font-bold">{service}</h3>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"
          >
            Why Choose Us?
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: '🤖 AI-Powered Matching',
                description: 'Machine learning algorithms recommend the best providers based on your needs and preferences',
                gradient: 'from-blue-500 to-purple-600'
              },
              {
                title: '⭐ Trust & Reliability',
                description: 'Advanced classification system rates providers as Highly Reliable, Moderately Reliable, or Low Reliability',
                gradient: 'from-purple-500 to-pink-600'
              },
              {
                title: '💬 Sentiment Analysis',
                description: 'Real-time analysis of reviews to show genuine user satisfaction and experiences',
                gradient: 'from-pink-500 to-orange-600'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                <div className={`bg-gradient-to-r ${feature.gradient} w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-4`}>
                  {feature.title.charAt(0)}
                </div>
                <h3 className="text-2xl font-bold mb-3 dark:text-white">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Ready to Find Your Perfect Service Provider?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl mb-8"
          >
            Join thousands of satisfied customers who found reliable services through our platform
          </motion.p>
          <Button
            onClick={() => navigate('/services')}
            size="large"
            variant="primary"
            className="rounded-full px-12 py-4 text-lg glow-effect"
          >
            Get Started Now
          </Button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
