import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import { FaLock, FaUser, FaEnvelope, FaSignInAlt, FaLightbulb, FaUserPlus } from 'react-icons/fa';
import { registerProvider } from '../api';

const ProviderLoginPage = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true); // Toggle between login and register
  const [loginData, setLoginData] = useState({
    name: '',
    email: '',
  });
  const [registerData, setRegisterData] = useState({
    name: '',
    email: '',
    service_type: '',
    phone: '',
    experience_years: 0,
  });
  const [loading, setLoading] = useState(false);
  const [showTips, setShowTips] = useState(false);
  const [serviceTypes] = useState([
    'Electrician', 'Plumber', 'Carpenter', 'Painter', 
    'Tutor', 'Driver', 'Chef', 'Cleaner', 'Mechanic', 'Gardener'
  ]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      console.log('Attempting login with:', loginData);
      
      const response = await axios.post(
        'http://localhost:5000/api/provider/login',
        {
          name: loginData.name,
          email: loginData.email,
        },
        { 
          withCredentials: true // Ensure credentials are included
        }
      );
      
      console.log('Login response:', response);

      if (response.data.success) {
        toast.success(`Welcome ${response.data.provider.name}!`, {
          position: "top-right",
          autoClose: 3000,
        });
        
        // Small delay to ensure session is set, then reload to refresh sidebar
        setTimeout(() => {
          window.location.href = '/provider/bookings';
        }, 1000);
      } else {
        toast.error(response.data.error || 'Login failed', {
          position: "top-right",
          autoClose: 5000,
        });
      }
    } catch (error) {
      console.error('Login error:', error);
      console.error('Error response:', error.response);
      toast.error(error.response?.data?.error || error.response?.data?.message || 'Login failed', {
        position: "top-right",
        autoClose: 5000,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      console.log('Attempting registration with:', registerData);
      
      const response = await registerProvider(registerData);
      
      console.log('Registration response:', response);

      if (response.data.success) {
        toast.success(response.data.message, {
          position: "top-right",
          autoClose: 5000,
        });
        
        // Switch to login form after successful registration
        setIsLogin(true);
        // Reset register form
        setRegisterData({
          name: '',
          email: '',
          service_type: '',
          phone: '',
          experience_years: 0,
        });
      } else {
        toast.error(response.data.error || 'Registration failed', {
          position: "top-right",
          autoClose: 5000,
        });
      }
    } catch (error) {
      console.error('Registration error:', error);
      console.error('Error response:', error.response);
      toast.error(error.response?.data?.error || error.response?.data?.message || 'Registration failed', {
        position: "top-right",
        autoClose: 5000,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegisterChange = (e) => {
    setRegisterData({
      ...registerData,
      [e.target.name]: e.target.name === 'experience_years' ? parseInt(e.target.value) || 0 : e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-500 via-teal-500 to-cyan-500 flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-block p-4 bg-white rounded-2xl shadow-xl mb-4"
          >
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-xl flex items-center justify-center">
              <FaUser className="text-white text-2xl" />
            </div>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-3xl md:text-4xl font-bold text-white mb-2"
          >
            Service Provider Portal
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-green-100 text-lg"
          >
            {isLogin ? "Manage your bookings and services" : "Register as a service provider"}
          </motion.p>
        </div>

        {/* Toggle Button */}
        <div className="flex mb-6 bg-white rounded-xl p-1 shadow-lg">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
              isLogin 
                ? 'bg-gradient-to-r from-green-600 to-teal-600 text-white shadow-md' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <FaSignInAlt className="inline mr-2" />
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
              !isLogin 
                ? 'bg-gradient-to-r from-green-600 to-teal-600 text-white shadow-md' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            <FaUserPlus className="inline mr-2" />
            Register
          </button>
        </div>

        {/* Login Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-3xl shadow-2xl overflow-hidden"
        >
          <div className="p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {isLogin ? "Provider Login" : "Provider Registration"}
              </h2>
              <p className="text-gray-600">
                {isLogin ? "Sign in to access your dashboard" : "Create your provider account"}
              </p>
            </div>

            {/* Login Form */}
            {isLogin ? (
              <form onSubmit={handleLoginSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">
                    <FaUser className="inline mr-2" />
                    Full Name
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      name="name"
                      value={loginData.name}
                      onChange={handleLoginChange}
                      required
                      className="w-full px-4 py-3 pl-12 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-all"
                      placeholder="Enter your full name"
                    />
                    <div className="absolute left-4 top-3.5 text-gray-400">
                      <FaUser />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">
                    <FaEnvelope className="inline mr-2" />
                    Email Address (as Password)
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      value={loginData.email}
                      onChange={handleLoginChange}
                      required
                      className="w-full px-4 py-3 pl-12 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-all"
                      placeholder="Enter your registered email"
                    />
                    <div className="absolute left-4 top-3.5 text-gray-400">
                      <FaEnvelope />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-xl font-bold hover:from-green-700 hover:to-teal-700 transform hover:scale-[1.02] shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Signing in...
                    </>
                  ) : (
                    <>
                      <FaSignInAlt />
                      Sign In
                    </>
                  )}
                </button>
              </form>
            ) : (
              /* Registration Form */
              <form onSubmit={handleRegisterSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">
                    <FaUser className="inline mr-2" />
                    Full Name *
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      name="name"
                      value={registerData.name}
                      onChange={handleRegisterChange}
                      required
                      className="w-full px-4 py-3 pl-12 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-all"
                      placeholder="Enter your full name"
                    />
                    <div className="absolute left-4 top-3.5 text-gray-400">
                      <FaUser />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">
                    <FaEnvelope className="inline mr-2" />
                    Email Address *
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      value={registerData.email}
                      onChange={handleRegisterChange}
                      required
                      className="w-full px-4 py-3 pl-12 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-all"
                      placeholder="Enter your email (will be used as password)"
                    />
                    <div className="absolute left-4 top-3.5 text-gray-400">
                      <FaEnvelope />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-700">
                    Service Type *
                  </label>
                  <select
                    name="service_type"
                    value={registerData.service_type}
                    onChange={handleRegisterChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-all"
                  >
                    <option value="">Select Service Type</option>
                    {serviceTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-700">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={registerData.phone}
                      onChange={handleRegisterChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-all"
                      placeholder="Enter phone number"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2 text-gray-700">
                      Experience (years)
                    </label>
                    <input
                      type="number"
                      name="experience_years"
                      value={registerData.experience_years}
                      onChange={handleRegisterChange}
                      min="0"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-all"
                      placeholder="Years of experience"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-xl font-bold hover:from-green-700 hover:to-teal-700 transform hover:scale-[1.02] shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Registering...
                    </>
                  ) : (
                    <>
                      <FaUserPlus />
                      Register
                    </>
                  )}
                </button>
              </form>
            )}

            {/* Back to User Login */}
            <div className="mt-6 text-center">
              <p className="text-gray-600">
                Are you a user?{' '}
                <button
                  onClick={() => navigate('/login')}
                  className="text-green-600 font-bold hover:text-green-700 transition-colors underline"
                >
                  Login as User
                </button>
              </p>
            </div>
          </div>

          {/* Tips Section */}
          <div className="bg-gray-50 p-6 border-t border-gray-200">
            <button
              onClick={() => setShowTips(!showTips)}
              className="flex items-center gap-2 text-gray-700 font-semibold w-full"
            >
              <FaLightbulb className="text-yellow-500" />
              <span>{isLogin ? "Login Tips" : "Registration Tips"}</span>
              <motion.span
                animate={{ rotate: showTips ? 180 : 0 }}
                className="ml-auto"
              >
                ▼
              </motion.span>
            </button>
            
            {showTips && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="mt-4 text-sm text-gray-600 space-y-2"
              >
                {isLogin ? (
                  <>
                    <p>• Use your full name as registered in the system</p>
                    <p>• Enter your email address which also serves as your password</p>
                    <p>• Make sure there are no typos in your credentials</p>
                  </>
                ) : (
                  <>
                    <p>• Your name will be used as your login ID</p>
                    <p>• Your email will be used as your password</p>
                    <p>• New providers are not verified by default and will be reviewed by admins</p>
                    <p>• All fields marked with * are required</p>
                  </>
                )}
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Demo Credentials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-6 p-4 bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl border border-white border-opacity-30"
        >
          <p className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
            <FaLock className="text-yellow-300" />
            Demo Provider Credentials:
          </p>
          <div className="text-sm text-green-100 space-y-1">
            <p><span className="font-medium">Name:</span> <span className="font-mono bg-black bg-opacity-20 px-2 py-1 rounded">Sanjay Raj</span></p>
            <p><span className="font-medium">Email:</span> <span className="font-mono bg-black bg-opacity-20 px-2 py-1 rounded">provider1@service.com</span></p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ProviderLoginPage;