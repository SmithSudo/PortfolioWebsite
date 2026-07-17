import React from 'react';
import { Tag } from '../ui/Tag';

export const Qualifications = () => {
  return (
    <>
      {/* Divider */}
      <div className="w-full border-t-4 border-on-surface my-xl relative">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-background px-4 font-code-sm text-code-sm text-on-surface-variant">SECTION_END</div>
      </div>

      <section className="w-full flex flex-col gap-lg relative z-10" id="quals">
        <h2 className="font-headline-md text-headline-md uppercase inline-block border-b-2 border-on-surface pb-1 mb-md w-fit">Qualifications.log</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-margin">
          {/* Roles */}
          <div className="flex flex-col gap-md brutal-border p-md bg-surface brutal-shadow">
            <div className="flex items-center gap-2 border-b-2 border-on-surface pb-2 mb-2">
              <span className="material-symbols-outlined">work</span>
              <h3 className="font-label-bold text-label-bold uppercase">Work History</h3>
            </div>
            
            <div className="flex gap-4 items-start group">
              <div className="mt-1 w-3 h-3 bg-primary brutal-border group-hover:bg-secondary transition-colors"></div>
              <div className="flex flex-col">
                <span className="font-label-bold text-label-bold">Lead Architect @ TechCorp</span>
                <span className="font-code-sm text-code-sm text-on-surface-variant">2021 - PRESENT</span>
                <p className="font-body-md text-body-md mt-1">Orchestrated the migration of monolithic legacy systems into highly decoupled brutalist microservices.</p>
              </div>
            </div>
            
            <div className="flex gap-4 items-start group">
              <div className="mt-1 w-3 h-3 bg-surface-variant brutal-border group-hover:bg-primary transition-colors"></div>
              <div className="flex flex-col">
                <span className="font-label-bold text-label-bold">Frontend Mercenary @ Startup.io</span>
                <span className="font-code-sm text-code-sm text-on-surface-variant">2018 - 2021</span>
                <p className="font-body-md text-body-md mt-1">Built responsive, high-performance UIs while strictly adhering to 4px baseline grids.</p>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="flex flex-col gap-md brutal-border p-md bg-surface-container-low brutal-shadow">
            <div className="flex items-center gap-2 border-b-2 border-on-surface pb-2 mb-2">
              <span className="material-symbols-outlined">code_blocks</span>
              <h3 className="font-label-bold text-label-bold uppercase">Core Protocols</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <Tag>HTML5_RAW</Tag>
              <Tag>TAILWIND_V3</Tag>
              <Tag>REACT_DOM</Tag>
              <Tag>VITE_JS</Tag>
              <Tag>NODE.ENV</Tag>
              <Tag active={true}>BRUTALISM_API</Tag>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
