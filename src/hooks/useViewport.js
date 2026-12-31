import { useEffect, useState } from 'react';

const MOBILE_QUERY = '(max-width: 767px)';
const COMPACT_QUERY = '(max-width: 1023px)';
const COARSE_QUERY = '(pointer: coarse)';

const readMatch = (query, fallback = false) => {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return fallback;
  }
  return window.matchMedia(query).matches;
};

const getSnapshot = () => ({
  isMobile: readMatch(MOBILE_QUERY, false),
  isCompact: readMatch(COMPACT_QUERY, false),
  isTouch: readMatch(COARSE_QUERY, false),
});

export function useViewport() {
  const [viewport, setViewport] = useState(getSnapshot);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }

    const mobileMql = window.matchMedia(MOBILE_QUERY);
    const compactMql = window.matchMedia(COMPACT_QUERY);
    const coarseMql = window.matchMedia(COARSE_QUERY);

    const update = () => {
      setViewport((prev) => {
        const next = {
          isMobile: mobileMql.matches,
          isCompact: compactMql.matches,
          isTouch: coarseMql.matches,
        };
        if (
          prev.isMobile === next.isMobile &&
          prev.isCompact === next.isCompact &&
          prev.isTouch === next.isTouch
        ) {
          return prev;
        }
        return next;
      });
    };

    update();
    mobileMql.addEventListener('change', update);
    compactMql.addEventListener('change', update);
    coarseMql.addEventListener('change', update);

    return () => {
      mobileMql.removeEventListener('change', update);
      compactMql.removeEventListener('change', update);
      coarseMql.removeEventListener('change', update);
    };
  }, []);

  return viewport;
}
