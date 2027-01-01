import React, { useCallback, useState } from 'react';
import { MediaLightbox } from './MediaLightbox';

const MediaViewToggle = ({
  value,
  onChange,
  previewLabel,
  imageLabel,
  modal = false,
}) => (
  <div
    role="group"
    aria-label="Preview view"
    className={`inline-flex items-center font-code-sm text-[11px] uppercase tracking-[0.08em] select-none shrink-0 border ${
      modal
        ? 'bg-dark-surface/85 border-dark-outline px-2.5 py-1.5'
        : 'bg-light-surface-container/80 dark:bg-dark-surface/80 border-light-outline dark:border-dark-outline px-2 py-1'
    }`}
  >
    <span
      className={`${modal ? 'text-dark-secondary' : 'text-light-secondary dark:text-dark-secondary'} mr-1.5`}
      aria-hidden="true"
    >
      [
    </span>
    <button
      type="button"
      aria-pressed={value === 'preview'}
      onClick={() => onChange('preview')}
      className={`px-1 leading-none transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 ${
        modal ? 'py-1 focus-visible:outline-electric-blue-glow' : 'py-0.5 focus-visible:outline-electric-blue'
      } ${
        value === 'preview'
          ? modal
            ? 'text-electric-blue-glow font-bold'
            : 'text-electric-blue dark:text-electric-blue-glow font-bold'
          : modal
            ? 'text-dark-secondary hover:text-dark-on-surface'
            : 'text-light-secondary dark:text-dark-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface'
      }`}
    >
      {previewLabel}
    </button>
    <span
      className={`${modal ? 'text-dark-secondary/60' : 'text-light-secondary/60 dark:text-dark-secondary/60'} mx-1`}
      aria-hidden="true"
    >
      |
    </span>
    <button
      type="button"
      aria-pressed={value === 'image'}
      onClick={() => onChange('image')}
      className={`px-1 leading-none transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 ${
        modal ? 'py-1 focus-visible:outline-electric-blue-glow' : 'py-0.5 focus-visible:outline-electric-blue'
      } ${
        value === 'image'
          ? modal
            ? 'text-electric-blue-glow font-bold'
            : 'text-electric-blue dark:text-electric-blue-glow font-bold'
          : modal
            ? 'text-dark-secondary hover:text-dark-on-surface'
            : 'text-light-secondary dark:text-dark-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface'
      }`}
    >
      {imageLabel}
    </button>
    <span
      className={`${modal ? 'text-dark-secondary' : 'text-light-secondary dark:text-dark-secondary'} ml-1.5`}
      aria-hidden="true"
    >
      ]
    </span>
  </div>
);

export const ProjectCard = ({
  title,
  headerLabel,
  description,
  year,
  image,
  imageAlt,
  imageLabel = 'UI',
  imageWidth = 640,
  imageHeight = 400,
  disableDither = false,
  preview: Preview,
  previewModal: PreviewModal,
  previewLabel = 'ARCH',
  previewAriaLabel,
  stack,
  markerColor = 'bg-electric-blue'
}) => {
  const hasDualMedia = Boolean(Preview && image);
  const [mediaView, setMediaView] = useState('preview');
  const [isMediaOpen, setIsMediaOpen] = useState(false);
  const handleOpenMedia = useCallback(() => setIsMediaOpen(true), []);
  const handleCloseMedia = useCallback(() => setIsMediaOpen(false), []);
  const resolvedImageAlt = imageAlt || title;
  const showingPreview = Boolean(Preview && (!hasDualMedia || mediaView === 'preview'));
  const showingImage = Boolean(image && (!Preview || (hasDualMedia && mediaView === 'image')));
  const containerClass = hasDualMedia
    ? showingPreview
      ? 'min-h-[11rem] md:min-h-[15.5rem]'
      : 'aspect-[7/4] md:min-h-[15.5rem]'
    : Preview
      ? 'min-h-[11rem] md:min-h-[15.5rem]'
      : 'h-40 sm:h-48 md:h-auto md:min-h-[15.5rem]';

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

        {hasDualMedia && (
          <MediaViewToggle
            value={mediaView}
            onChange={setMediaView}
            previewLabel={previewLabel}
            imageLabel={imageLabel}
          />
        )}
      </div>

      <div className="flex flex-col md:flex-row flex-1 gap-4 md:gap-8">
        <div className={`${containerClass} md:w-5/12 border border-light-outline dark:border-dark-outline overflow-hidden relative bg-light-surface-container dark:bg-dark-surface-container-high ${!image && !Preview ? 'flex justify-center items-center' : ''}`}>
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-electric-blue dark:border-dark-outline-glow z-20 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-electric-blue dark:border-dark-outline-glow z-20 pointer-events-none" />

          {showingPreview ? (
            hasDualMedia ? (
              <Preview onExpand={handleOpenMedia} />
            ) : (
              <Preview />
            )
          ) : showingImage ? (
            <button
              type="button"
              onClick={handleOpenMedia}
              aria-haspopup="dialog"
              aria-label={`View ${title} image fullscreen`}
              className={`${hasDualMedia ? 'absolute inset-0 block' : 'block'} w-full h-full p-0 border-0 bg-transparent cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue`}
            >
              <img
                className={`w-full h-full object-cover object-top ${disableDither ? '' : 'dither-img '}group-hover:scale-105 transition-transform duration-500`}
                src={image}
                alt={resolvedImageAlt}
                width={imageWidth}
                height={imageHeight}
                loading="lazy"
                decoding="async"
              />
            </button>
          ) : (
            <span className="material-symbols-outlined text-[64px] text-light-secondary/50 dark:text-dark-secondary/50">shopping_cart</span>
          )}
        </div>

        {(showingImage || hasDualMedia) && (
          <MediaLightbox
            isOpen={isMediaOpen}
            onClose={handleCloseMedia}
            ariaLabel={
              hasDualMedia && mediaView === 'preview'
                ? previewAriaLabel || `Fullscreen schematic of ${title}`
                : `Fullscreen preview of ${title}`
            }
          >
            {hasDualMedia ? (
              <div className="flex flex-col items-center gap-3 max-w-[92vw] max-h-[88svh]">
                {mediaView === 'preview' ? (
                  PreviewModal ? (
                    <PreviewModal
                      className="block h-auto"
                      style={{
                        width: 'min(92vw, calc((88svh - 3.5rem) * 1.75))',
                        maxWidth: '92vw',
                        maxHeight: 'calc(88svh - 3.5rem)',
                      }}
                    />
                  ) : (
                    <Preview />
                  )
                ) : (
                  <img
                    src={image}
                    alt={resolvedImageAlt}
                    width={imageWidth}
                    height={imageHeight}
                    decoding="async"
                    className="block max-w-[92vw] max-h-[calc(88svh-3.5rem)] w-auto h-auto object-contain"
                  />
                )}
                <MediaViewToggle
                  value={mediaView}
                  onChange={setMediaView}
                  previewLabel={previewLabel}
                  imageLabel={imageLabel}
                  modal
                />
              </div>
            ) : (
              <img
                src={image}
                alt={resolvedImageAlt}
                width={imageWidth}
                height={imageHeight}
                decoding="async"
                className="block max-w-[92vw] max-h-[88svh] w-auto h-auto object-contain"
              />
            )}
          </MediaLightbox>
        )}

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
