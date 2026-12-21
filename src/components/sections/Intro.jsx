import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FluidGlass from '../ui/FluidGlass';
import FlexCarousel from '../ui/FlexCarousel';
import ScrollFloat from '../ui/ScrollFloat';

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
    innerBorder: '#27272A',
    divider: '#27272A',
    num: '#3B82F6',
    meta: '#A1A1AA',
    iconStroke: '#FFFFFF',
    accent: '#3B82F6',
    label: '#3B82F6',
  },
  light: {
    bg: '#FFFFFF',
    outerBorder: '#000000',
    innerBorder: '#E5E5E5',
    divider: '#E5E5E5',
    num: '#0055FF',
    meta: '#525252',
    iconStroke: '#000000',
    accent: '#0055FF',
    label: '#0055FF',
  },
};

const createInterestCardDataUrl = ({ label, index, renderSvg, strokeWidth = '1.75', isDark = true }) => {
  const palette = isDark ? INTEREST_CARD_THEMES.dark : INTEREST_CARD_THEMES.light;
  const num = String(index + 1).padStart(2, '0');
  const safeLabel = label.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="750" viewBox="0 0 600 750">
  <rect width="600" height="750" fill="${palette.bg}"/>
  <rect x="20" y="20" width="560" height="710" fill="none" stroke="${palette.outerBorder}" stroke-width="2"/>
  <rect x="34" y="34" width="532" height="682" fill="none" stroke="${palette.innerBorder}" stroke-width="1"/>
  <line x1="20" y1="92" x2="580" y2="92" stroke="${palette.divider}" stroke-width="1.5"/>
  <text x="48" y="64" font-family="monospace" font-size="20" font-weight="700" fill="${palette.num}" letter-spacing="2">${num}</text>
  <text x="552" y="64" text-anchor="end" font-family="monospace" font-size="14" fill="${palette.meta}" letter-spacing="2">INTEREST</text>
  <g transform="translate(150, 200) scale(12.5)" fill="none" stroke="${palette.iconStroke}" stroke-width="${strokeWidth}" stroke-linecap="square" stroke-linejoin="miter">
    ${renderSvg(palette.accent)}
  </g>
  <line x1="20" y1="615" x2="580" y2="615" stroke="${palette.divider}" stroke-width="1.5"/>
  <text x="300" y="680" text-anchor="middle" font-family="monospace" font-size="28" font-weight="700" fill="${palette.label}" letter-spacing="2">${safeLabel.toUpperCase()}</text>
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
  interests.map((item, index) => ({
    src: createInterestCardDataUrl({
      label: item.label,
      index,
      renderSvg: item.renderSvg,
      strokeWidth: item.strokeWidth,
      isDark,
    }),
    alt: `${item.label} interest card`,
    title: item.label,
    subtitle: item.note,
  }));

export const Intro = () => {
  const heroSectionRef = useRef(null);
  const heroContentRef = useRef(null);
  const fluidGlassWrapperRef = useRef(null);
  const introSectionRef = useRef(null);
  const interestsSectionRef = useRef(null);
  const progressFillRef = useRef(null);

  const [isIntroVisible, setIsIntroVisible] = useState(true);
  const [isInterestsVisible, setIsInterestsVisible] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');
  const [typedLength, setTypedLength] = useState(0);
  const [cursorVisible, setCursorVisible] = useState(true);
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : true
  );

  useEffect(() => {
    if (typedLength >= HERO_SUBTITLE.length) return;
    const timeoutId = window.setTimeout(() => {
      setTypedLength((prev) => Math.min(prev + 1, HERO_SUBTITLE.length));
    }, 25);
    return () => window.clearTimeout(timeoutId);
  }, [typedLength]);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCursorVisible((prev) => !prev);
    }, 500);
    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => setIsDark(root.classList.contains('dark'));
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const carouselInterests = useMemo(() => buildCarouselInterests(isDark), [isDark]);

  const renderHeroOverlay = useCallback((ctx, width, height, ratio) => {
    const heroEl = heroSectionRef.current;
    const glassEl = fluidGlassWrapperRef.current;

    const padX = Math.round(16 * ratio);
    let textX = padX;
    let cssWidth = width / ratio;
    let maxTextWidth = Math.max(120 * ratio, width - padX * 2);

    if (heroEl && glassEl) {
      const heroRect = heroEl.getBoundingClientRect();
      const glassRect = glassEl.getBoundingClientRect();
      if (heroRect.width > 0 && glassRect.width > 0) {
        cssWidth = heroRect.width;
        textX = (heroRect.left - glassRect.left) * ratio + padX;
        maxTextWidth = Math.max(120 * ratio, heroRect.width * ratio - padX * 2);
      }
    }

    const isMobile = cssWidth < 768;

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
    const gap = 24 * ratio;
    const bottomReserve = 40 * ratio;
    const totalHeight = greetingBlockHeight + greetingGap + headingBlockHeight + gap + bodyBlockHeight;
    const startY = Math.max(24 * ratio, (height - bottomReserve - totalHeight) / 2);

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
  }, [typedLength, cursorVisible]);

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

    const rootStyle = html.style;
    let lastMoltenOpacity = null;
    let lastTopographyBlur = null;

    const formatOpacity = (value) => (value === 0 ? '0' : value === 1 ? '1' : value.toFixed(4));

    const setBackgroundCrossfade = (moltenOpacity) => {
      const clamped = Math.min(1, Math.max(0, moltenOpacity));
      if (lastMoltenOpacity === clamped) return;
      lastMoltenOpacity = clamped;
      rootStyle.setProperty('--dotgrid-opacity', formatOpacity(1 - clamped));
      rootStyle.setProperty('--molten-opacity', formatOpacity(clamped));
    };

    const setTopographyBlur = (amount) => {
      const clamped = Math.min(1, Math.max(0, amount));
      if (lastTopographyBlur === clamped) return;
      lastTopographyBlur = clamped;
      rootStyle.setProperty('--topography-blur', clamped === 0 ? '0px' : `${(clamped * 5).toFixed(2)}px`);
      rootStyle.setProperty('--topography-brightness', clamped === 0 ? '1' : (1 - clamped * 0.12).toFixed(3));
      rootStyle.setProperty('--topography-scale', clamped === 0 ? '1' : (1 + clamped * 0.03).toFixed(4));
    };

    const resetBackgroundCrossfade = () => {
      lastMoltenOpacity = 0;
      lastTopographyBlur = 0;
      rootStyle.setProperty('--dotgrid-opacity', '1');
      rootStyle.setProperty('--molten-opacity', '0');
      rootStyle.setProperty('--topography-blur', '0px');
      rootStyle.setProperty('--topography-brightness', '1');
      rootStyle.setProperty('--topography-scale', '1');
    };

    const resetHeroStyles = () => {
      if (!heroContentRef.current) return;
      heroContentRef.current.style.transform = '';
      heroContentRef.current.style.opacity = '';
      heroContentRef.current.style.willChange = '';
    };

    const updateScrollEffects = () => {
      rafId = null;
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleY(${progress.toFixed(4)})`;
      }

      if (prefersReducedMotion) {
        resetBackgroundCrossfade();
      } else {
        const heroHeight = Math.max(heroSectionRef.current?.offsetHeight ?? window.innerHeight, 1);
        const introTop = introSectionRef.current?.offsetTop ?? heroHeight;
        const startY = heroHeight * 0.2;
        const endY = Math.max(startY + 1, introTop);
        const t = Math.min(1, Math.max(0, (scrollY - startY) / (endY - startY)));
        const eased = t * t * (3 - 2 * t);
        setBackgroundCrossfade(eased);

        const introHeight = Math.max(introSectionRef.current?.offsetHeight ?? window.innerHeight, 1);
        const interestsTop = interestsSectionRef.current?.offsetTop ?? introTop + introHeight;
        const blurStartY = introTop + introHeight * 0.25;
        const blurEndY = Math.max(blurStartY + 1, interestsTop);
        const blurT = Math.min(1, Math.max(0, (scrollY - blurStartY) / (blurEndY - blurStartY)));
        const blurEased = blurT * blurT * (3 - 2 * blurT);
        setTopographyBlur(blurEased);
      }

      if (heroSectionRef.current && heroContentRef.current) {
        if (prefersReducedMotion) {
          resetHeroStyles();
        } else {
          const heroHeight = Math.max(heroSectionRef.current.offsetHeight, 1);
          const exitProgress = Math.min(1, Math.max(0, scrollY / (heroHeight * 0.85)));
          const scale = 1 - exitProgress * 0.07;
          const shiftY = -exitProgress * 56;
          const opacity = 1 - exitProgress * 0.85;
          heroContentRef.current.style.willChange = exitProgress > 0 && exitProgress < 1 ? 'transform, opacity' : '';
          heroContentRef.current.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
          heroContentRef.current.style.opacity = opacity.toFixed(3);
        }
      }

      const viewportMid = scrollY + window.innerHeight * 0.45;
      const introTop = introSectionRef.current?.offsetTop ?? Infinity;
      const interestsTop = interestsSectionRef.current?.offsetTop ?? Infinity;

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
      if (prefersReducedMotion) {
        setIsIntroVisible(true);
        setIsInterestsVisible(true);
        resetHeroStyles();
        resetBackgroundCrossfade();
      }
      handleScroll();
    };

    let introObserver = null;
    let interestsObserver = null;
    if (!prefersReducedMotion) {
      if (introSectionRef.current) {
        introObserver = new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
              setIsIntroVisible(true);
              introObserver?.disconnect();
              introObserver = null;
            }
          },
          { threshold: 0.18 }
        );
        introObserver.observe(introSectionRef.current);
      }

      if (interestsSectionRef.current) {
        interestsObserver = new IntersectionObserver(
          (entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
              setIsInterestsVisible(true);
              interestsObserver?.disconnect();
              interestsObserver = null;
            }
          },
          { threshold: 0.15 }
        );
        interestsObserver.observe(interestsSectionRef.current);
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
      handleScroll();
    };

    let footerObserver = null;
    if (footerEl && typeof ResizeObserver !== 'undefined') {
      footerObserver = new ResizeObserver(updateFooterOffset);
      footerObserver.observe(footerEl);
    }

    updateFooterOffset();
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
      interestsObserver?.disconnect();
      resetBackgroundCrossfade();
    };
  }, []);

  useEffect(() => {
    const refresh = () => {
      window.requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    const timeoutId = window.setTimeout(refresh, 900);
    window.addEventListener('load', refresh);
    return () => {
      window.clearTimeout(timeoutId);
      window.removeEventListener('load', refresh);
    };
  }, []);

  return (
    <div id="intro" className="w-full flex flex-col items-start relative z-10">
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
        className="w-full min-h-screen flex flex-col justify-center py-lg snap-center snap-always"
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
            opacity: 'var(--dotgrid-opacity, 1)',
          }}
        >
          <FluidGlass
            className="w-full h-full"
            text=""
            renderOverlay={renderHeroOverlay}
            overlayKey={`${typedLength}:${cursorVisible ? 1 : 0}`}
            background="transparent"
            shape="prism"
            size={270}
            refraction={1.15}
            dispersion={0.55}
            interaction="drag"
            frost={0.08}
            color="#ffffff"
            tint={0}
            reflection={0.85}
            shadow={0}
            elevation={0.65}
            smoothness={0.5}
            wobble={0.3}
            spin={-0.25}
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
          className="mt-auto w-full flex justify-center pt-md relative z-10 pointer-events-none"
          style={{ position: 'relative', zIndex: 10 }}
        >
          <button
            type="button"
            onClick={() => scrollToSection('my-introduction')}
            aria-label="Scroll to My Introduction"
            className="pointer-events-auto inline-flex items-center gap-sm font-code-sm text-code-sm uppercase tracking-widest text-light-secondary dark:text-dark-secondary hover:text-electric-blue dark:hover:text-electric-blue-glow transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue"
          >
            <span aria-hidden="true" className="motion-safe:animate-bounce inline-block">↓</span>
          </button>
        </div>
      </section>

      {/* 2. My Introduction Section (Below the Fold) */}
      <section
        id="my-introduction"
        ref={introSectionRef}
        className="w-full min-h-screen py-16 md:py-24 px-md flex flex-col justify-center items-start gap-lg snap-center snap-always bg-transparent"
      >
        <div
          className="inline-flex flex-col items-start max-w-full"
          style={{ position: 'relative', zIndex: 10 }}
        >
          <ScrollFloat
            containerClassName="-my-3 -mr-6 -ml-2 py-3 pr-6 pl-2 font-['Space_Grotesk',sans-serif] text-[30px] sm:text-[36px] md:text-[42px] font-bold uppercase tracking-[0.09em] leading-[1.2] text-[#0f172a] dark:text-[#f1f5f9] text-left"
            textClassName="font-['Space_Grotesk',sans-serif] text-[30px] sm:text-[36px] md:text-[42px] font-bold uppercase tracking-[0.09em] leading-[1.2] text-[#0f172a] dark:text-[#f1f5f9] text-left dark:[&_.scroll-float-word:nth-of-type(2)]:text-white [&_.scroll-float-word:nth-of-type(2)]:[text-shadow:-1.5px_0_0_rgba(56,189,248,0.85),1.5px_0_0_rgba(251,146,60,0.85),0_0_22px_rgba(91,140,255,0.35)]"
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
          className={`intro-chromatic-card w-full max-w-3xl flex flex-col gap-md font-body-lg text-body-lg text-light-on-surface dark:text-dark-on-surface-container ${
            isIntroVisible ? 'intro-card-lock' : 'intro-reveal-hidden'
          }`}
          style={{ position: 'relative', zIndex: 10 }}
        >
          <p>
            I&apos;m Rajbeer Das, a developer focused on building fast, resilient, and visually honest web applications. I&apos;m an undergraduate student at IIT Kanpur pursuing Physics, while also learning data analysis and machine learning. What draws me to software engineering is a love for coding and algorithms—turning logic and mathematical ideas into clean, working systems.
          </p>
          <p>
            My work leans toward clean architecture, sharp typography, and interfaces that prioritize clarity over clutter. Use this paragraph to highlight the technologies you enjoy most, the kinds of problems you like solving, or a project you&apos;re proud of.
          </p>
        </div>
      </section>

      {/* 3. A Few Interests Of Mine Section */}
      <section
        id="interests"
        ref={interestsSectionRef}
        className="w-full min-h-[calc(100dvh-var(--intro-footer-offset,251px))] sm:min-h-[calc(100dvh-var(--intro-footer-offset,217px))] md:min-h-[calc(100dvh-var(--intro-footer-offset,183px))] scroll-mb-[var(--intro-footer-offset,251px)] sm:scroll-mb-[var(--intro-footer-offset,217px)] md:scroll-mb-[var(--intro-footer-offset,183px)] py-6 md:py-8 px-md flex flex-col justify-center items-start gap-lg snap-end snap-always bg-transparent"
      >
        <div className="inline-flex flex-col items-start max-w-full">
          <ScrollFloat
            containerClassName="-my-3 -mr-6 -ml-2 py-3 pr-6 pl-2 font-['Space_Grotesk',sans-serif] text-[30px] sm:text-[36px] md:text-[42px] font-bold uppercase tracking-[0.09em] leading-[1.2] text-[#0f172a] dark:text-[#f1f5f9] text-left"
            textClassName="font-['Space_Grotesk',sans-serif] text-[30px] sm:text-[36px] md:text-[42px] font-bold uppercase tracking-[0.09em] leading-[1.2] text-[#0f172a] dark:text-[#f1f5f9] text-left dark:[&_.scroll-float-word:nth-of-type(3)]:text-white [&_.scroll-float-word:nth-of-type(3)]:[text-shadow:-1.5px_0_0_rgba(56,189,248,0.85),1.5px_0_0_rgba(251,146,60,0.85),0_0_22px_rgba(91,140,255,0.35)]"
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

        <div style={{ width: '100%', height: 'clamp(380px, 52vh, 520px)', position: 'relative' }}>
          <FlexCarousel
            items={carouselInterests}
            preset="liquid"
            intro="rise"
            cardHeight={0.5}
            gap={12}
            squeeze={0.2}
            focusOnClick
            captions
            fit="natural"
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
        </div>
      </section>
    </div>
  );
};
