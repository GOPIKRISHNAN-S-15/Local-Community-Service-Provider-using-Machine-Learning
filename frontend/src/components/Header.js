import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaBars, FaSignOutAlt, FaUser, FaSignInAlt } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const Header = ({ onMenuClick }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        const success = await logout();
        if (success) {
            navigate('/');
        }
    };

    return (
        <header className="fixed top-0 left-0 right-0 h-16 bg-white dark:bg-gray-900 shadow-md z-30 flex items-center justify-between px-4 transition-colors duration-300">
            {/* Left: Hamburger & Logo */}
            <div className="flex items-center gap-4">
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={onMenuClick}
                    className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
                >
                    <FaBars className="text-xl" />
                </motion.button>

                <div
                    className="flex items-center gap-2 cursor-pointer"
                    onClick={() => navigate('/')}
                >
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                        SC
                    </div>
                    <span className="font-bold text-lg text-gray-800 dark:text-white hidden sm:block">
                        Smart Community
                    </span>
                </div>
            </div>

            {/* Right: User Profile & Logout */}
            <div className="flex items-center gap-3">
                {user ? (
                    <>
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-full border border-gray-200 dark:border-gray-700 cursor-pointer"
                            onClick={() => navigate('/profile')}
                        >
                            <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                                {user.name?.charAt(0).toUpperCase() || <FaUser />}
                            </div>
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-200 hidden sm:block max-w-[100px] truncate">
                                {user.name}
                            </span>
                        </motion.div>

                        <motion.button
                            whileHover={{ scale: 1.1, color: '#ef4444' }}
                            whileTap={{ scale: 0.9 }}
                            onClick={handleLogout}
                            className="p-2 text-gray-500 dark:text-gray-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                            title="Logout"
                        >
                            <FaSignOutAlt className="text-xl" />
                        </motion.button>
                    </>
                ) : (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/login')}
                        className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors shadow-md"
                    >
                        <FaSignInAlt />
                        <span className="hidden sm:inline">Login</span>
                    </motion.button>
                )}
            </div>
        </header>
    );
};

export default Header;
