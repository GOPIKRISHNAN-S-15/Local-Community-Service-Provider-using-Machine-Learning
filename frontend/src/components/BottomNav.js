import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHome, FaSearch, FaUser, FaCalendarCheck, FaCommentDots, FaRobot, FaUserShield, FaChartBar } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const BottomNav = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { isAdmin } = useAuth();

    // User navigation items (default)
    const userNavItems = [
        { path: '/', icon: FaHome, label: 'Home' },
        { path: '/services', icon: FaSearch, label: 'Services' },
        { path: '/recommendations', icon: FaRobot, label: 'AI Recs' },
        { path: '/bookings', icon: FaCalendarCheck, label: 'Bookings' },
        { path: '/feedback', icon: FaCommentDots, label: 'Feedback' }
    ];

    // Admin navigation items
    const adminNavItems = [
        { path: '/', icon: FaHome, label: 'Home' },
        { path: '/services', icon: FaSearch, label: 'Services' },
        { path: '/admin/dashboard', icon: FaUserShield, label: 'Admin Panel' },
        { path: '/admin/bookings', icon: FaCalendarCheck, label: 'All Bookings' },
        { path: '/dashboard', icon: FaChartBar, label: 'Analytics' }
    ];

    // Select navigation items based on user role
    const navItems = isAdmin ? adminNavItems : userNavItems;

    const isActive = (path) => location.pathname === path;

    return (
        <motion.nav
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 shadow-2xl z-40"
        >
            <div className="flex justify-around items-center h-16 max-w-screen-xl mx-auto px-4">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.path);

                    return (
                        <motion.button
                            key={item.path}
                            onClick={() => navigate(item.path)}
                            whileTap={{ scale: 0.9 }}
                            className="relative flex flex-col items-center justify-center flex-1 h-full group"
                        >
                            {/* Active Indicator */}
                            {active && (
                                <motion.div
                                    layoutId="bottomNavActive"
                                    className="absolute top-0 w-12 h-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-b-full"
                                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                                />
                            )}

                            {/* Icon */}
                            <motion.div
                                whileHover={{ scale: 1.1 }}
                                className={`transition-colors duration-200 ${active
                                    ? 'text-purple-600 dark:text-purple-400'
                                    : 'text-gray-500 dark:text-gray-400 group-hover:text-purple-500 dark:group-hover:text-purple-300'
                                    }`}
                            >
                                <Icon className="text-2xl" />
                            </motion.div>

                            {/* Label */}
                            <span
                                className={`text-xs mt-1 font-medium transition-colors duration-200 ${active
                                    ? 'text-purple-600 dark:text-purple-400'
                                    : 'text-gray-500 dark:text-gray-400 group-hover:text-purple-500 dark:group-hover:text-purple-300'
                                    }`}
                            >
                                {item.label}
                            </span>
                        </motion.button>
                    );
                })}
            </div>
        </motion.nav>
    );
};

export default BottomNav;
