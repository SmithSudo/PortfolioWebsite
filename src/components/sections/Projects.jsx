import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ProjectCard } from '../ui/ProjectCard';
import { WirelessLightDiagram } from '../ui/WirelessLightDiagram';
import { TrackArchitectureDiagram, TrackArchitectureSvg } from '../ui/TrackArchitectureDiagram';
import { useViewport } from '../../hooks/useViewport';

const PROJECTS_DATA = [
  {
    year: '2023',
    headerLabel: 'WIRELESS_LIGHT_CONTROL',
    title: 'WIRELESS LIGHTING CONTROLLER',
    description: 'Smartphone-operated lighting control prototype engineered with Arduino and a Bluetooth module. 2nd Place — Inter-School Science Exhibition.',
    preview: WirelessLightDiagram,
    stack: ['ARDUINO', 'C++', 'BLUETOOTH'],
    markerColor: 'bg-electric-blue'
  },
  {
    year: '2026',
    headerLabel: 'TRACK // MACOS',
    title: 'TRACK STUDY & TASK MANAGER',
    description: 'Offline macOS desktop app for tracking coursework, projects, and deadlines, built with Rust, Tauri, and SQLite.',
    version: 'BETA',
    preview: TrackArchitectureDiagram,
    previewModal: TrackArchitectureSvg,
    previewLabel: 'ARCH',
    previewAriaLabel: 'FIG.02 // SYSTEM_OVERVIEW',
    image: '/images/track-preview.png',
    imageLabel: 'UI',
    imageAlt: 'Track macOS study and task manager dashboard',
    imageWidth: 2940,
    imageHeight: 1912,
    disableDither: true,
    stack: ['RUST', 'TAURI V2', 'SQLITE'],
    markerColor: 'bg-electric-blue'
  }
];

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const smoothstep = (edge0, edge1, x) => {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
};

const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const measureFooterReserve = (section) => {
  if (typeof window === 'undefined') return 186;
  const footerEl = document.querySelector('footer.site-footer');
  if (!footerEl) return 0;
  const mainEl = section?.closest('main');
  const mainPadBottom = mainEl ? parseFloat(window.getComputedStyle(mainEl).paddingBottom) || 0 : 0;
  const footerMarginTop = parseFloat(window.getComputedStyle(footerEl).marginTop) || 0;
  const footerHeight = footerEl.getBoundingClientRect().height;
  return mainPadBottom + footerMarginTop + footerHeight;
};

const computeStepPx = () => {
  if (typeof window === 'undefined') return 640;
  return Math.max(420, Math.round(window.innerHeight * 0.72));
};

export const Projects = () => {
  const { isCompact } = useViewport();
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const itemRefs = useRef([]);
  const navCtrlRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [metrics, setMetrics] = useState(() => ({
    footerOffset: 186,
    stepPx: computeStepPx(),
  }));

  useLayoutEffect(() => {
    if (isCompact) return undefined;
    const section = sectionRef.current;
    if (!section) return undefined;

    const footerEl = document.querySelector('footer.site-footer');

    const updateMetrics = () => {
      const footerOffset = measureFooterReserve(section);
      const stepPx = computeStepPx();
      setMetrics((prev) =>
        Math.abs(prev.footerOffset - footerOffset) >= 0.25 || Math.abs(prev.stepPx - stepPx) >= 1
          ? { footerOffset, stepPx }
          : prev
      );
      navCtrlRef.current?.refreshLimit?.();
    };

    updateMetrics();
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateMetrics) : null;
    if (footerEl) observer?.observe(footerEl);
    window.addEventListener('resize', updateMetrics, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', updateMetrics);
    };
  }, [isCompact]);

  useLayoutEffect(() => {
    if (isCompact) return undefined;
    const count = PROJECTS_DATA.length;
    const stepPx = metrics.stepPx;
    const maxScroll = (count - 1) * stepPx;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const cache = itemRefs.current.map(() => ({ opacity: '', transform: '', visibility: '', pe: '' }));

    let rafId = 0;
    let glideId = 0;
    let settleTimer = 0;
    let animMode = null; // 'wheel' | 'snap' | null
    let pressed = false;
    let current = window.scrollY;
    let startPos = window.scrollY;
    let goal = window.scrollY;
    let written = window.scrollY;
    let animStart = 0;
    let animDuration = 0;
    let last = 0;
    let lastScrollY = window.scrollY;
    let scrollDir = 1;
    let lastActive = -1;
    let cachedLimit = maxScroll;

    const refreshScrollLimit = () => {
      if (maxScroll <= 0) {
        cachedLimit = 0;
        return 0;
      }
      const domMax = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      cachedLimit = domMax > 0 ? Math.min(maxScroll, domMax) : maxScroll;
      return cachedLimit;
    };

    const getStopStep = (limit) => (count > 1 && limit > 0 ? limit / (count - 1) : stepPx);

    refreshScrollLimit();

    const applyVisuals = (scrollY) => {
      const stopStep = getStopStep(cachedLimit);
      const progress = cachedLimit > 0 && stopStep > 0 ? clamp(scrollY / stopStep, 0, count - 1) : 0;
      const reduced = motion.matches;
      const nextActive = Math.round(progress);

      for (let i = 0; i < count; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;

        const d = i - progress;
        const ad = Math.abs(d);
        const visibleOpacity = reduced
          ? i === nextActive
            ? 1
            : 0
          : 1 - smoothstep(0.08, 0.88, ad);
        const isShown = visibleOpacity > 0.004;
        const opacityStr = isShown ? (visibleOpacity >= 0.996 ? '1' : visibleOpacity.toFixed(3)) : '0';
        const visibilityStr = isShown ? 'visible' : 'hidden';
        const peStr = i === nextActive ? 'auto' : 'none';

        let transformStr = 'none';
        if (!reduced && isShown && ad > 0.002) {
          const shiftY = d * 72;
          const scale = 1 - Math.min(ad, 1) * 0.06;
          transformStr = `translate3d(0, ${shiftY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
        }

        const prev = cache[i];
        if (prev.opacity !== opacityStr) {
          prev.opacity = opacityStr;
          el.style.opacity = opacityStr;
        }
        if (prev.transform !== transformStr) {
          prev.transform = transformStr;
          el.style.transform = transformStr;
        }
        if (prev.visibility !== visibilityStr) {
          prev.visibility = visibilityStr;
          el.style.visibility = visibilityStr;
        }
        if (prev.pe !== peStr) {
          prev.pe = peStr;
          el.style.pointerEvents = peStr;
        }
      }

      if (nextActive !== lastActive) {
        lastActive = nextActive;
        setActiveIndex(nextActive);
      }
    };

    const renderFrame = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      if (Math.abs(scrollY - lastScrollY) > 0.5) {
        scrollDir = scrollY > lastScrollY ? 1 : -1;
        lastScrollY = scrollY;
      }
      applyVisuals(scrollY);
    };

    const scheduleRender = () => {
      if (!rafId) rafId = window.requestAnimationFrame(renderFrame);
    };

    const writeScroll = (value) => {
      written = value;
      window.scrollTo({ top: value, behavior: 'instant' });
    };

    const stopMotion = () => {
      if (glideId) {
        window.cancelAnimationFrame(glideId);
        glideId = 0;
      }
      animMode = null;
    };

    const stepMotion = (now) => {
      if (Math.abs(window.scrollY - written) > 6) {
        stopMotion();
        scheduleSettle();
        return;
      }

      if (animMode === 'snap') {
        const elapsed = Math.max(0, now - animStart);
        const t = animDuration > 0 ? clamp(elapsed / animDuration, 0, 1) : 1;
        current = startPos + (goal - startPos) * easeInOutCubic(t);
        if (t >= 1 || Math.abs(goal - current) < 0.25) current = goal;
      } else {
        const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
        last = now;
        current += (goal - current) * (1 - Math.pow(0.76, dt * 60));
        if (Math.abs(goal - current) < 0.5) current = goal;
      }

      writeScroll(current);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastScrollY = window.scrollY;
      applyVisuals(current);

      if (current === goal) {
        const finishedMode = animMode;
        stopMotion();
        if (finishedMode === 'wheel') scheduleSettle();
        return;
      }
      glideId = window.requestAnimationFrame(stepMotion);
    };

    const wheelGlideTo = (value) => {
      const limit = refreshScrollLimit();
      goal = clamp(value, 0, limit);
      const nowPos = window.scrollY;
      if (Math.abs(goal - nowPos) > 0.5) {
        scrollDir = goal > nowPos ? 1 : -1;
      }
      if (motion.matches) {
        writeScroll(goal);
        lastScrollY = window.scrollY;
        applyVisuals(goal);
        return;
      }
      if (animMode === 'wheel') return;
      stopMotion();
      animMode = 'wheel';
      current = nowPos;
      written = current;
      last = performance.now();
      glideId = window.requestAnimationFrame(stepMotion);
    };

    const snapTo = (value) => {
      const limit = refreshScrollLimit();
      goal = clamp(value, 0, limit);
      const nowPos = window.scrollY;
      if (Math.abs(goal - nowPos) > 0.5) {
        scrollDir = goal > nowPos ? 1 : -1;
      }
      if (motion.matches || Math.abs(goal - nowPos) <= 0.5) {
        stopMotion();
        writeScroll(goal);
        lastScrollY = window.scrollY;
        applyVisuals(goal);
        return;
      }
      stopMotion();
      animMode = 'snap';
      startPos = nowPos;
      current = nowPos;
      written = current;
      animStart = performance.now();
      const distSteps = Math.abs(goal - startPos) / Math.max(1, getStopStep(limit));
      animDuration = clamp(240 + distSteps * 260, 260, 680);
      glideId = window.requestAnimationFrame(stepMotion);
    };

    const settle = () => {
      settleTimer = 0;
      if (animMode || pressed || maxScroll <= 0) return;
      const limit = refreshScrollLimit();
      if (limit <= 0) return;
      const nowPos = clamp(window.scrollY, 0, limit);
      const stopStep = getStopStep(limit);
      const raw = nowPos / stopStep;
      const lo = Math.floor(raw);
      const frac = raw - lo;
      let targetIdx;
      if (nowPos >= limit - 1 || frac >= 0.998) {
        targetIdx = lo + 1;
      } else if (nowPos <= 1 || frac <= 0.002) {
        targetIdx = lo;
      } else {
        targetIdx = scrollDir > 0 ? (frac >= 0.25 ? lo + 1 : lo) : frac <= 0.75 ? lo : lo + 1;
      }
      targetIdx = clamp(targetIdx, 0, count - 1);
      const targetPos = targetIdx === count - 1 ? limit : clamp(targetIdx * stopStep, 0, limit);
      if (Math.abs(targetPos - nowPos) > 1.5) snapTo(targetPos);
    };

    const scheduleSettle = () => {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(settle, 110);
    };

    const goToIndex = (index) => {
      const limit = refreshScrollLimit();
      const targetIdx = clamp(index, 0, count - 1);
      const targetPos = targetIdx === count - 1 ? limit : clamp(targetIdx * getStopStep(limit), 0, limit);
      window.clearTimeout(settleTimer);
      snapTo(targetPos);
    };

    const onScroll = () => {
      if (animMode && Math.abs(window.scrollY - written) <= 1.5) return;
      scheduleRender();
      if (!animMode) scheduleSettle();
    };

    const onWheel = (event) => {
      if (motion.matches || event.defaultPrevented || event.ctrlKey) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1);
      if (!delta) return;
      const limit = refreshScrollLimit();
      if (limit <= 0) return;
      const nowPos = window.scrollY;
      const snapInProgress = animMode === 'snap';
      const sameDirAsSnap = snapInProgress && Math.sign(delta) === Math.sign(goal - nowPos);
      if (sameDirAsSnap && ((delta > 0 && goal >= limit - 0.5) || (delta < 0 && goal <= 0.5))) {
        event.preventDefault();
        return;
      }
      const base = animMode === 'wheel' || sameDirAsSnap ? goal : nowPos;
      if (delta < 0 && base <= 0) {
        if (nowPos > 0.5) event.preventDefault();
        return;
      }
      if (delta > 0 && base >= limit - 0.5) {
        if (nowPos < limit - 0.5) event.preventDefault();
        return;
      }
      event.preventDefault();
      scrollDir = delta > 0 ? 1 : -1;
      window.clearTimeout(settleTimer);
      wheelGlideTo(base + delta);
    };

    const onPress = () => {
      pressed = true;
      stopMotion();
      window.clearTimeout(settleTimer);
    };

    const onRelease = () => {
      if (!pressed) return;
      pressed = false;
      scheduleSettle();
    };

    navCtrlRef.current = { goToIndex, refreshLimit: refreshScrollLimit };
    applyVisuals(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('pointerdown', onPress, { passive: true });
    window.addEventListener('pointerup', onRelease, { passive: true });
    window.addEventListener('pointercancel', onRelease, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.cancelAnimationFrame(glideId);
      window.clearTimeout(settleTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('pointerdown', onPress);
      window.removeEventListener('pointerup', onRelease);
      window.removeEventListener('pointercancel', onRelease);
      navCtrlRef.current = null;
    };
  }, [isCompact, metrics.stepPx]);

  const jumpToProject = useCallback((index) => {
    const clamped = clamp(index, 0, PROJECTS_DATA.length - 1);
    navCtrlRef.current?.goToIndex(clamped);
  }, []);

  useEffect(() => {
    if (isCompact) return undefined;
    const handleKeyDown = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.key === 'ArrowDown' || event.key === 'j') {
        event.preventDefault();
        jumpToProject(activeIndex + 1);
      } else if (event.key === 'ArrowUp' || event.key === 'k') {
        event.preventDefault();
        jumpToProject(activeIndex - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, isCompact, jumpToProject]);

  const trackExtraHeight = (PROJECTS_DATA.length - 1) * metrics.stepPx;

  if (isCompact) {
    return (
      <section
        ref={sectionRef}
        id="projects"
        className="w-full relative z-10 bg-transparent px-0 md:px-md pt-6 pb-4 flex flex-col gap-8"
      >
        <header className="w-full flex flex-wrap justify-between items-end gap-3">
          <div className="inline-flex flex-col items-start max-w-full">
            <h2 className="font-['Space_Grotesk',sans-serif] text-[clamp(22px,6.2vw,30px)] sm:text-[36px] font-bold uppercase tracking-[0.07em] sm:tracking-[0.09em] leading-[1.2] text-light-on-surface dark:text-dark-on-surface text-left dark:[text-shadow:0_2px_18px_color-mix(in_srgb,var(--color-surface)_85%,transparent),0_1px_3px_color-mix(in_srgb,var(--color-surface)_95%,transparent)]">
              MY{' '}
              <span className="inline-block whitespace-nowrap text-electric-blue dark:text-dark-on-surface [text-shadow:0_0_20px_color-mix(in_srgb,var(--color-accent)_22%,transparent)] dark:[text-shadow:0_0_24px_color-mix(in_srgb,var(--color-accent-glow)_48%,transparent),0_2px_18px_color-mix(in_srgb,var(--color-surface)_85%,transparent),0_1px_3px_color-mix(in_srgb,var(--color-surface)_95%,transparent)]">
                PROJECTS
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

          <span className="font-code-sm text-[11px] uppercase tracking-widest tabular-nums text-light-secondary dark:text-dark-secondary pb-1">
            [ {String(PROJECTS_DATA.length).padStart(2, '0')} ITEMS ]
          </span>
        </header>

        <div className="w-full flex flex-col gap-10">
          {PROJECTS_DATA.map((project, idx) => (
            <div
              key={project.title}
              data-no-ghostfibers
              className={`group w-full ${idx < PROJECTS_DATA.length - 1 ? 'pb-10 border-b border-light-outline/80 dark:border-dark-outline/80' : ''}`}
            >
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="w-full relative z-10 bg-transparent px-md"
      style={{ '--projects-footer-offset': `${metrics.footerOffset}px` }}
    >
      {typeof document !== 'undefined' &&
        createPortal(
          <nav
            aria-label="Projects rail navigation"
            className="hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 items-center gap-2.5"
          >
            <div className="flex flex-col items-end gap-4">
              {PROJECTS_DATA.map((project, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={project.title}
                    type="button"
                    onClick={() => jumpToProject(idx)}
                    title={project.title}
                    aria-label={`Jump to project ${idx + 1}: ${project.title}`}
                    aria-current={isActive ? 'step' : undefined}
                    className={`font-code-sm text-[11px] uppercase tracking-widest tabular-nums transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue px-1 ${
                      isActive
                        ? 'text-electric-blue dark:text-electric-blue-glow font-bold'
                        : 'text-light-secondary dark:text-dark-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </button>
                );
              })}
            </div>
            <div className="relative w-[2px] h-28 bg-light-outline dark:bg-dark-outline overflow-hidden" aria-hidden="true">
              <div
                className="w-full h-full bg-electric-blue dark:bg-electric-blue-glow origin-top transition-transform duration-300 ease-out"
                style={{
                  transform: `scaleY(${((activeIndex + 1) / PROJECTS_DATA.length).toFixed(4)})`,
                }}
              />
            </div>
          </nav>,
          document.body
        )}

      <div
        ref={trackRef}
        className="w-full relative"
        style={{
          height: `calc(100dvh - var(--projects-footer-offset) + ${trackExtraHeight}px)`,
        }}
      >
        <div
          className="sticky top-0 w-full flex flex-col"
          style={{
            height: 'calc(100dvh - var(--projects-footer-offset))',
          }}
        >
          <header className="shrink-0 w-full flex flex-wrap justify-between items-end gap-4 pt-lg md:pt-xl pb-md">
            <div className="inline-flex flex-col items-start max-w-full">
              <h2 className="font-['Space_Grotesk',sans-serif] text-[30px] sm:text-[36px] md:text-[42px] font-bold uppercase tracking-[0.09em] leading-[1.2] text-light-on-surface dark:text-dark-on-surface text-left dark:[text-shadow:0_2px_18px_color-mix(in_srgb,var(--color-surface)_85%,transparent),0_1px_3px_color-mix(in_srgb,var(--color-surface)_95%,transparent)]">
                MY{' '}
                <span className="inline-block whitespace-nowrap text-electric-blue dark:text-dark-on-surface [text-shadow:0_0_20px_color-mix(in_srgb,var(--color-accent)_22%,transparent)] dark:[text-shadow:0_0_24px_color-mix(in_srgb,var(--color-accent-glow)_48%,transparent),0_2px_18px_color-mix(in_srgb,var(--color-surface)_85%,transparent),0_1px_3px_color-mix(in_srgb,var(--color-surface)_95%,transparent)]">
                  PROJECTS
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

            <nav
              aria-label="Project stack navigation"
              className="inline-flex lg:hidden items-center gap-3 self-end pb-1"
            >
              <span className="font-code-sm text-[11px] uppercase tracking-widest tabular-nums text-light-secondary dark:text-dark-secondary">
                [ <span className="text-electric-blue dark:text-electric-blue-glow font-bold">{String(activeIndex + 1).padStart(2, '0')}</span> / {String(PROJECTS_DATA.length).padStart(2, '0')} ]
              </span>
              <div className="flex items-center gap-1.5">
                {PROJECTS_DATA.map((project, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={project.title}
                      type="button"
                      onClick={() => jumpToProject(idx)}
                      aria-label={`Jump to project ${idx + 1}: ${project.title}`}
                      aria-current={isActive ? 'step' : undefined}
                      className={`h-2 transition-[transform,background-color,border-color] duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue ${
                        isActive
                          ? 'w-6 bg-electric-blue dark:bg-electric-blue-glow border border-electric-blue dark:border-electric-blue-glow'
                          : 'w-2.5 bg-transparent border border-light-outline-strong/40 hover:border-electric-blue dark:border-dark-outline dark:hover:border-electric-blue-glow'
                      }`}
                    />
                  );
                })}
              </div>
              <div className="inline-flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => jumpToProject(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous project"
                  className="w-7 h-7 inline-flex items-center justify-center border border-light-outline text-light-on-surface hover:border-electric-blue hover:text-electric-blue disabled:opacity-35 disabled:pointer-events-none dark:border-dark-outline dark:text-dark-on-surface dark:hover:border-electric-blue-glow dark:hover:text-electric-blue-glow transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue font-code-sm text-xs"
                >
                  ↑
                </button>
                <button
                  type="button"
                  onClick={() => jumpToProject(activeIndex + 1)}
                  disabled={activeIndex >= PROJECTS_DATA.length - 1}
                  aria-label="Next project"
                  className="w-7 h-7 inline-flex items-center justify-center border border-light-outline text-light-on-surface hover:border-electric-blue hover:text-electric-blue disabled:opacity-35 disabled:pointer-events-none dark:border-dark-outline dark:text-dark-on-surface dark:hover:border-electric-blue-glow dark:hover:text-electric-blue-glow transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue font-code-sm text-xs"
                >
                  ↓
                </button>
              </div>
            </nav>
          </header>

          <div className="flex-1 min-h-0 w-full relative flex items-center justify-center">
            {PROJECTS_DATA.map((project, idx) => (
              <div
                key={project.title}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                data-no-ghostfibers
                className="group absolute inset-x-0 w-full py-2 md:py-4 will-change-[transform,opacity]"
                style={{
                  opacity: idx === 0 ? 1 : 0,
                  visibility: idx === 0 ? 'visible' : 'hidden',
                  pointerEvents: idx === 0 ? 'auto' : 'none',
                }}
              >
                <ProjectCard {...project} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
