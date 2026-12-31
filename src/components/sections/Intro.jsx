import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FluidGlass from '../ui/FluidGlass';
import FlexCarousel from '../ui/FlexCarousel';
import MobileInterestsCarousel from '../ui/MobileInterestsCarousel';
import ScrollFloat from '../ui/ScrollFloat';
import { useViewport } from '../../hooks/useViewport';

gsap.registerPlugin(ScrollTrigger);

const HERO_GREETING = "Hello, I'm";
const HERO_TITLE = 'RAJBEER DAS';
const HERO_SUBTITLE =
  'Full-stack developer and digital brutalist. Building uncompromising web experiences with raw HTML, CSS, and a borderline unhealthy obsession with grid alignments. I turn caffeine into functional chaos.';

const wrapCanvasText = (ctx, text, maxWidth) => {
  const words = text.split(/\s+/).filter(Boolean);
  const lines = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (current && ctx.measureText(candidate).width > maxWidth) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
};

const SECTION_MARKERS = [
  { id: 'hero', targetId: 'intro-hero', label: '01 // HERO' },
  { id: 'intro', targetId: 'my-introduction', label: '02 // INTRO' },
  { id: 'interests', targetId: 'interests', label: '03 // INTERESTS' },
];

const INTEREST_CARD_THEMES = {
  dark: {
    bg: '#121318',
    outerBorder: '#27272A',
    iconStroke: '#FFFFFF',
    accent: '#3B82F6',
    label: '#3B82F6',
  },
  light: {
    bg: '#FFFFFF',
    outerBorder: '#000000',
    iconStroke: '#000000',
    accent: '#0055FF',
    label: '#0055FF',
  },
};

const createInterestCardDataUrl = ({ label, renderSvg, strokeWidth = '1.75', isDark = true }) => {
  const palette = isDark ? INTEREST_CARD_THEMES.dark : INTEREST_CARD_THEMES.light;
  const safeLabel = label.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
  <rect width="600" height="600" fill="${palette.bg}"/>
  <rect x="34" y="34" width="532" height="532" fill="none" stroke="${palette.outerBorder}" stroke-width="2"/>
  <g transform="translate(144, 92) scale(13)" fill="none" stroke="${palette.iconStroke}" stroke-width="${strokeWidth}" stroke-linecap="square" stroke-linejoin="miter">
    ${renderSvg(palette.accent)}
  </g>
  <text x="300" y="464" text-anchor="middle" font-family="monospace" font-size="44" font-weight="700" fill="${palette.label}" letter-spacing="1">${safeLabel.toUpperCase()}</text>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

const interests = [
  {
    id: 'game-theory',
    label: 'Game Theory',
    note: 'Strategic equilibrium, payoff matrices, and decision-making under uncertainty.',
    strokeWidth: '1.75',
    renderSvg: (accent) => `<rect x="3" y="3" width="18" height="18" />
    <line x1="12" y1="3" x2="12" y2="21" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <rect x="6" y="6" width="3" height="3" fill="${accent}" stroke="none" />
    <rect x="15" y="15" width="3" height="3" fill="${accent}" stroke="none" />`,
  },
  {
    id: 'game-development',
    label: 'Game Development',
    note: 'Indie mechanics in Unity & C#, procedural generation, and responsive input systems.',
    strokeWidth: '1.75',
    renderSvg: (accent) => `<rect x="2" y="6" width="20" height="12" />
    <line x1="7" y1="10" x2="7" y2="14" />
    <line x1="5" y1="12" x2="9" y2="12" />
    <rect x="14.5" y="10" width="1.75" height="1.75" fill="${accent}" stroke="none" />
    <rect x="17.5" y="12.25" width="1.75" height="1.75" fill="${accent}" stroke="none" />`,
  },
  {
    id: 'chess',
    label: 'Chess',
    note: 'Tactical calculation, opening theory (London, Najdorf, Dutch), and competitive play.',
    strokeWidth: '1.75',
    renderSvg: (accent) => `<path d="M6 20h12v-2.5H6V20ZM8 17.5V14l3-2.5-3.5.5-2-2.5L9.5 4H12l1-1.5L15 5l2.5 4v8.5" />
    <rect x="11" y="6.75" width="1.5" height="1.5" fill="${accent}" stroke="none" />`,
  },
  {
    id: 'physics',
    label: 'Physics',
    note: 'Classical mechanics, electromagnetism, quantum physics, and computational simulations.',
    strokeWidth: '1.6',
    renderSvg: (accent) => `<ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(45 12 12)" />
    <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(-45 12 12)" />
    <circle cx="12" cy="12" r="2" fill="${accent}" stroke="none" />`,
  },
  {
    id: 'math',
    label: 'Math',
    note: 'Advanced Calculus, Combinatorics, Linear Algebra, and mathematical modeling.',
    strokeWidth: '2',
    renderSvg: () => `<path d="M18 5H6l7 7-7 7h12" />`,
  },
  {
    id: 'robotics',
    label: 'Robotics',
    note: 'Autonomous prototypes with Arduino, ESP32-CAM, ultrasonic sensors, and OpenCV vision.',
    strokeWidth: '1.75',
    renderSvg: (accent) => `<line x1="12" y1="4" x2="12" y2="7" />
    <rect x="10.75" y="1.75" width="2.5" height="2.5" fill="${accent}" stroke="none" />
    <rect x="4" y="7" width="16" height="12" />
    <line x1="2" y1="13" x2="4" y2="13" />
    <line x1="20" y1="13" x2="22" y2="13" />
    <rect x="7.5" y="10.5" width="2.5" height="2.5" fill="${accent}" stroke="none" />
    <rect x="14" y="10.5" width="2.5" height="2.5" fill="${accent}" stroke="none" />
    <line x1="8.5" y1="15.5" x2="15.5" y2="15.5" />`,
  },
  {
    id: 'music',
    label: 'Music',
    note: 'Exploring genres across Latin Pop, Reggaeton, Indie, and Classical music.',
    strokeWidth: '1.75',
    renderSvg: (accent) => `<path d="M9 17V6l10-2v11" />
    <line x1="9" y1="9.5" x2="19" y2="7.5" />
    <rect x="5" y="15.5" width="4" height="3.5" fill="${accent}" stroke="none" />
    <rect x="15" y="13.5" width="4" height="3.5" fill="${accent}" stroke="none" />`,
  },
];

const buildCarouselInterests = (isDark) =>
  interests.map((item) => ({
    src: createInterestCardDataUrl({
      label: item.label,
      renderSvg: item.renderSvg,
      strokeWidth: item.strokeWidth,
      isDark,
    }),
    alt: `${item.label} interest card`,
    title: item.label,
    subtitle: item.note,
  }));

export const Intro = ({ bgRefs, onBgMountChange }) => {
  const { isMobile, isTouch } = useViewport();
  const heroSectionRef = useRef(null);
  const fluidGlassWrapperRef = useRef(null);
  const introSectionRef = useRef(null);
  const interestsSectionRef = useRef(null);
  const progressFillRef = useRef(null);
  const topProgressFillRef = useRef(null);
  const onBgMountChangeRef = useRef(onBgMountChange);
  const heroMetricsRef = useRef({ valid: false, heroWidth: 0, heroLeft: 0, glassLeft: 0 });
  const typingStateRef = useRef({
    startTime: -1,
    typedLength: 0,
    cursorVisible: true,
    lastRenderedTyped: -1,
    lastRenderedCursor: null,
    dirty: true,
  });

  useEffect(() => {
    onBgMountChangeRef.current = onBgMountChange;
  }, [onBgMountChange]);

  const [isIntroVisible, setIsIntroVisible] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : true
  );
  const [activeSection, setActiveSection] = useState('hero');
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : true
  );

  useEffect(() => {
    const heroEl = heroSectionRef.current;
    const glassEl = fluidGlassWrapperRef.current;
    if (!heroEl || !glassEl) return undefined;

    const measureHero = () => {
      const heroRect = heroEl.getBoundingClientRect();
      const glassRect = glassEl.getBoundingClientRect();
      if (heroRect.width > 0 && glassRect.width > 0) {
        heroMetricsRef.current = {
          valid: true,
          heroWidth: heroRect.width,
          heroLeft: heroRect.left,
          glassLeft: glassRect.left,
        };
        typingStateRef.current.dirty = true;
      }
    };

    measureHero();
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measureHero) : null;
    observer?.observe(heroEl);
    observer?.observe(glassEl);
    window.addEventListener('resize', measureHero, { passive: true });
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', measureHero);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => {
      setIsDark(root.classList.contains('dark'));
      typingStateRef.current.dirty = true;
    };
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const carouselInterests = useMemo(() => buildCarouselInterests(isDark), [isDark]);

  const shouldRedrawOverlay = useCallback((now) => {
    const state = typingStateRef.current;
    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      state.typedLength = HERO_SUBTITLE.length;
      state.cursorVisible = false;
    } else {
      if (state.startTime < 0) state.startTime = now;
      const elapsed = Math.max(0, now - state.startTime);
      state.typedLength = Math.min(HERO_SUBTITLE.length, Math.floor(elapsed / 25));
      state.cursorVisible = Math.floor(elapsed / 500) % 2 === 0;
    }
    if (
      state.dirty ||
      state.typedLength !== state.lastRenderedTyped ||
      state.cursorVisible !== state.lastRenderedCursor
    ) {
      state.dirty = false;
      state.lastRenderedTyped = state.typedLength;
      state.lastRenderedCursor = state.cursorVisible;
      return true;
    }
    return false;
  }, []);

  const renderHeroOverlay = useCallback((ctx, width, height, ratio) => {
    let cssWidth = width / ratio;
    let isMobile = cssWidth < 768;
    const metrics = heroMetricsRef.current;
    if (metrics.valid) {
      cssWidth = metrics.heroWidth;
      isMobile = cssWidth < 768;
    }

    const padX = isMobile ? 0 : Math.round(16 * ratio);
    let textX = padX;
    let maxTextWidth = Math.max(120 * ratio, width - padX * 2);

    if (metrics.valid) {
      textX = (metrics.heroLeft - metrics.glassLeft) * ratio + padX;
      maxTextWidth = Math.max(120 * ratio, metrics.heroWidth * ratio - padX * 2);
    }

    const headingCssPx = isMobile
      ? Math.min(40, Math.max(32, cssWidth * 0.075))
      : Math.min(60, Math.max(48, cssWidth * 0.05));
    const headingPx = headingCssPx * ratio;
    const headingFont = `800 ${headingPx}px "JetBrains Mono", monospace`;

    const greetingCssPx = Math.round(headingCssPx * 0.45);
    const greetingPx = greetingCssPx * ratio;
    const greetingFont = `800 ${greetingPx}px "JetBrains Mono", monospace`;

    ctx.save();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';

    ctx.font = greetingFont;
    if ('letterSpacing' in ctx) ctx.letterSpacing = `${-0.02 * greetingPx}px`;
    const greetingLines = wrapCanvasText(ctx, HERO_GREETING, maxTextWidth);
    const greetingMetrics = ctx.measureText('Hg');
    const greetingAscent = greetingMetrics.actualBoundingBoxAscent || greetingPx * 0.72;
    const greetingDescent = greetingMetrics.actualBoundingBoxDescent || greetingPx * 0.2;
    const greetingLineHeight = greetingPx * 1.15;
    const greetingBlockHeight =
      greetingLineHeight * Math.max(0, greetingLines.length - 1) + greetingAscent + greetingDescent;

    ctx.font = headingFont;
    if ('letterSpacing' in ctx) ctx.letterSpacing = `${-0.02 * headingPx}px`;

    const headingLines = wrapCanvasText(ctx, HERO_TITLE, maxTextWidth);
    const headingMetrics = ctx.measureText('Hg');
    const headingAscent = headingMetrics.actualBoundingBoxAscent || headingPx * 0.72;
    const headingDescent = headingMetrics.actualBoundingBoxDescent || headingPx * 0.2;
    const headingLineHeight = headingPx * 1.1;
    const headingBlockHeight =
      headingLineHeight * Math.max(0, headingLines.length - 1) + headingAscent + headingDescent;

    const bodyCssPx = isMobile ? 16 : 18;
    const bodyPx = bodyCssPx * ratio;
    const bodyFont = `400 ${bodyPx}px "Work Sans", sans-serif`;
    const bodyMaxWidth = Math.min(672 * ratio, maxTextWidth);

    ctx.font = bodyFont;
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';

    const bodyLines = wrapCanvasText(ctx, HERO_SUBTITLE, bodyMaxWidth);
    const bodyMetrics = ctx.measureText('Hg');
    const bodyAscent = bodyMetrics.actualBoundingBoxAscent || bodyPx * 0.72;
    const bodyDescent = bodyMetrics.actualBoundingBoxDescent || bodyPx * 0.2;
    const bodyLineHeight = bodyPx * 1.6;
    const bodyBlockHeight =
      bodyLineHeight * Math.max(0, bodyLines.length - 1) + bodyAscent + bodyDescent;

    const greetingGap = 10 * ratio;
    const gap = (isMobile ? 18 : 24) * ratio;
    const bottomReserve = (isMobile ? 116 : 40) * ratio;
    const topReserve = (isMobile ? Math.min(200, Math.max(132, (height / ratio) * 0.22)) : 24) * ratio;
    const totalHeight = greetingBlockHeight + greetingGap + headingBlockHeight + gap + bodyBlockHeight;
    const startY = Math.max(
      topReserve,
      isMobile
        ? topReserve + (height - bottomReserve - topReserve - totalHeight) * 0.42
        : (height - bottomReserve - totalHeight) / 2
    );

    const isDark = document.documentElement.classList.contains('dark');

    ctx.font = greetingFont;
    ctx.fillStyle = isDark ? '#A1A1AA' : '#525252';
    if ('letterSpacing' in ctx) ctx.letterSpacing = `${-0.02 * greetingPx}px`;
    let y = startY + greetingAscent;
    for (const line of greetingLines) {
      ctx.fillText(line, textX, y);
      y += greetingLineHeight;
    }

    ctx.font = headingFont;
    ctx.fillStyle = isDark ? '#3B82F6' : '#0055FF';
    if ('letterSpacing' in ctx) ctx.letterSpacing = `${-0.02 * headingPx}px`;
    y = startY + greetingBlockHeight + greetingGap + headingAscent;
    for (const line of headingLines) {
      ctx.fillText(line, textX, y);
      y += headingLineHeight;
    }

    ctx.font = bodyFont;
    ctx.fillStyle = isDark ? '#FFFFFF' : '#000000';
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
    const bodyStartY = startY + greetingBlockHeight + greetingGap + headingBlockHeight + gap + bodyAscent;

    const { typedLength, cursorVisible } = typingStateRef.current;
    let remaining = typedLength;
    let lastLineText = '';
    let lastLineY = bodyStartY;

    for (let i = 0; i < bodyLines.length; i++) {
      if (remaining <= 0 && i > 0) break;
      const line = bodyLines[i];
      const sliceLen = Math.min(line.length, Math.max(0, remaining));
      const drawn = line.slice(0, sliceLen);
      const lineY = bodyStartY + i * bodyLineHeight;
      if (drawn) {
        ctx.fillText(drawn, textX, lineY);
      }
      lastLineText = drawn;
      lastLineY = lineY;
      remaining -= line.length + 1;
      if (remaining <= 0) break;
    }

    if (cursorVisible) {
      const cursorX = textX + ctx.measureText(lastLineText).width;
      ctx.fillText('_', cursorX, lastLineY);
    }

    ctx.restore();
    return true;
  }, []);

  const scrollToSection = useCallback((targetId) => {
    const target = document.getElementById(targetId);
    if (!target) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: targetId === 'interests' ? 'end' : 'center',
    });
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = mediaQuery.matches;
    let rafId = null;

    const html = document.documentElement;
    html.classList.add('intro-scroll-snap');

    let lastMoltenOpacity = null;
    let lastScrimAmount = null;
    let lastMountDotGrid = null;
    let lastMountTopography = null;
    const layoutMetrics = {
      docHeight: 0,
      heroHeight: 1,
      introTop: 0,
      introHeight: 1,
      interestsTop: Infinity,
      innerHeight: window.innerHeight,
    };

    const formatOpacity = (value) => (value === 0 ? '0' : value === 1 ? '1' : value.toFixed(4));

    const measureLayout = () => {
      layoutMetrics.innerHeight = window.innerHeight;
      layoutMetrics.docHeight = Math.max(0, document.documentElement.scrollHeight - layoutMetrics.innerHeight);
      layoutMetrics.heroHeight = Math.max(heroSectionRef.current?.offsetHeight ?? layoutMetrics.innerHeight, 1);
      layoutMetrics.introTop = introSectionRef.current?.offsetTop ?? layoutMetrics.heroHeight;
      layoutMetrics.introHeight = Math.max(introSectionRef.current?.offsetHeight ?? layoutMetrics.innerHeight, 1);
      layoutMetrics.interestsTop =
        interestsSectionRef.current?.offsetTop ?? layoutMetrics.introTop + layoutMetrics.introHeight;
    };

    const setBackgroundCrossfade = (moltenOpacity) => {
      const clamped = Math.min(1, Math.max(0, moltenOpacity));
      if (lastMoltenOpacity === clamped) return;
      lastMoltenOpacity = clamped;
      const dotGridOpacity = 1 - clamped;
      const dotGridStr = formatOpacity(dotGridOpacity);
      const moltenStr = formatOpacity(clamped);

      if (bgRefs?.dotGridWrapperRef.current) {
        bgRefs.dotGridWrapperRef.current.style.opacity = dotGridStr;
      }
      if (bgRefs?.topographyWrapperRef.current) {
        bgRefs.topographyWrapperRef.current.style.opacity = moltenStr;
      }
      if (fluidGlassWrapperRef.current) {
        fluidGlassWrapperRef.current.style.opacity = dotGridStr;
      }
      const showDotGrid = dotGridOpacity > 0.001;
      const showTopography = clamped > 0.001;
      bgRefs?.dotGridCtrlRef.current?.setPaused(!showDotGrid);
      bgRefs?.topographyCtrlRef.current?.setPaused(!showTopography);

      if (showDotGrid !== lastMountDotGrid || showTopography !== lastMountTopography) {
        lastMountDotGrid = showDotGrid;
        lastMountTopography = showTopography;
        onBgMountChangeRef.current?.({ dotGrid: showDotGrid, topography: showTopography });
      }
    };

    const setTopographyScrim = (amount) => {
      const clamped = Math.min(1, Math.max(0, amount));
      if (lastScrimAmount === clamped) return;
      lastScrimAmount = clamped;
      if (bgRefs?.topographyScrimRef.current) {
        bgRefs.topographyScrimRef.current.style.opacity = clamped === 0 ? '0' : (clamped * 0.55).toFixed(4);
      }
    };

    const resetBackgroundCrossfade = () => {
      lastMoltenOpacity = null;
      lastScrimAmount = null;
      setBackgroundCrossfade(0);
      setTopographyScrim(0);
    };

    const updateScrollEffects = () => {
      rafId = null;
      const scrollY = window.scrollY;
      const { docHeight, heroHeight, introTop, introHeight, interestsTop, innerHeight } = layoutMetrics;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleY(${progress.toFixed(4)})`;
      }
      if (topProgressFillRef.current) {
        topProgressFillRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      if (prefersReducedMotion) {
        resetBackgroundCrossfade();
      } else {
        const startY = heroHeight * 0.2;
        const endY = Math.max(startY + 1, introTop);
        const t = Math.min(1, Math.max(0, (scrollY - startY) / (endY - startY)));
        const eased = t * t * (3 - 2 * t);
        setBackgroundCrossfade(eased);

        const scrimStartY = introTop + introHeight * 0.25;
        const scrimEndY = Math.max(scrimStartY + 1, interestsTop);
        const scrimT = Math.min(1, Math.max(0, (scrollY - scrimStartY) / (scrimEndY - scrimStartY)));
        const scrimEased = scrimT * scrimT * (3 - 2 * scrimT);
        setTopographyScrim(scrimEased);
      }

      const viewportMid = scrollY + innerHeight * 0.45;
      let nextActive = 'hero';
      if (viewportMid >= interestsTop || progress >= 0.96) {
        nextActive = 'interests';
      } else if (viewportMid >= introTop) {
        nextActive = 'intro';
      }

      setActiveSection((prev) => (prev === nextActive ? prev : nextActive));
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateScrollEffects);
    };

    const handleMotionChange = (event) => {
      prefersReducedMotion = event.matches;
      typingStateRef.current.dirty = true;
      if (prefersReducedMotion) {
        setIsIntroVisible(true);
        resetBackgroundCrossfade();
      }
      handleScroll();
    };

    let introObserver = null;
    if (!prefersReducedMotion && introSectionRef.current) {
      if (typeof IntersectionObserver !== 'undefined') {
        introObserver = new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
              setIsIntroVisible(true);
              introObserver?.disconnect();
              introObserver = null;
            }
          },
          { threshold: 0.12 }
        );
        introObserver.observe(introSectionRef.current);
      } else {
        setIsIntroVisible(true);
      }
    }

    const interestsNode = interestsSectionRef.current;
    const footerEl = document.querySelector('footer.site-footer');

    const updateFooterOffset = () => {
      if (!interestsNode || !footerEl) return;
      const mainEl = interestsNode.closest('main');
      const mainPadBottom = mainEl ? parseFloat(window.getComputedStyle(mainEl).paddingBottom) || 0 : 0;
      const footerMarginTop = parseFloat(window.getComputedStyle(footerEl).marginTop) || 0;
      const footerHeight = footerEl.getBoundingClientRect().height;
      const totalOffset = Math.ceil(mainPadBottom + footerMarginTop + footerHeight);
      interestsNode.style.setProperty('--intro-footer-offset', `${totalOffset}px`);
    };

    const handleResize = () => {
      updateFooterOffset();
      measureLayout();
      handleScroll();
    };

    let footerObserver = null;
    if (footerEl && typeof ResizeObserver !== 'undefined') {
      footerObserver = new ResizeObserver(() => {
        updateFooterOffset();
        measureLayout();
        handleScroll();
      });
      footerObserver.observe(footerEl);
    }

    updateFooterOffset();
    measureLayout();
    updateScrollEffects();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    mediaQuery.addEventListener('change', handleMotionChange);

    return () => {
      html.classList.remove('intro-scroll-snap');
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      mediaQuery.removeEventListener('change', handleMotionChange);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      footerObserver?.disconnect();
      interestsNode?.style.removeProperty('--intro-footer-offset');
      introObserver?.disconnect();
      resetBackgroundCrossfade();
    };
  }, [bgRefs]);

  useEffect(() => {
    let active = true;
    const refresh = () => {
      if (active) window.requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    if (document.fonts?.ready) {
      document.fonts.ready.then(refresh);
    }
    window.addEventListener('load', refresh);
    return () => {
      active = false;
      window.removeEventListener('load', refresh);
    };
  }, []);

  return (
    <div id="intro" className="w-full flex flex-col items-start relative z-10">
      {/* Mobile/Tablet Slim 2px Top Scroll-Progress Bar (< lg) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <div
            aria-hidden="true"
            className="lg:hidden fixed inset-x-0 top-0 h-[2px] z-50 pointer-events-none bg-light-outline/50 dark:bg-dark-outline/60"
          >
            <div
              ref={topProgressFillRef}
              className="w-full h-full bg-electric-blue dark:bg-electric-blue-glow origin-left"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>,
          document.body
        )}

      {/* Vertical Scroll-Progress Indicator (portaled so page transition transforms don't trap position: fixed) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <nav
            aria-label="Intro section navigation"
            className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 items-center gap-3"
          >
            <div className="flex flex-col items-end gap-4">
              {SECTION_MARKERS.map(({ id, targetId, label }) => {
                const isActive = activeSection === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => scrollToSection(targetId)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`font-code-sm text-[11px] uppercase tracking-widest transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue px-1 ${
                      isActive
                        ? 'text-electric-blue dark:text-electric-blue-glow font-bold'
                        : 'text-light-secondary dark:text-dark-secondary hover:text-light-on-surface dark:hover:text-dark-on-surface'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
            <div className="relative w-[2px] h-28 bg-light-outline dark:bg-dark-outline overflow-hidden" aria-hidden="true">
              <div
                ref={progressFillRef}
                className="w-full h-full bg-electric-blue dark:bg-electric-blue-glow origin-top"
                style={{ transform: 'scaleY(0)' }}
              />
            </div>
          </nav>,
          document.body
        )}

      {/* 1. Full-Viewport Hero (Above the Fold) */}
      <section
        id="intro-hero"
        ref={heroSectionRef}
        className="w-full min-h-[100svh] flex flex-col justify-center py-6 md:py-lg md:snap-center md:snap-always"
        style={{ position: 'relative' }}
      >
        <div
          ref={fluidGlassWrapperRef}
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: '50%',
            width: '100vw',
            transform: 'translateX(-50%)',
            zIndex: 5,
            pointerEvents: 'none',
            background: 'transparent',
            opacity: 1,
          }}
        >
          <FluidGlass
            className="w-full h-full"
            text=""
            renderOverlay={renderHeroOverlay}
            shouldRedrawOverlay={shouldRedrawOverlay}
            background="transparent"
            shape="prism"
            size={isMobile ? 156 : 270}
            position={isMobile ? [0.78, 0.16] : [0.5, 0.5]}
            refraction={1.15}
            dispersion={0.55}
            interaction={isMobile ? 'static' : 'drag'}
            frost={0.08}
            color="#ffffff"
            tint={0}
            reflection={0.85}
            shadow={0}
            elevation={0.65}
            smoothness={0.5}
            wobble={0.3}
            spin={-0.25}
            maxDevicePixelRatio={isMobile ? 1 : 1.5}
            disablePointerMove={isTouch}
            idle
            morphOnClick
            intro
          />
        </div>

        <div className="sr-only">
          <h1>
            {HERO_GREETING} {HERO_TITLE}
          </h1>
          <p>{HERO_SUBTITLE}</p>
        </div>

        <div
          className="mt-auto w-full flex justify-center pt-md pb-[calc(4.5rem+env(safe-area-inset-bottom,0px))] md:pb-0 relative z-10 pointer-events-none"
          style={{ position: 'relative', zIndex: 10 }}
        >
          <button
            type="button"
            onClick={() => scrollToSection('my-introduction')}
            aria-label="Scroll to My Introduction"
            className="pointer-events-auto inline-flex items-center justify-center min-w-[44px] min-h-[44px] md:min-w-0 md:min-h-0 gap-sm font-code-sm text-code-sm uppercase tracking-widest text-light-secondary dark:text-dark-secondary hover:text-electric-blue dark:hover:text-electric-blue-glow transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue"
          >
            <span aria-hidden="true" className="motion-safe:animate-bounce inline-block">↓</span>
          </button>
        </div>
      </section>

      {/* 2. My Introduction Section (Below the Fold) */}
      <section
        id="my-introduction"
        ref={introSectionRef}
        className="w-full min-h-[100svh] py-16 md:py-24 px-0 md:px-md flex flex-col justify-center items-start gap-lg md:snap-center md:snap-always bg-transparent"
      >
        <div
          className="inline-flex flex-col items-start max-w-full"
          style={{ position: 'relative', zIndex: 10 }}
        >
          <ScrollFloat
            containerClassName="-my-3 -mr-2 -ml-1 sm:-mr-6 sm:-ml-2 py-3 pr-2 pl-1 sm:pr-6 sm:pl-2 font-['Space_Grotesk',sans-serif] text-[clamp(22px,6.2vw,30px)] sm:text-[36px] md:text-[42px] font-bold uppercase tracking-[0.07em] sm:tracking-[0.09em] leading-[1.2] text-[#0f172a] dark:text-[#f1f5f9] text-left"
            textClassName="font-['Space_Grotesk',sans-serif] text-[clamp(22px,6.2vw,30px)] sm:text-[36px] md:text-[42px] font-bold uppercase tracking-[0.07em] sm:tracking-[0.09em] leading-[1.2] text-[#0f172a] dark:text-[#f1f5f9] text-left dark:[&_.scroll-float-word:nth-of-type(2)]:text-white [&_.scroll-float-word:nth-of-type(2)]:[text-shadow:-1.5px_0_0_rgba(56,189,248,0.85),1.5px_0_0_rgba(251,146,60,0.85),0_0_22px_rgba(91,140,255,0.35)]"
            effect="float"
            splitBy="chars"
            direction="up"
            order="start"
            fromColor="currentColor"
            animationDuration={1.15}
            ease="back.inOut(2)"
            scrollStart="top 85%"
            scrollEnd="bottom 15%"
            stagger={0.032}
            distance={120}
            stretch={2.3}
            smoothing={1.1}
            scrub={false}
            toggleActions="restart reset restart reset"
          >
            MY INTRODUCTION
          </ScrollFloat>
          <div
            aria-hidden="true"
            className="mt-2 w-full flex items-center pointer-events-none dark:[filter:drop-shadow(0_0_12px_rgba(59,130,246,0.45))]"
          >
            <span className="w-1 h-1 shrink-0 bg-[#0055FF] dark:bg-[#3B82F6]" />
            <span className="h-[2px] flex-1 bg-[linear-gradient(to_right,#0055FF_0%,transparent_100%)] dark:bg-[linear-gradient(to_right,#3B82F6_0%,rgba(56,189,248,0.5)_55%,transparent_100%)]" />
          </div>
        </div>
        <div
          className={`intro-chromatic-card w-full max-w-3xl flex flex-col gap-md font-body-lg text-[16px] leading-[1.65] sm:text-body-lg text-light-on-surface dark:text-dark-on-surface-container ${
            isIntroVisible ? 'intro-card-lock' : 'intro-reveal-hidden'
          }`}
          style={{ position: 'relative', zIndex: 10 }}
        >
          <p>
            I&apos;m Rajbeer Das, a developer focused on building fast, resilient, and visually honest web applications. I&apos;m an undergraduate student at IIT Kanpur pursuing Physics, while also learning data analysis and machine learning. What draws me to software engineering is a love for coding and algorithms—turning logic and mathematical ideas into clean, working systems.
          </p>
        </div>
      </section>

      {/* 3. A Few Interests Of Mine Section */}
      <section
        id="interests"
        ref={interestsSectionRef}
        className="w-full min-h-0 md:min-h-[calc(100dvh-var(--intro-footer-offset,183px))] md:scroll-mb-[var(--intro-footer-offset,183px)] py-12 md:py-8 px-0 md:px-md flex flex-col justify-center items-start gap-6 md:gap-lg md:snap-end md:snap-always bg-transparent"
      >
        <div className="inline-flex flex-col items-start max-w-full">
          <ScrollFloat
            containerClassName="-my-3 -mr-2 -ml-1 sm:-mr-6 sm:-ml-2 py-3 pr-2 pl-1 sm:pr-6 sm:pl-2 font-['Space_Grotesk',sans-serif] text-[clamp(22px,6.2vw,30px)] sm:text-[36px] md:text-[42px] font-bold uppercase tracking-[0.07em] sm:tracking-[0.09em] leading-[1.2] text-[#0f172a] dark:text-[#f1f5f9] text-left"
            textClassName="font-['Space_Grotesk',sans-serif] text-[clamp(22px,6.2vw,30px)] sm:text-[36px] md:text-[42px] font-bold uppercase tracking-[0.07em] sm:tracking-[0.09em] leading-[1.2] text-[#0f172a] dark:text-[#f1f5f9] text-left dark:[&_.scroll-float-word:nth-of-type(3)]:text-white [&_.scroll-float-word:nth-of-type(3)]:[text-shadow:-1.5px_0_0_rgba(56,189,248,0.85),1.5px_0_0_rgba(251,146,60,0.85),0_0_22px_rgba(91,140,255,0.35)]"
            effect="float"
            splitBy="chars"
            direction="up"
            order="start"
            fromColor="currentColor"
            animationDuration={1.15}
            ease="back.inOut(2)"
            scrollStart="top 90%"
            scrollEnd="top 35%"
            stagger={0.032}
            distance={120}
            stretch={2.3}
            smoothing={1.1}
          >
            A Few Interests of Mine
          </ScrollFloat>
          <div
            aria-hidden="true"
            className="mt-2 w-full flex items-center pointer-events-none dark:[filter:drop-shadow(0_0_12px_rgba(59,130,246,0.45))]"
          >
            <span className="w-1 h-1 shrink-0 bg-[#0055FF] dark:bg-[#3B82F6]" />
            <span className="h-[2px] flex-1 bg-[linear-gradient(to_right,#0055FF_0%,transparent_100%)] dark:bg-[linear-gradient(to_right,#3B82F6_0%,rgba(56,189,248,0.5)_55%,transparent_100%)]" />
          </div>
        </div>

        <div
          style={
            isMobile
              ? {
                  position: 'relative',
                  left: '50%',
                  width: '100vw',
                  transform: 'translateX(-50%)',
                }
              : {
                  position: 'relative',
                  left: '50%',
                  width: '100vw',
                  height: 'clamp(440px, 60vh, 600px)',
                  transform: 'translateX(-50%)',
                }
          }
        >
          {isMobile ? (
            <MobileInterestsCarousel items={carouselInterests} />
          ) : (
            <FlexCarousel
              items={carouselInterests}
              preset="liquid"
              intro="rise"
              cardHeight={0.56}
              gap={12}
              squeeze={0.2}
              focusOnClick
              captions
              fit="square"
              radius={0}
              lensWidth={0.74}
              lensHeight={1.18}
              tilt={62}
              roundness={1}
              bend={0.34}
              reach={0.38}
              curl="twist"
              dispersion={0.45}
              liquid={0}
              followCursor={false}
              autoplay={false}
              interval={4}
              captureWheel
            />
          )}
        </div>
      </section>
    </div>
  );
};
