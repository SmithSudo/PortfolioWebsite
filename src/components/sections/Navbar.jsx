import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Button } from '../ui/Button';

export const Navbar = () => {
  const { toggleTheme, isDark } = useTheme();

  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-margin h-xl bg-surface border-b-2 border-on-surface brutal-shadow transition-colors">
      <div className="font-display-lg text-headline-md md:text-display-lg tracking-tighter text-primary">PORTFOLIO_V1</div>
      <div className="hidden md:flex gap-md">
        <a href="#intro" className="font-code-sm text-code-sm bg-on-surface text-surface px-2 py-1 brutal-border">Intro</a>
        <a href="#quals" className="font-code-sm text-code-sm text-on-surface hover:bg-primary-container hover:text-on-primary-container px-2 py-1 brutal-border hover:translate-x-[2px] hover:translate-y-[2px] transition-transform">Quals</a>
        <a href="#projects" className="font-code-sm text-code-sm text-on-surface hover:bg-primary-container hover:text-on-primary-container px-2 py-1 brutal-border hover:translate-x-[2px] hover:translate-y-[2px] transition-transform">Projects</a>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="icon" onClick={toggleTheme} aria-label="Toggle dark mode">
          <span className="material-symbols-outlined text-on-surface group-hover:text-primary">
            {isDark ? 'light_mode' : 'dark_mode'}
          </span>
        </Button>
      </div>
    </nav>
  );
};
