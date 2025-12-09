import React from 'react';

const Skeleton = ({ 
  width = '100%', 
  height = '1rem', 
  className = '', 
  borderRadius = '0.5rem',
  ...props 
}) => {
  return (
    <div
      className={`bg-gray-200 animate-pulse ${className}`}
      style={{ width, height, borderRadius }}
      {...props}
    />
  );
};

export default Skeleton;