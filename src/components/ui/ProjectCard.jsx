import React, { useCallback, useState } from 'react';
import { MediaLightbox } from './MediaLightbox';

export const ProjectCard = ({
  title,
  headerLabel,
  description,
  year,
  image,
  preview: Preview,
  stack,
  markerColor = 'bg-electric-blue'
}) => {
  const [isImageOpen, setIsImageOpen] = useState(false);
  const handleCloseImage = useCallback(() => setIsImageOpen(false), []);

  return (
    <article className="flex flex-col flex-1 justify-between gap-4 md:gap-6 w-full">
      <div className="pb-3 md:pb-4 border-b border-light-outline dark:border-dark-outline flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <span className={`w-2.5 h-2.5 shrink-0 ${markerColor} border border-light-outline-strong/25 dark:border-dark-outline-glow/40`} aria-hidden="true" />
          <span className="font-code-sm text-[11px] text-light-secondary dark:text-dark-secondary shrink-0 dark:[text-shadow:0_1px_12px_color-mix(in_srgb,var(--color-surface)_92%,transparent)]">[ {year} ]</span>
          <span className="font-label-bold text-[12px] uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface truncate dark:[text-shadow:0_1px_12px_color-mix(in_srgb,var(--color-surface)_92%,transparent)]">
            {headerLabel || title}
          </span>
        </div>
      </div>

      <div className="flex flex-col md:flex-row flex-1 gap-4 md:gap-8">
        <div className={`${Preview ? 'min-h-[11rem] md:min-h-[15.5rem]' : 'h-40 sm:h-48 md:h-auto md:min-h-[15.5rem]'} md:w-5/12 border border-light-outline dark:border-dark-outline overflow-hidden relative bg-light-surface-container dark:bg-dark-surface-container-high ${!image && !Preview ? 'flex justify-center items-center' : ''}`}>
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-electric-blue dark:border-dark-outline-glow z-20 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-electric-blue dark:border-dark-outline-glow z-20 pointer-events-none" />

          {Preview ? (
            <Preview />
          ) : image ? (
            <>
              <button
                type="button"
                onClick={() => setIsImageOpen(true)}
                aria-haspopup="dialog"
                aria-label={`View ${title} image fullscreen`}
                className="block w-full h-full p-0 border-0 bg-transparent cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue"
              >
                <img
                  className="w-full h-full object-cover dither-img group-hover:scale-105 transition-transform duration-500"
                  src={image}
                  alt={title}
                  width={640}
                  height={400}
                  decoding="async"
                />
              </button>
              <MediaLightbox
                isOpen={isImageOpen}
                onClose={handleCloseImage}
                ariaLabel={`Fullscreen preview of ${title}`}
              >
                <img
                  src={image}
                  alt={title}
                  decoding="async"
                  className="block max-w-[92vw] max-h-[88svh] w-auto h-auto object-contain"
                />
              </MediaLightbox>
            </>
          ) : (
            <span className="material-symbols-outlined text-[64px] text-light-secondary/50 dark:text-dark-secondary/50">shopping_cart</span>
          )}
        </div>

        <div className="flex flex-col justify-between gap-4 md:gap-6 md:w-7/12 py-1">
          <div>
            <h3 className="font-label-bold text-xl md:text-2xl uppercase tracking-[0.04em] mb-3 md:mb-4 text-electric-blue dark:text-electric-blue-glow dark:[text-shadow:0_2px_16px_color-mix(in_srgb,var(--color-surface)_92%,transparent),0_1px_3px_color-mix(in_srgb,var(--color-surface)_96%,transparent)]">
              {title}
            </h3>
            <p className="font-body-lg text-[15px] md:text-[17.5px] leading-[1.6] md:leading-[1.65] text-light-secondary dark:text-dark-secondary dark:[text-shadow:0_1px_14px_color-mix(in_srgb,var(--color-surface)_92%,transparent),0_1px_3px_color-mix(in_srgb,var(--color-surface)_96%,transparent)]">
              {description}
            </p>
          </div>
          <div className="pt-3 md:pt-4 border-t border-light-outline dark:border-dark-outline flex flex-wrap gap-2">
            {stack.map((tech, idx) => (
              <span key={idx} className="bg-electric-blue-soft border border-electric-blue/25 text-on-electric-blue-soft dark:bg-electric-blue/15 dark:border-electric-blue-glow/30 dark:text-dark-on-surface px-2.5 py-1 font-code-sm text-[11px] uppercase tracking-[0.06em]">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};
