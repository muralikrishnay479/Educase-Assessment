import React from 'react';

export const TextField = ({ label, type = 'text', placeholder, value, onChange, required = true }) => {
  return (
    <div className="relative w-full mb-space-5">
      <label className="absolute top-[-10px] left-space-4 bg-surface-secondary text-sm font-medium text-primary px-space-1 z-10 tracking-wide">
        {label}
        {required && <span className="text-error ml-0.5">*</span>}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full h-[46px] border border-border px-space-4 rounded-sm text-md text-text-primary placeholder-neutral-300 bg-transparent focus:outline-none focus:border-border-focus transition-colors duration-200"
      />
    </div>
  );
};