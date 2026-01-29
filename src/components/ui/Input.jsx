import React from 'react';

const Input = React.forwardRef(({ label, error, className = '', ...props }, ref) => {
    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-gray-300 mb-1.5">
                    {label}
                </label>
            )}
            <input
                ref={ref}
                className={`
          w-full px-4 py-2.5 rounded-xl bg-brand-gray border 
          ${error ? 'border-red-500 focus:border-red-500' : 'border-gray-700 focus:border-brand-orange'}
          text-white placeholder-gray-500
          focus:outline-none focus:ring-1 focus:ring-brand-orange
          transition-colors duration-200
          ${className}
        `}
                {...props}
            />
            {error && (
                <p className="mt-1 text-sm text-red-500">{error}</p>
            )}
        </div>
    );
});

Input.displayName = 'Input';

export default Input;
