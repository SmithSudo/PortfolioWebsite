import React from 'react';

const NAV_ITEMS = [
  { id: 'intro', label: 'Intro' },
  { id: 'quals', label: 'Quals' },
  { id: 'projects', label: 'Projects' },
];

export const Navbar = ({ activePage = 'intro', onNavigate }) => {
  const handleClick = (e, id) => {
    e.preventDefault();
    if (onNavigate) onNavigate(id);
  };

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 flex justify-end items-center px-margin h-xl bg-light-surface/85 dark:bg-dark-surface/85 backdrop-blur-sm border-b border-light-outline dark:border-dark-outline brutal-shadow transition-colors"
      style={{ zIndex: 50 }}
    >
      <div className="flex gap-2 md:gap-md">
        {NAV_ITEMS.map(({ id, label }) => {
          const isActive = activePage === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => handleClick(e, id)}
              aria-current={isActive ? 'page' : undefined}
              className={`font-code-sm text-code-sm px-2 py-1 border transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue ${
                isActive
                  ? 'bg-electric-blue text-on-electric-blue border-electric-blue brutal-shadow'
                  : 'text-light-secondary dark:text-dark-secondary border-light-outline dark:border-dark-outline hover:text-electric-blue dark:hover:text-electric-blue-glow hover:border-electric-blue dark:hover:border-electric-blue-glow hover:translate-x-[2px] hover:translate-y-[2px]'
              }`}
            >
              {label}
            </a>
          );
        })}
      </div>
    </nav>
  );
};
