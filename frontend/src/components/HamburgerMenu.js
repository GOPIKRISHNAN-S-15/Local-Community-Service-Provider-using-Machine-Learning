import React from 'react';
import { motion } from 'framer-motion';
import { FaBars } from 'react-icons/fa';

const HamburgerMenu = ({ onClick }) => {
    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
            className="fixed top-4 left-4 z-50 p-3 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700"
            aria-label="Open menu"
        >
            <FaBars className="text-2xl text-purple-600 dark:text-purple-400" />
        </motion.button>
    );
};

export default HamburgerMenu;
