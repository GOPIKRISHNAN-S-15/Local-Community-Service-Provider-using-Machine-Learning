import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Input = ({
  label,
  id,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  required = false,
  className = '',
  ariaDescribedBy,
  icon: Icon,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const hasValue = value && value.toString().length > 0;

  return (
    <div className="mb-6 relative">
      <div className="relative">
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          required={required}
          aria-describedby={ariaDescribedBy}
          className={`
            w-full px-4 py-4 bg-gray-50 dark:bg-gray-800 border-2 rounded-xl outline-none transition-all duration-300
            ${Icon ? 'pl-11' : 'pl-4'}
            ${error
              ? 'border-red-500 focus:border-red-500 bg-red-50 dark:bg-red-900/10'
              : 'border-gray-200 dark:border-gray-700 focus:border-purple-500 focus:bg-white dark:focus:bg-gray-800 focus:shadow-lg focus:shadow-purple-500/10'
            }
            ${className}
          `}
          placeholder={isFocused ? placeholder : ''}
          {...props}
        />

        {/* Floating Label */}
        {label && (
          <label
            htmlFor={id}
            className={`
              absolute left-4 transition-all duration-200 pointer-events-none
              ${Icon ? 'left-11' : 'left-4'}
              ${(isFocused || hasValue)
                ? '-top-2.5 text-xs bg-white dark:bg-gray-800 px-2 text-purple-600 font-bold'
                : 'top-4 text-gray-500 dark:text-gray-400'
              }
              ${error ? 'text-red-500' : ''}
            `}
          >
            {label} {required && <span className="text-red-500">*</span>}
          </label>
        )}

        {/* Icon */}
        {Icon && (
          <div className={`absolute left-4 top-4 transition-colors duration-300 ${isFocused ? 'text-purple-600' : 'text-gray-400'}`}>
            <Icon className="text-lg" />
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          id={ariaDescribedBy}
          className="mt-1 text-red-500 text-sm flex items-center gap-1 ml-1"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
};

export default Input;