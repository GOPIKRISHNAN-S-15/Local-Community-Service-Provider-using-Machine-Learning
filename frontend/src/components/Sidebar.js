import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaHome, FaSearch, FaRobot, FaCommentDots, FaChartBar,
  FaTimes, FaSignInAlt, FaSignOutAlt, FaUserShield,
  FaEye, FaInfoCircle, FaPhone, FaUser, FaCalendarCheck,
  FaSun, FaMoon
} from 'react-icons/fa';
import Button from './Button';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAdmin, isProvider, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const handleLogout = async () => {
    const success = await logout();
    if (success) {
      navigate('/');
      onClose();
    }
  };

  const isActive = (path) => location.pathname === path;

  const handleNavClick = () => {
    onClose(); // Close drawer when navigating
  };

  // Navigation structures
  const publicNav = {
    main: [
      { path: '/', label: 'Home', icon: FaHome },
      { path: '/services', label: 'Browse Services', icon: FaSearch },
      { path: '/recommendations', label: 'AI Recommendations', icon: FaRobot }
    ],
    info: [
      { path: '/vision', label: 'Vision', icon: FaEye },
      { path: '/about', label: 'About Us', icon: FaInfoCircle },
      { path: '/contact', label: 'Contact', icon: FaPhone }
    ]
  };

  const adminNav = {
    main: [
      { path: '/', label: 'Home', icon: FaHome },
      { path: '/admin/dashboard', label: 'Admin Panel', icon: FaUserShield },
      { path: '/admin/bookings', label: 'All Bookings', icon: FaCalendarCheck },
      { path: '/dashboard', label: 'Analytics', icon: FaChartBar }
    ],
    services: [
      { path: '/services', label: 'Browse Services', icon: FaSearch }
    ],
    info: [
      { path: '/vision', label: 'Vision', icon: FaEye },
      { path: '/about', label: 'About Us', icon: FaInfoCircle },
      { path: '/contact', label: 'Contact', icon: FaPhone }
    ]
  };

  const userNav = {
    main: [
      { path: '/', label: 'Home', icon: FaHome },
      { path: '/profile', label: 'My Profile', icon: FaUser },
      { path: '/bookings', label: 'My Bookings', icon: FaCalendarCheck },
      { path: '/feedback', label: 'Feedback & Reviews', icon: FaCommentDots }
    ],
    services: [
      { path: '/services', label: 'Browse Services', icon: FaSearch },
      { path: '/recommendations', label: 'AI Recommendations', icon: FaRobot }
    ],
    info: [
      { path: '/vision', label: 'Vision', icon: FaEye },
      { path: '/about', label: 'About Us', icon: FaInfoCircle },
      { path: '/contact', label: 'Contact', icon: FaPhone }
    ]
  };

  const providerNav = {
    main: [
      { path: '/', label: 'Home', icon: FaHome },
      { path: '/profile', label: 'My Profile', icon: FaUser },
      { path: '/provider/bookings', label: 'My Bookings', icon: FaCalendarCheck }
    ],
    services: [
      { path: '/services', label: 'Browse Services', icon: FaSearch }
    ],
    info: [
      { path: '/vision', label: 'Vision', icon: FaEye },
      { path: '/about', label: 'About Us', icon: FaInfoCircle },
      { path: '/contact', label: 'Contact', icon: FaPhone }
    ]
  };

  const navStructure = user ? (isAdmin ? adminNav : (isProvider ? providerNav : userNav)) : publicNav;

  const NavItem = ({ item }) => {
    const Icon = item.icon;
    const active = isActive(item.path);

    return (
      <Link to={item.path} onClick={handleNavClick} className="relative block">
        {active && (
          <motion.div
            layoutId="activeNav"
            className="absolute inset-0 bg-purple-100 dark:bg-purple-900/30 rounded-xl"
            initial={false}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        )}
        <motion.div
          whileHover={{ x: 5 }}
          whileTap={{ scale: 0.98 }}
          className={`relative flex items-center gap-3 px-4 py-3 rounded-xl transition-colors z-10 ${active
              ? 'text-purple-700 dark:text-purple-300 font-semibold'
              : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
        >
          <Icon className="text-xl" />
          <span>{item.label}</span>
        </motion.div>
      </Link>
    );
  };

  return (
    <>
      {/* Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40"
          />
        )}
      </AnimatePresence>

      {/* Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed left-0 top-0 h-full w-[280px] bg-white dark:bg-gray-800 shadow-2xl z-50 overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-purple-600 to-blue-600 p-6 flex items-center justify-between z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                  <span className="text-2xl">🏘️</span>
                </div>
                <div>
                  <h2 className="text-white font-bold text-lg">Smart</h2>
                  <p className="text-purple-100 text-xs">Community</p>
                </div>
              </div>

              {/* Close Button */}
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                aria-label="Close menu"
              >
                <FaTimes className="text-white text-xl" />
              </motion.button>
            </div>

            {/* Navigation Content */}
            <div className="p-4 space-y-6">
              {/* Dark Mode Toggle */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={toggleTheme}
                className="w-full flex items-center justify-between px-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                <span className="text-gray-700 dark:text-gray-300 font-semibold">Theme</span>
                <div className="flex items-center gap-2">
                  {theme === 'dark' ? (
                    <>
                      <FaMoon className="text-purple-500" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">Dark</span>
                    </>
                  ) : (
                    <>
                      <FaSun className="text-yellow-500" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">Light</span>
                    </>
                  )}
                </div>
              </motion.button>

              {/* User Info */}
              {user && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-xl border border-purple-200 dark:border-purple-800"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {user.name?.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-gray-800 dark:text-white truncate">{user.name}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400 truncate">{user.email}</p>
                    </div>
                  </div>
                  {isAdmin && (
                    <span className="inline-block px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 text-xs font-bold rounded-full">
                      ADMIN
                    </span>
                  )}
                  {isProvider && (
                    <span className="inline-block px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-xs font-bold rounded-full">
                      PROVIDER
                    </span>
                  )}
                </motion.div>
              )}

              {/* Main Navigation */}
              {navStructure.main && (
                <div>
                  <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 px-2">
                    Main
                  </h3>
                  <div className="space-y-1">
                    {navStructure.main.map((item) => (
                      <NavItem key={item.path} item={item} />
                    ))}
                  </div>
                </div>
              )}

              {/* Services */}
              {navStructure.services && (
                <div>
                  <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 px-2">
                    Services
                  </h3>
                  <div className="space-y-1">
                    {navStructure.services.map((item) => (
                      <NavItem key={item.path} item={item} />
                    ))}
                  </div>
                </div>
              )}

              {/* Info */}
              {navStructure.info && (
                <div>
                  <h3 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2 px-2">
                    Information
                  </h3>
                  <div className="space-y-1">
                    {navStructure.info.map((item) => (
                      <NavItem key={item.path} item={item} />
                    ))}
                  </div>
                </div>
              )}

              {/* Auth Buttons */}
              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                {user ? (
                  <Button
                    onClick={handleLogout}
                    variant="outline"
                    className="w-full justify-center"
                  >
                    <FaSignOutAlt className="mr-2" />
                    Logout
                  </Button>
                ) : (
                  <div className="space-y-2">
                    <Button
                      onClick={() => { navigate('/login'); onClose(); }}
                      variant="primary"
                      className="w-full justify-center"
                    >
                      <FaSignInAlt className="mr-2" />
                      Login
                    </Button>
                    <Button
                      onClick={() => { navigate('/register'); onClose(); }}
                      variant="outline"
                      className="w-full justify-center"
                    >
                      Register
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;