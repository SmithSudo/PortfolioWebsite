import React from 'react';

export const Footer = () => {
  return (
    <footer className="w-full border-t-2 border-on-surface mt-xl flex flex-col md:flex-row justify-between items-center px-margin py-lg gap-md bg-surface font-code-sm text-code-sm uppercase z-50 relative">
      <div className="font-label-bold text-label-bold">PORTFOLIO_V1</div>
      <div className="text-on-surface opacity-80 text-center md:text-left">BUILT IN 19XX // ALL RIGHTS RESERVED</div>
      <div className="flex gap-md">
        <a className="text-on-surface opacity-80 hover:text-primary transition-colors flex items-center gap-1 group" href="#github">
          <span className="material-symbols-outlined text-[16px] group-hover:animate-pulse">circle</span> github
        </a>
        <a className="text-on-surface opacity-80 hover:text-primary transition-colors flex items-center gap-1 group" href="#terminal">
          <span className="material-symbols-outlined text-[16px]">terminal</span> terminal
        </a>
        <a className="text-primary underline hover:text-primary-fixed-dim transition-colors flex items-center gap-1" href="#mail">
          <span className="material-symbols-outlined text-[16px]">mail</span> mail
        </a>
      </div>
    </footer>
  );
};
