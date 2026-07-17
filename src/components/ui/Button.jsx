import React from 'react';

export const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseClasses = "brutal-border px-lg py-md font-label-bold text-label-bold brutal-shadow-button transition-colors";
  
  const variants = {
    primary: "bg-primary text-on-primary",
    surface: "bg-surface text-on-surface hover:bg-surface-variant",
    icon: "p-1 border-2 border-on-surface brutal-shadow-button hover:bg-surface-variant group",
  };

  return (
    <button className={`${baseClasses} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};
