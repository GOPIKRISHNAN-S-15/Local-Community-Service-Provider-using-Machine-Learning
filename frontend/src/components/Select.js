import React from 'react';

const Select = ({ 
  label, 
  id, 
  value, 
  onChange, 
  options = [], 
  error, 
  required = false,
  className = '',
  placeholder = 'Select an option',
  ariaDescribedBy,
  ...props 
}) => {
  return (
    <div className="mb-4">
      {label && (
        <label htmlFor={id} className="block text-sm font-semibold mb-2 text-gray-700">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <select
        id={id}
        value={value}
        onChange={onChange}
        required={required}
        aria-describedby={ariaDescribedBy}
        className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none transition-all ${
          error 
            ? 'border-red-500 focus:border-red-500' 
            : 'border-gray-200 focus:border-purple-500'
        } ${className}`}
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <p id={ariaDescribedBy} className="mt-1 text-red-500 text-sm">{error}</p>}
    </div>
  );
};

export default Select;