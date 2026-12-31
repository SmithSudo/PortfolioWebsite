import React from 'react';
import './Qualifications.css';

const CORE_PROTOCOLS = ['C/C++', 'HTML', 'MySQL', 'Rust', 'CSS', 'JS', 'GIT'];

export const Qualifications = () => {
  return (
    <>
      {/* Divider */}
      <div className="w-full border-t border-light-outline-strong dark:border-dark-outline my-6 md:my-xl relative" />

      <section className="w-full flex flex-col gap-5 md:gap-lg relative z-10 bg-transparent py-4 md:py-lg px-0 md:px-md" id="quals">
        <div className="inline-flex flex-col items-start self-start max-w-full mb-2 md:mb-md">
          <h2 className="font-['Space_Grotesk',sans-serif] text-[clamp(22px,6.2vw,30px)] sm:text-[36px] md:text-[42px] font-bold uppercase tracking-[0.07em] sm:tracking-[0.09em] leading-[1.2] text-light-on-surface dark:text-dark-on-surface text-left dark:[text-shadow:0_2px_18px_color-mix(in_srgb,var(--color-surface)_85%,transparent),0_1px_3px_color-mix(in_srgb,var(--color-surface)_95%,transparent)]">
            MY{' '}
            <span className="inline-block whitespace-nowrap text-electric-blue dark:text-dark-on-surface [text-shadow:0_0_20px_color-mix(in_srgb,var(--color-accent)_22%,transparent)] dark:[text-shadow:0_0_24px_color-mix(in_srgb,var(--color-accent-glow)_48%,transparent),0_2px_18px_color-mix(in_srgb,var(--color-surface)_85%,transparent),0_1px_3px_color-mix(in_srgb,var(--color-surface)_95%,transparent)]">
              QUALIFICATIONS
            </span>
          </h2>
          <div
            aria-hidden="true"
            className="mt-2 w-full flex items-center pointer-events-none dark:[filter:drop-shadow(0_0_12px_color-mix(in_srgb,var(--color-accent-glow)_45%,transparent))_drop-shadow(0_1px_3px_color-mix(in_srgb,var(--color-surface)_95%,transparent))_drop-shadow(0_2px_12px_color-mix(in_srgb,var(--color-surface)_85%,transparent))]"
          >
            <span className="w-1 h-1 shrink-0 bg-electric-blue dark:bg-electric-blue-glow" />
            <span className="h-[2px] flex-1 bg-gradient-to-r from-electric-blue to-transparent dark:from-electric-blue-glow dark:via-electric-blue-glow/50 dark:to-transparent" />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-md md:gap-margin">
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
                    <span className="font-label-bold text-label-bold quals-edu-title">BS in Physics @ IIT KANPUR</span>
                    <span className="font-code-sm text-code-sm quals-edu-date">2026 - PRESENT</span>
                    <p className="font-body-md text-body-md quals-edu-desc">Pursuing an undergraduate degree in Physics with a focus on Computational Modelling, higher Mathematics and Machine Learning</p>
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
