import React from 'react';
import './Qualifications.css';

const CORE_PROTOCOLS = ['C/C++', 'HTML', 'MySQL', 'Rust', 'CSS', 'JS', 'GIT'];

export const Qualifications = () => {
  return (
    <>
      {/* Divider */}
      <div className="w-full border-t border-light-outline-strong dark:border-dark-outline my-xl relative" />

      <section className="w-full flex flex-col gap-lg relative z-10 bg-transparent py-lg px-md" id="quals">
        <div className="inline-flex flex-col items-start self-start max-w-full mb-md">
          <h2 className="font-['Space_Grotesk',sans-serif] text-[30px] sm:text-[36px] md:text-[42px] font-bold uppercase tracking-[0.09em] leading-[1.2] text-[#0f172a] dark:text-[#f1f5f9] text-left dark:[text-shadow:0_2px_18px_rgba(6,9,17,0.85),0_1px_3px_rgba(6,9,17,0.95)]">
            MY{' '}
            <span className="inline-block whitespace-nowrap dark:text-white [text-shadow:-1.5px_0_0_rgba(56,189,248,0.85),1.5px_0_0_rgba(251,146,60,0.85),0_0_22px_rgba(91,140,255,0.35)] dark:[text-shadow:-1.5px_0_0_rgba(56,189,248,0.85),1.5px_0_0_rgba(251,146,60,0.85),0_0_22px_rgba(91,140,255,0.35),0_2px_18px_rgba(6,9,17,0.85),0_1px_3px_rgba(6,9,17,0.95)]">
              QUALIFICATIONS
            </span>
          </h2>
          <div
            aria-hidden="true"
            className="mt-2 w-full flex items-center pointer-events-none dark:[filter:drop-shadow(0_0_12px_rgba(59,130,246,0.45))_drop-shadow(0_1px_3px_rgba(6,9,17,0.95))_drop-shadow(0_2px_12px_rgba(6,9,17,0.85))]"
          >
            <span className="w-1 h-1 shrink-0 bg-[#0055FF] dark:bg-[#3B82F6]" />
            <span className="h-[2px] flex-1 bg-[linear-gradient(to_right,#0055FF_0%,transparent_100%)] dark:bg-[linear-gradient(to_right,#3B82F6_0%,rgba(56,189,248,0.5)_55%,transparent_100%)]" />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-margin">
          {/* Roles */}
          <div data-no-heatwave className="quals-glass-card">
            <div className="quals-glass-card__content">
              <div className="quals-card-header">
                <span className="material-symbols-outlined quals-card-icon">school</span>
                <h3 className="font-label-bold text-label-bold uppercase quals-card-title">Education</h3>
              </div>

              <div className="quals-edu-list">
                <div className="quals-edu-entry">
                  <div className="quals-edu-dot" aria-hidden="true" />
                  <div className="flex flex-col">
                    <span className="font-label-bold text-label-bold quals-edu-title">Lead Architect @ TechCorp</span>
                    <span className="font-code-sm text-code-sm quals-edu-date">2021 - PRESENT</span>
                    <p className="font-body-md text-body-md quals-edu-desc">Orchestrated the migration of monolithic legacy systems into highly decoupled brutalist microservices.</p>
                  </div>
                </div>

                <div className="quals-edu-entry">
                  <div className="quals-edu-dot" aria-hidden="true" />
                  <div className="flex flex-col">
                    <span className="font-label-bold text-label-bold quals-edu-title">Frontend Mercenary @ Startup.io</span>
                    <span className="font-code-sm text-code-sm quals-edu-date">2018 - 2021</span>
                    <p className="font-body-md text-body-md quals-edu-desc">Built responsive, high-performance UIs while strictly adhering to 4px baseline grids.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Skills */}
          <div data-no-heatwave className="quals-glass-card">
            <div className="quals-glass-card__content">
              <div className="quals-card-header">
                <span className="material-symbols-outlined quals-card-icon">code_blocks</span>
                <h3 className="font-label-bold text-label-bold uppercase quals-card-title">Core Protocols</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {CORE_PROTOCOLS.map((protocol) => (
                  <span key={protocol} className="quals-protocol-tag font-code-sm text-code-sm">
                    {protocol}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
