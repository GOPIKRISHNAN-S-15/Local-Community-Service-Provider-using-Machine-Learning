import React from 'react';
import { motion } from 'framer-motion';
import { FaSpinner } from 'react-icons/fa';

const Button = ({
  children,
  variant = 'primary',
  size = 'medium',
  onClick,
  disabled = false,
  isLoading = false,
  fullWidth = false,
  type = 'button',
  className = '',
  ariaLabel,
  ...props
}) => {
  const baseClasses = 'relative font-semibold rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 overflow-hidden';

  const variants = {
    primary: 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 focus:ring-purple-500 shadow-lg hover:shadow-purple-500/30',
    secondary: 'bg-white text-purple-600 border-2 border-purple-600 hover:bg-purple-50 focus:ring-purple-500',
    danger: 'bg-gradient-to-r from-red-500 to-pink-600 text-white hover:from-red-600 hover:to-pink-700 focus:ring-red-500 shadow-lg hover:shadow-red-500/30',
    success: 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700 focus:ring-green-500 shadow-lg hover:shadow-green-500/30',
    outline: 'bg-transparent text-purple-600 border-2 border-purple-600 hover:bg-purple-50 focus:ring-purple-500'
  };

  const sizes = {
    small: 'px-4 py-2 text-sm',
    medium: 'px-6 py-3 text-base',
    large: 'px-8 py-4 text-lg'
  };

  const widthClass = fullWidth ? 'w-full' : '';
  const disabledClass = (disabled || isLoading) ? 'opacity-70 cursor-not-allowed' : '';

  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${widthClass} ${disabledClass} ${className}`;

  return (
    <motion.button
      whileHover={(!disabled && !isLoading) ? { scale: 1.02, translateY: -2 } : {}}
      whileTap={(!disabled && !isLoading) ? { scale: 0.98 } : {}}
      className={classes}
      onClick={onClick}
      disabled={disabled || isLoading}
      type={type}
      aria-label={ariaLabel}
      {...props}
    >
      <div className="flex items-center justify-center gap-2">
        {isLoading && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          >
            <FaSpinner className="w-4 h-4" />
          </motion.div>
        )}
        {children}
      </div>
    </motion.button>
  );
};

export default Button;