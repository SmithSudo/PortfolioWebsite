import React from 'react';
import { Tag } from '../ui/Tag';

export const Qualifications = () => {
  return (
    <>
      {/* Divider */}
      <div className="w-full border-t border-light-outline-strong dark:border-dark-outline my-xl relative">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-light-surface dark:bg-dark-surface px-4 font-code-sm text-code-sm text-light-secondary dark:text-dark-secondary">SECTION_END</div>
      </div>

      <section className="w-full flex flex-col gap-lg relative z-10 bg-light-surface/65 dark:bg-dark-surface/65 border-t border-light-outline dark:border-dark-outline py-lg px-md" id="quals">
        <h2 className="font-headline-md text-headline-md uppercase inline-block border-b border-light-outline-strong dark:border-dark-outline pb-1 mb-md w-fit text-light-on-surface dark:text-dark-on-surface">Qualifications.log</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-margin">
          {/* Roles */}
          <div className="flex flex-col gap-md border border-light-outline dark:border-dark-outline p-md bg-light-surface/75 dark:bg-dark-surface-container/75 backdrop-blur-sm brutal-shadow">
            <div className="flex items-center gap-2 border-b border-light-outline-strong dark:border-dark-outline pb-2 mb-2 text-light-on-surface dark:text-dark-on-surface">
              <span className="material-symbols-outlined">work</span>
              <h3 className="font-label-bold text-label-bold uppercase">Work History</h3>
            </div>
            
            <div className="flex gap-4 items-start group">
              <div className="mt-1 w-3 h-3 bg-electric-blue border border-electric-blue group-hover:bg-electric-blue-glow transition-colors"></div>
              <div className="flex flex-col">
                <span className="font-label-bold text-label-bold text-light-on-surface dark:text-dark-on-surface">Lead Architect @ TechCorp</span>
                <span className="font-code-sm text-code-sm text-light-secondary dark:text-dark-secondary">2021 - PRESENT</span>
                <p className="font-body-md text-body-md text-light-on-surface dark:text-dark-on-surface mt-1">Orchestrated the migration of monolithic legacy systems into highly decoupled brutalist microservices.</p>
              </div>
            </div>
            
            <div className="flex gap-4 items-start group">
              <div className="mt-1 w-3 h-3 bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline dark:border-dark-outline group-hover:bg-electric-blue transition-colors"></div>
              <div className="flex flex-col">
                <span className="font-label-bold text-label-bold text-light-on-surface dark:text-dark-on-surface">Frontend Mercenary @ Startup.io</span>
                <span className="font-code-sm text-code-sm text-light-secondary dark:text-dark-secondary">2018 - 2021</span>
                <p className="font-body-md text-body-md text-light-on-surface dark:text-dark-on-surface mt-1">Built responsive, high-performance UIs while strictly adhering to 4px baseline grids.</p>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="flex flex-col gap-md border border-light-outline dark:border-dark-outline p-md bg-light-surface/75 dark:bg-dark-surface-container/75 backdrop-blur-sm brutal-shadow">
            <div className="flex items-center gap-2 border-b border-light-outline-strong dark:border-dark-outline pb-2 mb-2 text-light-on-surface dark:text-dark-on-surface">
              <span className="material-symbols-outlined">code_blocks</span>
              <h3 className="font-label-bold text-label-bold uppercase">Core Protocols</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <Tag>C/C++</Tag>
              <Tag>HTML</Tag>
              <Tag>MySQL</Tag>
              <Tag>Rust</Tag>
              <Tag>CSS</Tag>
              <Tag>JS</Tag>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
