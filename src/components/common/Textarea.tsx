import React, { forwardRef } from 'react';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, fullWidth = true, className = '', ...props }, ref) => {
    return (
      <div className={`mb-4 ${fullWidth ? 'w-full' : ''}`}>
        {label && (
          <label
            htmlFor={props.id}
            className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
          >
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          className={`px-4 py-2 border rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 block w-full sm:text-sm
            ${error ? 'border-error-500' : 'border-gray-300 dark:border-gray-600'}
            ${
              props.disabled
                ? 'bg-gray-100 cursor-not-allowed'
                : 'bg-white dark:bg-gray-800'
            }
            dark:text-white
            ${className}
          `}
          {...props}
        />
        {error && <p className="mt-1 text-sm text-error-500">{error}</p>}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

export default Textarea;