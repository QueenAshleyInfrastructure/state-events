import React from 'react';
import { TextInputProps } from '../../types';

export const TextInput: React.FC<TextInputProps> = ({
  onTextChange,
  placeholder = 'Start typing your content here...',
  initialValue = '',
  value,
  id,
}) => {
  const inputId = id ?? 'textinput-' + Math.random().toString(36).slice(2, 8);

  return (
    <div className="w-full">
      <label htmlFor={inputId} className="sr-only">
        Content input
      </label>
      <textarea
        id={inputId}
        placeholder={placeholder}
        value={value ?? initialValue}
        onChange={(e) => onTextChange((e.target as HTMLTextAreaElement).value)}
        rows={6}
        aria-label="Content input"
        className="w-full p-4 border border-slate-600 rounded-lg bg-white text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-y transition-shadow"
      />
    </div>
  );
};

export default TextInput;
