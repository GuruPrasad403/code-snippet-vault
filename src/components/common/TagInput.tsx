import React, { useState } from 'react';
import { X } from 'lucide-react';

interface TagInputProps {
  value: string[];
  onChange: (tags: string[]) => void;
  label?: string;
  placeholder?: string;
  error?: string;
  maxTags?: number;
}

const TagInput: React.FC<TagInputProps> = ({
  value,
  onChange,
  label,
  placeholder = 'Add tags...',
  error,
  maxTags = 10,
}) => {
  const [inputValue, setInputValue] = useState('');

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag();
    } else if (e.key === 'Backspace' && inputValue === '' && value.length > 0) {
      removeTag(value.length - 1);
    }
  };

  const addTag = () => {
    const tag = inputValue.trim().toLowerCase();
    if (tag && !value.includes(tag) && value.length < maxTags) {
      onChange([...value, tag]);
      setInputValue('');
    }
  };

  const removeTag = (index: number) => {
    const newTags = [...value];
    newTags.splice(index, 1);
    onChange(newTags);
  };

  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          {label}
        </label>
      )}
      <div
        className={`flex flex-wrap items-center p-2 border rounded-md shadow-sm 
          ${error ? 'border-error-500' : 'border-gray-300 dark:border-gray-600'}
          bg-white dark:bg-gray-800 focus-within:ring-2 focus-within:ring-primary-500 focus-within:border-primary-500`}
      >
        {value.map((tag, index) => (
          <span
            key={index}
            className="flex items-center bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 px-2 py-1 rounded-md text-sm mr-2 mb-2"
          >
            {tag}
            <button
              type="button"
              onClick={() => removeTag(index)}
              className="ml-1 text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-200"
            >
              <X size={14} />
            </button>
          </span>
        ))}
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={addTag}
          placeholder={value.length < maxTags ? placeholder : `Maximum ${maxTags} tags`}
          className="flex-grow min-w-[120px] p-1 border-0 focus:ring-0 text-sm bg-transparent dark:text-white"
          disabled={value.length >= maxTags}
        />
      </div>
      {error ? (
        <p className="mt-1 text-sm text-error-500">{error}</p>
      ) : (
        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
          Press Enter or comma to add a tag
        </p>
      )}
    </div>
  );
};

export default TagInput;