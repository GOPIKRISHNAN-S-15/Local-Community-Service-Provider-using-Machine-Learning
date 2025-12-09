import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaHeart } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-900 via-purple-900 to-blue-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-yellow-300">Smart Community</h3>
            <p className="text-gray-300 mb-4">
              AI-powered platform connecting you with trusted local service providers.
              Built with Machine Learning for intelligent recommendations.
            </p>
            <div className="flex gap-4">
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                href="#"
                className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all"
              >
                <FaGithub />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                href="#"
                className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all"
              >
                <FaLinkedin />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                href="#"
                className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all"
              >
                <FaTwitter />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.2, rotate: 5 }}
                href="#"
                className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-all"
              >
                <FaEnvelope />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-yellow-300">Quick Links</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="/services" className="hover:text-white transition-colors">Browse Services</a></li>
              <li><a href="/recommendations" className="hover:text-white transition-colors">Get Recommendations</a></li>
              <li><a href="/feedback" className="hover:text-white transition-colors">Submit Feedback</a></li>
              <li><a href="/dashboard" className="hover:text-white transition-colors">Dashboard</a></li>
            </ul>
          </div>

          {/* Technologies */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-yellow-300">Technologies</h3>
            <div className="space-y-2 text-gray-300 text-sm">
              <p>🤖 Machine Learning: Random Forest, Logistic Regression</p>
              <p>🔮 Recommendation: Hybrid Collaborative Filtering</p>
              <p>💬 Sentiment Analysis: TextBlob NLP</p>
              <p>⚛️ Frontend: React, TailwindCSS, Framer Motion</p>
              <p>🐍 Backend: Flask, SQLAlchemy, scikit-learn</p>
              <p>📊 Visualization: Chart.js, Recharts</p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 pt-8 text-center">
          <p className="text-gray-400 flex items-center justify-center gap-2">
            Made with <FaHeart className="text-red-500 animate-pulse" /> using AI & Machine Learning
          </p>
          <p className="text-gray-500 text-sm mt-2">
            © 2025 Smart Community Service Provider. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
