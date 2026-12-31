import React from 'react';

export const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseClasses = "px-lg py-md font-label-bold text-label-bold brutal-shadow-button transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue";
  
  const variants = {
    primary: "bg-electric-blue text-on-electric-blue border border-electric-blue hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary dark:hover:bg-dark-on-surface dark:hover:text-dark-surface dark:hover:border-dark-on-surface",
    surface: "bg-light-surface text-light-on-surface border border-light-outline-strong hover:bg-light-primary hover:text-light-on-primary dark:bg-dark-surface dark:text-dark-on-surface dark:border-dark-outline dark:hover:bg-dark-surface-container-high dark:hover:text-dark-on-surface-container-high",
    icon: "p-1 border border-light-outline text-light-on-surface hover:border-electric-blue hover:text-electric-blue dark:border-dark-outline dark:text-dark-on-surface dark:hover:border-electric-blue-glow dark:hover:text-electric-blue-glow brutal-shadow-button group",
  };

  return (
    <button className={`${baseClasses} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};
