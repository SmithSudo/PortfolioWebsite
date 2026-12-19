import React from 'react';

const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/SmithSudo',
    ariaLabel: 'Visit Rajbeer Das on GitHub (opens in a new tab)',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-5 h-5 shrink-0"
        aria-hidden="true"
      >
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/rajbeer-das-ab15b1457/',
    ariaLabel: 'Visit Rajbeer Das on LinkedIn (opens in a new tab)',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-5 h-5 shrink-0"
        aria-hidden="true"
      >
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
      </svg>
    ),
  },
];

export const Footer = () => {
  return (
    <footer
      className="w-full bg-light-surface/80 dark:bg-dark-surface/80 backdrop-blur-sm border-t border-light-outline-strong dark:border-dark-outline mt-xl flex flex-col md:flex-row justify-between items-center px-margin py-lg gap-md font-code-sm text-code-sm uppercase relative z-10 snap-end"
      style={{ position: 'relative', zIndex: 10 }}
    >
      <div className="text-light-secondary dark:text-dark-secondary text-center md:text-left">
        BUILT BY RAJBEER DAS // ALL RIGHTS RESERVED
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-md">
        <h2 className="font-code-sm text-code-sm uppercase tracking-widest text-light-secondary dark:text-dark-secondary">
          FIND ME ON
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-md">
          {socialLinks.map(({ name, href, ariaLabel, icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={ariaLabel}
              className="inline-flex items-center gap-sm px-md py-sm bg-light-surface text-light-on-surface border border-light-outline-strong hover:bg-light-primary hover:text-light-on-primary dark:bg-dark-surface dark:border-dark-outline dark:text-dark-on-surface dark:hover:bg-dark-surface-container-high dark:hover:border-dark-outline-glow dark:hover:text-electric-blue-glow font-label-bold text-label-bold uppercase tracking-wider shadow-[4px_4px_0_0_theme(colors.light-outline-strong)] dark:shadow-[4px_4px_0_0_theme(colors.dark-outline)] transition-all duration-150 hover:shadow-[2px_2px_0_0_theme(colors.electric-blue)] hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue"
            >
              {icon}
              <span>{name}</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
