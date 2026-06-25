import React from 'react';

export const Button = ({ children, variant = 'primary', onClick, type = 'button' }) => {
  const variantClasses = variant === 'primary'
    ? 'bg-primary text-text-inverse hover:bg-primary-hover'
    : 'bg-secondary text-text-primary hover:bg-secondary-hover';

  return (
    <button
      type={type}
      onClick={onClick}
      className={`w-full text-center block font-medium rounded-sm text-md py-space-3 transition-all duration-200 active:scale-[0.99] ${variantClasses}`}
    >
      {children}
    </button>
  );
};