import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import { FaUser, FaLock, FaUserShield, FaEnvelope } from 'react-icons/fa';
import Input from '../components/Input';
import Button from '../components/Button';

const LoginPage = () => {
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const endpoint = isAdmin ? 'http://localhost:5000/api/admin/login' : 'http://localhost:5000/api/user/login';
      const payload = isAdmin
        ? { username: formData.username, password: formData.password }
        : { email: formData.email, password: formData.password };

      const response = await axios.post(endpoint, payload, { withCredentials: true });

      if (response.data.success) {
        toast.success(`Welcome ${isAdmin ? 'Admin' : response.data.user.name}!`);
        localStorage.setItem('user', JSON.stringify(response.data));
        localStorage.setItem('isAdmin', isAdmin);

        // Small delay to ensure session is set, then reload to refresh sidebar
        setTimeout(() => {
          // Redirect based on user type
          if (isAdmin) {
            window.location.href = '/admin/dashboard';
          } else {
            window.location.href = '/';
          }
        }, 500);
      }
    } catch (error) {
      toast.error(error.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500 flex items-center justify-center px-6 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl max-w-md w-full p-8 transition-colors duration-300"
      >
        {/* Toggle Buttons */}
        <div className="flex gap-2 mb-8">
          <button
            onClick={() => setIsAdmin(false)}
            className={`flex-1 py-3 rounded-xl font-bold transition-all duration-300 ${!isAdmin
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
          >
            <FaUser className="inline mr-2" />
            User Login
          </button>
          <button
            onClick={() => setIsAdmin(true)}
            className={`flex-1 py-3 rounded-xl font-bold transition-all duration-300 ${isAdmin
                ? 'bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-lg'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
          >
            <FaUserShield className="inline mr-2" />
            Admin
          </button>
        </div>

        {/* Logo/Title */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
            Welcome Back!
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {isAdmin ? 'Admin Portal Access' : 'Sign in to continue'}
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-2">
          {isAdmin ? (
            <Input
              label="Username"
              id="username"
              name="username"
              type="text"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter admin username"
              required
              icon={FaUser}
            />
          ) : (
            <Input
              label="Email Address"
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              icon={FaEnvelope}
            />
          )}

          <div>
            <div className="flex justify-end mb-1">
              {!isAdmin && (
                <button
                  type="button"
                  onClick={() => navigate('/forgot-password')}
                  className="text-xs text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-semibold transition-colors"
                >
                  Forgot Password?
                </button>
              )}
            </div>
            <Input
              label="Password"
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              icon={FaLock}
            />
          </div>

          <Button
            type="submit"
            isLoading={loading}
            fullWidth
            variant={isAdmin ? 'danger' : 'primary'}
            className="mt-4"
          >
            {isAdmin ? (
              <span className="flex items-center justify-center gap-2">
                <FaUserShield />
                Admin Sign In
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                <FaLock />
                Sign In
              </span>
            )}
          </Button>
        </form>

        {/* Register Link (Only for users) */}
        {!isAdmin && (
          <div className="mt-6 text-center">
            <p className="text-gray-600 dark:text-gray-400">
              Don't have an account?{' '}
              <button
                onClick={() => navigate('/register')}
                className="text-purple-600 dark:text-purple-400 font-bold hover:text-purple-700 dark:hover:text-purple-300 transition-colors"
              >
                Register here
              </button>
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default LoginPage;
