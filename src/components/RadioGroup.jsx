import React from 'react';

export const RadioGroup = ({ label, options, name, selectedValue, onChange }) => {
  return (
    <div className="w-full mb-space-5">
      <label className="block text-sm font-medium text-text-primary mb-2 tracking-wide">
        {label} <span className="text-error">*</span>
      </label>
      <div className="flex gap-4">
        {options.map((option) => (
          <label key={option.value} className="flex items-center cursor-pointer group">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={selectedValue === option.value}
              onChange={() => onChange(option.value)}
              className="sr-only"
            />
            <div className={`w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center mr-2 transition-colors ${selectedValue === option.value ? 'border-primary' : 'border-border'}`}>
              {selectedValue === option.value && (
                <div className="w-[10px] h-[10px] bg-primary rounded-full" />
              )}
            </div>
            <span className="text-base text-text-primary">{option.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
};