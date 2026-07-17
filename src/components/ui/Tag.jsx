import React from 'react';

export const Tag = ({ children, active, className = '' }) => {
  const classes = active 
    ? "brutal-border px-2 py-1 font-code-sm text-code-sm bg-secondary text-on-secondary brutal-shadow-button cursor-default"
    : "brutal-border px-2 py-1 font-code-sm text-code-sm bg-surface hover:bg-primary-container hover:text-on-primary-container transition-colors cursor-default";
  
  return <span className={`${classes} ${className}`}>{children}</span>;
};
