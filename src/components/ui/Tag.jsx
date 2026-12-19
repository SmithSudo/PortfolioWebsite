import React from 'react';

export const Tag = ({ children, active, className = '' }) => {
  const classes = active 
    ? "border border-electric-blue px-2 py-1 font-code-sm text-code-sm bg-electric-blue text-on-electric-blue brutal-shadow-button cursor-default"
    : "border border-light-outline dark:border-dark-outline px-2 py-1 font-code-sm text-code-sm bg-light-surface/75 dark:bg-dark-surface-container/75 text-light-on-surface dark:text-dark-on-surface hover:border-electric-blue hover:text-electric-blue dark:hover:border-electric-blue-glow dark:hover:text-electric-blue-glow transition-colors cursor-default";
  
  return <span className={`${classes} ${className}`}>{children}</span>;
};
