import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHome, FaSearch, FaRobot, FaCommentDots, FaChartBar, FaBars, FaTimes, FaSignInAlt, FaSignOutAlt, FaUserShield, FaEye, FaInfoCircle, FaPhone } from 'react-icons/fa';
import axios from 'axios';
import { toast } from 'react-toastify';
import Button from './Button';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/check-auth', { withCredentials: true });
      if (response.data.authenticated) {
        setUser(response.data.user);
        setIsAdmin(response.data.is_admin);
      }
    } catch (error) {
      // Not authenticated
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:5000/api/logout', {}, { withCredentials: true });
      setUser(null);
      setIsAdmin(false);
      localStorage.clear();
      toast.success('Logged out successfully');
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  // Define navigation items based on auth state
  const publicNavItems = [
    { path: '/', label: 'Home', icon: FaHome },
    { path: '/vision', label: 'Vision', icon: FaEye },
    { path: '/about', label: 'About Us', icon: FaInfoCircle },
    { path: '/contact', label: 'Contact', icon: FaPhone },
  ];

  const userNavItems = [
    { path: '/', label: 'Home', icon: FaHome },
    { path: '/services', label: 'Services', icon: FaSearch },
    { path: '/recommendations', label: 'AI Recommendations', icon: FaRobot },
    { path: '/feedback', label: 'Feedback', icon: FaCommentDots },
    { path: '/dashboard', label: 'Analytics', icon: FaChartBar },
    { path: '/vision', label: 'Vision', icon: FaEye },
    { path: '/about', label: 'About Us', icon: FaInfoCircle },
    { path: '/contact', label: 'Contact', icon: FaPhone },
  ];

  const adminNavItems = [
    { path: '/', label: 'Home', icon: FaHome },
    { path: '/admin/dashboard', label: 'Admin Panel', icon: FaUserShield },
    { path: '/services', label: 'Services', icon: FaSearch },
    { path: '/recommendations', label: 'AI Recommendations', icon: FaRobot },
    { path: '/feedback', label: 'Feedback', icon: FaCommentDots },
    { path: '/dashboard', label: 'Analytics', icon: FaChartBar },
    { path: '/vision', label: 'Vision', icon: FaEye },
    { path: '/about', label: 'About Us', icon: FaInfoCircle },
    { path: '/contact', label: 'Contact', icon: FaPhone },
  ];

  // Select nav items based on auth state
  let navItems = publicNavItems;
  if (user) {
    navItems = isAdmin ? adminNavItems : userNavItems;
  }

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-gradient-to-r from-purple-700 via-blue-600 to-cyan-600 shadow-2xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <motion.div
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.6 }}
              className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg"
            >
              <span className="text-2xl">🏘️</span>
            </motion.div>
            <div>
              <h1 className="text-white text-2xl font-bold group-hover:text-yellow-300 transition-colors">
                Smart Community
              </h1>
              <p className="text-purple-200 text-xs">ML-Powered Services</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              
              return (
                <Link key={item.path} to={item.path}>
                  <motion.div
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-5 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all duration-300 ${
                      active
                        ? 'bg-white text-purple-700 shadow-lg'
                        : 'text-white hover:bg-white hover:bg-opacity-20'
                    }`}
                  >
                    <Icon className={active ? 'text-purple-600' : 'text-white'} />
                    <span>{item.label}</span>
                  </motion.div>
                </Link>
              );
            })}
            
            {/* Login/Logout Button */}
            {user ? (
              <Button
                onClick={handleLogout}
                variant="danger"
                className="ml-4 flex items-center gap-2"
              >
                <FaSignOutAlt />
                <span>Logout</span>
              </Button>
            ) : (
              <Link to="/login">
                <Button
                variant="secondary"
                className="ml-4 flex items-center gap-2"
              >
                <FaSignInAlt />
                <span>Login</span>
              </Button>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white text-2xl p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-all"
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden mt-4 space-y-2"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div
                    className={`px-4 py-3 rounded-xl font-semibold flex items-center gap-3 transition-all ${
                      active
                        ? 'bg-white text-purple-700'
                        : 'text-white hover:bg-white hover:bg-opacity-20'
                    }`}
                  >
                    <Icon />
                    <span>{item.label}</span>
                  </div>
                </Link>
              );
            })}
            
            {/* Mobile Login/Logout */}
            <div className="mt-2">
              {user ? (
                <button
                  onClick={() => { handleLogout(); setMobileMenuOpen(false); }}
                  className="w-full px-4 py-3 bg-red-500 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-red-600 transition-all"
                >
                  <FaSignOutAlt />
                  <span>Logout</span>
                </button>
              ) : (
                <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                  <div className="w-full px-4 py-3 bg-white text-purple-700 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-yellow-300 transition-all">
                    <FaSignInAlt />
                    <span>Login</span>
                  </div>
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
