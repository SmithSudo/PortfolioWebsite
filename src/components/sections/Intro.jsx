import React from 'react';
import { Button } from '../ui/Button';

export const Intro = () => {
  return (
    <section id="intro" className="w-full flex flex-col md:flex-row items-center gap-xl mt-xl pt-xl relative z-10">
      <div className="w-full md:w-1/2 flex flex-col gap-lg">
        <div className="inline-block px-3 py-1 brutal-border bg-secondary-container text-on-secondary-container w-fit font-code-sm text-code-sm brutal-shadow">
          STATUS: ONLINE
        </div>
        <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg uppercase leading-none">
          HELLO, I AM <br />
          <span className="text-primary bg-primary-fixed px-2 brutal-border-4 inline-block mt-2 brutal-shadow-lg">Rajbeer Das</span>
        </h1>
        <p className="font-body-lg text-body-lg max-w-lg brutal-border p-md bg-surface brutal-shadow">
          Full-stack developer and digital brutalist. Building uncompromising web experiences with raw HTML, CSS, and a borderline unhealthy obsession with grid alignments. I turn caffeine into functional chaos.
        </p>
        <div className="flex gap-md mt-sm">
          <Button variant="primary">INITIALIZE_CONTACT</Button>
          <Button variant="surface">READ_MANUAL</Button>
        </div>
      </div>
      
      <div className="w-full md:w-1/2 flex justify-center relative mt-xl md:mt-0">
        <div className="relative w-64 h-64 md:w-80 md:h-80 brutal-border-4 brutal-shadow-lg bg-surface p-2 z-10 overflow-hidden group">
          <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none"></div>
          <img 
            className="w-full h-full object-cover dither-img transition-all duration-300 group-hover:grayscale-0 group-hover:filter-none" 
            alt="System Avatar" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlGGSLPmXlDyYyVyF5EbZVN0jnXwnQrYGqtblTYgTPbxdXget6Hya03uMKe3gA-oma4ix_5U9-8GA3PqEOE8EcaqBIJEYJac-XNpYtFkmxiyOVeWY1sA_XbV85hh9yQuRs6DjQL2N9PP87Ri6GPYlBKxwhiK7F2zFVgfqzJPdJ9Jsoxr5cFAcEYYbknSMlexZFxI-TCgUBkvQBCvcus0uT3sbz_MMN5P7tzEUAwQw2jZAUIfDcThNT" 
          />
          <div className="absolute bottom-2 right-2 bg-on-surface text-surface font-code-sm text-code-sm px-1 z-20">SYS_AVATAR.BMP</div>
        </div>
        <div className="absolute -top-4 -right-4 w-24 h-24 brutal-border bg-secondary-fixed brutal-shadow -z-0"></div>
        <div className="absolute -bottom-8 -left-8 w-32 h-32 brutal-border bg-outline-variant brutal-shadow -z-0 flex items-center justify-center">
          <span className="material-symbols-outlined text-[48px] text-on-surface opacity-50">terminal</span>
        </div>
      </div>
    </section>
  );
};
