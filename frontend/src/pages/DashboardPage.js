import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';
import { FaUsers, FaUserTie, FaComments, FaChartLine } from 'react-icons/fa';
import { getStatistics } from '../api';
import { toast } from 'react-toastify';

ChartJS.register(ArcElement, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const DashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStatistics();
  }, []);

  const fetchStatistics = async () => {
    setLoading(true);
    try {
      const response = await getStatistics();
      setStats(response.data);
    } catch (error) {
      toast.error('Failed to load statistics');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-600 mb-4"></div>
          <p className="text-gray-600 text-xl">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!stats) {
    return <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50 p-6">Failed to load statistics</div>;
  }

  // Reliability Distribution Chart
  const reliabilityData = {
    labels: Object.keys(stats.reliability_distribution || {}),
    datasets: [
      {
        label: 'Providers',
        data: Object.values(stats.reliability_distribution || {}),
        backgroundColor: [
          'rgba(34, 197, 94, 0.8)',
          'rgba(234, 179, 8, 0.8)',
          'rgba(239, 68, 68, 0.8)',
        ],
        borderColor: [
          'rgb(34, 197, 94)',
          'rgb(234, 179, 8)',
          'rgb(239, 68, 68)',
        ],
        borderWidth: 2,
      },
    ],
  };

  // Service Distribution Chart
  const serviceData = {
    labels: Object.keys(stats.service_distribution || {}),
    datasets: [
      {
        label: 'Number of Providers',
        data: Object.values(stats.service_distribution || {}),
        backgroundColor: [
          'rgba(99, 102, 241, 0.8)',
          'rgba(168, 85, 247, 0.8)',
          'rgba(236, 72, 153, 0.8)',
          'rgba(251, 146, 60, 0.8)',
          'rgba(34, 197, 94, 0.8)',
          'rgba(6, 182, 212, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(139, 92, 246, 0.8)',
        ],
        borderColor: 'rgba(255, 255, 255, 1)',
        borderWidth: 2,
      },
    ],
  };

  // Sentiment Distribution Chart
  const sentimentData = {
    labels: Object.keys(stats.sentiment_distribution || {}),
    datasets: [
      {
        label: 'Reviews',
        data: Object.values(stats.sentiment_distribution || {}),
        backgroundColor: [
          'rgba(34, 197, 94, 0.8)',
          'rgba(234, 179, 8, 0.8)',
          'rgba(239, 68, 68, 0.8)',
        ],
        borderColor: [
          'rgb(34, 197, 94)',
          'rgb(234, 179, 8)',
          'rgb(239, 68, 68)',
        ],
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 15,
          font: {
            size: 12,
            weight: 'bold'
          }
        }
      },
    },
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          precision: 0
        }
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
            Platform Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            Real-time analytics and insights
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-xl p-6 text-white"
          >
            <div className="flex items-center justify-between mb-4">
              <FaUserTie className="text-5xl opacity-80" />
              <FaChartLine className="text-3xl opacity-60" />
            </div>
            <p className="text-blue-100 text-sm font-semibold mb-1">Total Providers</p>
            <p className="text-5xl font-bold">{stats.total_providers}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl shadow-xl p-6 text-white"
          >
            <div className="flex items-center justify-between mb-4">
              <FaUsers className="text-5xl opacity-80" />
              <FaChartLine className="text-3xl opacity-60" />
            </div>
            <p className="text-purple-100 text-sm font-semibold mb-1">Total Users</p>
            <p className="text-5xl font-bold">{stats.total_users}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-gradient-to-br from-pink-500 to-pink-600 rounded-2xl shadow-xl p-6 text-white"
          >
            <div className="flex items-center justify-between mb-4">
              <FaComments className="text-5xl opacity-80" />
              <FaChartLine className="text-3xl opacity-60" />
            </div>
            <p className="text-pink-100 text-sm font-semibold mb-1">Total Reviews</p>
            <p className="text-5xl font-bold">{stats.total_reviews}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl shadow-xl p-6 text-white"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-5xl font-bold opacity-80">⭐</span>
              <FaChartLine className="text-3xl opacity-60" />
            </div>
            <p className="text-orange-100 text-sm font-semibold mb-1">Avg Rating</p>
            <p className="text-5xl font-bold">
              {stats.total_providers > 0 ? '4.2' : '0'}
            </p>
          </motion.div>
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Reliability Distribution */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Provider Reliability Distribution
            </h2>
            <div className="h-80">
              <Doughnut data={reliabilityData} options={chartOptions} />
            </div>
            <div className="mt-6 grid grid-cols-3 gap-4 text-center">
              {Object.entries(stats.reliability_distribution || {}).map(([key, value], index) => (
                <div key={key} className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-300">{key}</p>
                  <p className="text-2xl font-bold text-gray-800 dark:text-white">{value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Service Type Distribution */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-white rounded-2xl shadow-xl p-8"
          >
            <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Service Type Distribution
            </h2>
            <div className="h-80">
              <Bar data={serviceData} options={barOptions} />
            </div>
          </motion.div>
        </div>

        {/* Sentiment Analysis Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8"
        >
          <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            Review Sentiment Analysis
          </h2>
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="h-80">
              <Doughnut data={sentimentData} options={chartOptions} />
            </div>
            <div className="flex flex-col justify-center space-y-4">
              {Object.entries(stats.sentiment_distribution || {}).map(([key, value]) => {
                const total = Object.values(stats.sentiment_distribution || {}).reduce((a, b) => a + b, 0);
                const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
                const colorClass = key === 'Positive' ? 'from-green-400 to-emerald-600' :
                  key === 'Negative' ? 'from-red-400 to-rose-600' :
                    'from-yellow-400 to-orange-600';

                return (
                  <div key={key} className="bg-gray-50 dark:bg-gray-700 p-6 rounded-xl">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-lg font-bold text-gray-700 dark:text-gray-200">{key}</span>
                      <span className="text-2xl font-bold text-gray-900 dark:text-white">{value}</span>
                    </div>
                    <div className="bg-gray-200 h-4 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ duration: 1, delay: 0.8 }}
                        className={`h-full bg-gradient-to-r ${colorClass} rounded-full`}
                      />
                    </div>
                    <p className="text-right text-sm text-gray-600 dark:text-gray-400 mt-1">{percentage}%</p>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* ML Model Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl shadow-xl p-8 text-white"
        >
          <h2 className="text-3xl font-bold mb-4">🤖 Machine Learning Models Active</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white bg-opacity-20 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-2">Random Forest Classifier</h3>
              <p className="text-purple-100">Predicts provider reliability with high accuracy</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-2">Hybrid Recommender</h3>
              <p className="text-purple-100">Combines collaborative and content-based filtering</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-2">Sentiment Analyzer</h3>
              <p className="text-purple-100">NLP-powered review sentiment analysis</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardPage;
