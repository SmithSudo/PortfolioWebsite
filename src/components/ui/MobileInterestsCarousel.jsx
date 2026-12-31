import React, { useCallback, useEffect, useRef, useState } from 'react';
import './MobileInterestsCarousel.css';

export const MobileInterestsCarousel = ({ items = [] }) => {
  const scrollerRef = useRef(null);
  const slideRefs = useRef([]);
  const rafRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const count = items.length;
  const activeItem = items[activeIndex] ?? items[0];

  const syncActiveFromScroll = useCallback(() => {
    rafRef.current = null;
    const scroller = scrollerRef.current;
    if (!scroller || count === 0) return;

    const center = scroller.scrollLeft + scroller.clientWidth / 2;
    let closest = 0;
    let minDistance = Infinity;

    for (let i = 0; i < count; i++) {
      const slide = slideRefs.current[i];
      if (!slide) continue;
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const distance = Math.abs(slideCenter - center);
      if (distance < minDistance) {
        minDistance = distance;
        closest = i;
      }
    }

    setActiveIndex((prev) => (prev === closest ? prev : closest));
  }, [count]);

  const handleScroll = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(syncActiveFromScroll);
  }, [syncActiveFromScroll]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const scrollToIndex = useCallback(
    (index) => {
      const clamped = Math.max(0, Math.min(count - 1, index));
      const slide = slideRefs.current[clamped];
      const scroller = scrollerRef.current;
      if (!slide || !scroller) return;

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const targetLeft = slide.offsetLeft - (scroller.clientWidth - slide.offsetWidth) / 2;
      scroller.scrollTo({
        left: targetLeft,
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
      setActiveIndex(clamped);
    },
    [count]
  );

  if (count === 0) return null;

  return (
    <div
      className="mobile-interests w-full flex flex-col gap-4"
      role="region"
      aria-roledescription="carousel"
      aria-label="Interests carousel"
    >
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="mobile-interests__track"
      >
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.title || idx}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => scrollToIndex(idx)}
              aria-current={isActive ? 'true' : undefined}
              aria-label={`Interest ${idx + 1} of ${count}: ${item.title}`}
              className={`mobile-interests__slide${isActive ? ' is-active' : ''}`}
            >
              <img
                src={item.src}
                alt={item.alt || item.title}
                width={600}
                height={600}
                loading={idx <= 1 ? 'eager' : 'lazy'}
                decoding="async"
                className="w-full h-full object-contain block pointer-events-none select-none"
              />
            </button>
          );
        })}
      </div>

      <div className="px-4 sm:px-6 flex flex-col items-center gap-3 text-center">
        {activeItem ? (
          <div className="flex flex-col items-center gap-1 min-h-[4.25rem]" aria-live="polite">
            <p className="font-label-bold text-sm uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface">
              {activeItem.title}
            </p>
            {activeItem.subtitle ? (
              <p className="font-body-md text-[14px] leading-snug text-light-secondary dark:text-dark-secondary max-w-[34ch]">
                {activeItem.subtitle}
              </p>
            ) : null}
          </div>
        ) : null}

        <div className="inline-flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous interest"
            className="w-11 h-11 inline-flex items-center justify-center bg-light-surface/85 dark:bg-dark-surface-container/85 border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:border-electric-blue hover:text-electric-blue dark:hover:border-electric-blue-glow dark:hover:text-electric-blue-glow disabled:opacity-35 disabled:pointer-events-none transition-colors font-code-sm text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue"
          >
            &lt;
          </button>

          <span className="font-code-sm text-[12px] uppercase tracking-widest tabular-nums text-light-secondary dark:text-dark-secondary px-2">
            [{' '}
            <span className="text-electric-blue dark:text-electric-blue-glow font-bold">
              {String(activeIndex + 1).padStart(2, '0')}
            </span>{' '}
            / {String(count).padStart(2, '0')} ]
          </span>

          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex + 1)}
            disabled={activeIndex >= count - 1}
            aria-label="Next interest"
            className="w-11 h-11 inline-flex items-center justify-center bg-light-surface/85 dark:bg-dark-surface-container/85 border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:border-electric-blue hover:text-electric-blue dark:hover:border-electric-blue-glow dark:hover:text-electric-blue-glow disabled:opacity-35 disabled:pointer-events-none transition-colors font-code-sm text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue"
          >
            &gt;
          </button>
        </div>
      </div>
    </div>
  );
};

export default MobileInterestsCarousel;
