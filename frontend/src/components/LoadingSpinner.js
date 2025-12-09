import React from 'react';

const LoadingSpinner = ({ size = 'md', className = '', ariaLabel = 'Loading' }) => {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  };
  
  const spinnerSize = sizeClasses[size] || sizeClasses.md;
  
  return (
    <div className={`flex justify-center items-center ${className}`} aria-label={ariaLabel} role="status">
      <div className={`${spinnerSize} border-4 border-purple-500 border-t-transparent rounded-full animate-spin`}></div>
    </div>
  );
};

export default LoadingSpinner;