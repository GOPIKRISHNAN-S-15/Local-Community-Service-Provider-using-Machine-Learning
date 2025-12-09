import React from 'react';
import { motion } from 'framer-motion';
import { FaInfoCircle, FaGraduationCap, FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';

const AboutPage = () => {
  const teamMembers = [
    {
      name: 'Ezhilnilavan A',
      email: 'anbuselvanakash@gmail.com',
      role: 'AI/ML Developer'
    },
    {
      name: 'Mithun S',
      email: 'smithun0412@gmail.com',
      role: 'Backend Developer'
    },
    {
      name: 'Gopikrishnan S',
      email: 'gopi15062006@gmail.com',
      role: 'Full Stack Developer'
    },
    {
      name: 'Harish Aravindh V',
      email: 'aravindh2576@gmail.com',
      role: 'Frontend Developer'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-6 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full">
              <FaInfoCircle className="text-white text-5xl" />
            </div>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            About Us
          </h1>
          <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            A team of passionate AI & Data Science students from M.Kumarasamy College of Engineering,
            dedicated to solving real-world problems through innovative technology.
          </p>
        </motion.div>

        {/* College Info */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 mb-12 transition-colors duration-300"
        >
          <div className="flex items-center justify-center mb-6">
            <FaGraduationCap className="text-blue-600 text-5xl mr-4" />
            <div>
              <h2 className="text-3xl font-bold text-gray-800 dark:text-white">M.Kumarasamy College of Engineering</h2>
              <p className="text-lg text-gray-600 dark:text-gray-300">Karur, Tamil Nadu, India</p>
            </div>
          </div>
          <p className="text-lg text-gray-700 dark:text-gray-300 text-center leading-relaxed max-w-4xl mx-auto">
            Department of Artificial Intelligence and Data Science
          </p>
        </motion.div>

        {/* Project Description */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl shadow-2xl p-8 mb-12 text-white"
        >
          <h2 className="text-3xl font-bold mb-4 text-center">About This Project</h2>
          <p className="text-lg leading-relaxed text-center max-w-4xl mx-auto text-blue-50">
            The <strong>Smart Local Community Service Provider Platform</strong> is our innovative solution
            to bridge the gap between service seekers and local providers using Machine Learning.
            Built with React, Flask, and advanced ML models including Random Forest Classification,
            Hybrid Recommendation Systems, and NLP-based Sentiment Analysis, this platform showcases
            our expertise in AI/ML, full-stack development, and user-centric design.
          </p>
        </motion.div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Meet Our Team
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300"
              >
                {/* Avatar */}
                <div className="flex justify-center mb-4">
                  <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>

                {/* Name */}
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2 text-center">
                  {member.name}
                </h3>

                {/* Role */}
                <p className="text-purple-600 font-semibold text-center mb-4">
                  {member.role}
                </p>

                {/* Email */}
                <div className="flex items-center justify-center gap-2 text-gray-600 dark:text-gray-300 mb-4">
                  <FaEnvelope className="text-blue-500" />
                  <a
                    href={`mailto:${member.email}`}
                    className="text-sm hover:text-blue-600 transition-colors break-all"
                  >
                    {member.email}
                  </a>
                </div>

                {/* Social Links Placeholder */}
                <div className="flex justify-center gap-4 pt-4 border-t border-gray-200">
                  <div className="p-2 bg-blue-100 rounded-lg hover:bg-blue-200 transition-all cursor-pointer">
                    <FaLinkedin className="text-blue-600" />
                  </div>
                  <div className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-all cursor-pointer">
                    <FaGithub className="text-gray-700" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Technologies Used */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-16 bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 transition-colors duration-300"
        >
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-white">Technologies We Used</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-blue-50 rounded-xl">
              <h3 className="text-xl font-bold text-blue-600 mb-3">Frontend</h3>
              <p className="text-gray-700">React 18, TailwindCSS, Framer Motion, Chart.js</p>
            </div>
            <div className="text-center p-6 bg-purple-50 rounded-xl">
              <h3 className="text-xl font-bold text-purple-600 mb-3">Backend</h3>
              <p className="text-gray-700">Flask 3.0, SQLAlchemy, Python 3.11</p>
            </div>
            <div className="text-center p-6 bg-pink-50 rounded-xl">
              <h3 className="text-xl font-bold text-pink-600 mb-3">Machine Learning</h3>
              <p className="text-gray-700">scikit-learn, pandas, numpy, TextBlob, NLTK</p>
            </div>
          </div>
        </motion.div>

        {/* Acknowledgment */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="mt-12 text-center"
        >
          <p className="text-lg text-gray-700 dark:text-gray-300 italic">
            We would like to thank our professors and mentors at M.Kumarasamy College of Engineering
            for their guidance and support in developing this project.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutPage;
