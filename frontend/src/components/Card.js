import React from 'react';
import { motion } from 'framer-motion';

const Card = ({
  children,
  className = '',
  hoverEffect = true,
  shadow = 'lg',
  rounded = '2xl',
  padding = '6',
  role = 'region',
  ariaLabel,
  ...props
}) => {
  const shadowClasses = {
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-xl',
    '2xl': 'shadow-2xl'
  };

  const roundedClasses = {
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    '2xl': 'rounded-2xl'
  };

  const paddingClasses = {
    0: 'p-0',
    1: 'p-1',
    2: 'p-2',
    3: 'p-3',
    4: 'p-4',
    5: 'p-5',
    6: 'p-6',
    8: 'p-8'
  };

  const baseClasses = 'bg-white dark:bg-gray-800 transition-colors duration-300';
  const shadowClass = shadowClasses[shadow] || shadowClasses.lg;
  const roundedClass = roundedClasses[rounded] || roundedClasses['2xl'];
  const paddingClass = paddingClasses[padding] || paddingClasses[6];

  const classes = `${baseClasses} ${shadowClass} ${roundedClass} ${paddingClass} ${className}`;

  return (
    <motion.div
      whileHover={hoverEffect ? {
        y: -8,
        rotateX: 2,
        rotateY: 2,
        scale: 1.01,
        transition: { duration: 0.2 }
      } : {}}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className={classes}
      role={role}
      aria-label={ariaLabel}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;