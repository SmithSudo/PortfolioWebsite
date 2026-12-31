import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import DotGrid from './components/ui/DotGrid';
import Topography from './components/ui/Topography';
import Heatwave from './components/ui/Heatwave';
import GhostFibers from './components/ui/GhostFibers';
import { Navbar } from './components/sections/Navbar';
import { Intro } from './components/sections/Intro';
import { Qualifications } from './components/sections/Qualifications';
import { Projects } from './components/sections/Projects';
import { Footer } from './components/sections/Footer';
import { useDeviceLogger } from './hooks/useDeviceLogger';
import { useViewport } from './hooks/useViewport';

const PAGES = [
  { id: 'intro', label: 'Intro', component: Intro },
  { id: 'quals', label: 'Quals', component: Qualifications },
  { id: 'projects', label: 'Projects', component: Projects },
];

// Shader palettes mapped strictly to DESIGN.md tokens
const QUALS_HEATWAVE_PALETTE = {
  // dark-surface-container -> on-electric-blue-soft -> electric-blue -> electric-blue-glow -> electric-blue-soft
  dark: ['#121318', '#002B80', '#0055FF', '#3B82F6', '#EBF2FF'],
  // electric-blue-soft -> electric-blue-glow -> electric-blue -> on-electric-blue-soft
  light: ['#EBF2FF', '#3B82F6', '#0055FF', '#002B80'],
};

const PROJECTS_FIBER_PALETTE = {
  dark: {
    glowColor: '#0055FF',      // electric-blue
    secondaryColor: '#3B82F6', // electric-blue-glow
    lineColor: '#FFFFFF',      // dark-on-surface
  },
  light: {
    glowColor: '#0055FF',      // electric-blue
    secondaryColor: '#3B82F6', // electric-blue-glow
    lineColor: '#002B80',      // on-electric-blue-soft
  },
};

const getInitialPage = () => {
  const hash = window.location.hash.replace('#', '');
  return PAGES.some((p) => p.id === hash) ? hash : 'intro';
};

function App() {
  useDeviceLogger();
  const { isMobile, isTouch } = useViewport();
  const [activePage, setActivePage] = useState(getInitialPage);
  const [introBgMount, setIntroBgMount] = useState({ dotGrid: true, topography: false });
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : true
  );
  const dotGridWrapperRef = useRef(null);
  const topographyWrapperRef = useRef(null);
  const topographyScrimRef = useRef(null);
  const dotGridCtrlRef = useRef(null);
  const topographyCtrlRef = useRef(null);
  const introBgRefs = useMemo(
    () => ({
      dotGridWrapperRef,
      topographyWrapperRef,
      topographyScrimRef,
      dotGridCtrlRef,
      topographyCtrlRef,
    }),
    []
  );

  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => {
      const dark = root.classList.contains('dark');
      setIsDark(dark);
      const themeMeta = document.querySelector('meta[name="theme-color"]');
      if (themeMeta) {
        themeMeta.setAttribute('content', dark ? '#09090B' : '#FFFFFF');
      }
    };
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const handleIntroBgMountChange = useCallback((next) => {
    setIntroBgMount((prev) =>
      prev.dotGrid === next.dotGrid && prev.topography === next.topography ? prev : next
    );
  }, []);

  const navigateTo = useCallback(
    (targetId, updateHash = true) => {
      if (targetId === activePage) return;
      const toIndex = PAGES.findIndex((p) => p.id === targetId);
      if (toIndex === -1) return;

      if (targetId === 'intro') {
        setIntroBgMount({ dotGrid: true, topography: false });
      }
      setActivePage(targetId);

      if (updateHash) {
        window.history.pushState(null, '', `#${targetId}`);
      }

      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [activePage]
  );

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (PAGES.some((p) => p.id === hash)) {
        navigateTo(hash, false);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
    };
  }, [navigateTo]);

  useEffect(() => {
    const shouldHideScrollbar = activePage === 'intro' || activePage === 'projects';
    document.documentElement.classList.toggle('hide-scrollbar', shouldHideScrollbar);
    document.body.classList.toggle('hide-scrollbar', shouldHideScrollbar);
    return () => {
      document.documentElement.classList.remove('hide-scrollbar');
      document.body.classList.remove('hide-scrollbar');
    };
  }, [activePage]);

  const currentIndex = PAGES.findIndex((p) => p.id === activePage);
  const ActiveComponent = PAGES[currentIndex]?.component || Intro;

  return (
    <>
      {activePage === 'quals' ? (
        <>
          <div
            aria-hidden="true"
            className="fixed inset-0 w-screen h-screen pointer-events-none z-0 overflow-hidden"
            style={{
              position: 'fixed',
              inset: 0,
              width: '100vw',
              height: '100vh',
              zIndex: 0,
              pointerEvents: 'none',
              overflow: 'hidden',
            }}
          >
            <div className="w-full h-full">
              <Heatwave
                colors={isDark ? QUALS_HEATWAVE_PALETTE.dark : QUALS_HEATWAVE_PALETTE.light}
                source="bottom"
                tilt={0}
                spacing={1}
                spread={1.05}
                stretch={1}
                sharpness={0.8}
                heat={0.9}
                fill={0.3}
                haze={0.35}
                shimmer={0}
                speed={0.85}
                grain={0.08}
                fade={0}
                opacity={isDark ? 0.72 : 0.55}
                dpr={0.5}
                intro
                mouseInteraction={!isTouch}
                mouseStrength={1}
                clickWave={!isTouch}
              />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 top-0 h-[38vh] z-0 bg-gradient-to-b from-light-surface/65 via-light-surface/25 to-transparent dark:from-dark-surface/65 dark:via-dark-surface/25 dark:to-transparent"
          />
        </>
      ) : activePage === 'projects' ? (
        <div
          aria-hidden="true"
          className="fixed inset-0 w-screen h-screen pointer-events-none z-0 overflow-hidden"
          style={{
            position: 'fixed',
            inset: 0,
            width: '100vw',
            height: '100vh',
            zIndex: 0,
            pointerEvents: 'none',
            overflow: 'hidden',
          }}
        >
          <GhostFibers
            brightness={1}
            density={0.85}
            depthOfField={0.85}
            fiberStyle="dots"
            flow={0.4}
            focusDepth={0}
            foldGlow={1}
            glow={0.8}
            glowColor={isDark ? PROJECTS_FIBER_PALETTE.dark.glowColor : PROJECTS_FIBER_PALETTE.light.glowColor}
            gradient="depth"
            grain={0.08}
            hoverEffect="focus"
            intro
            layers={3}
            lightMode={!isDark}
            lineColor={isDark ? PROJECTS_FIBER_PALETTE.dark.lineColor : PROJECTS_FIBER_PALETTE.light.lineColor}
            mouseInteraction={!isTouch}
            mouseStrength={1}
            particles={0.5}
            perspective={0.7}
            pulseOnClick={!isTouch}
            rollSpeed={0.15}
            rotation={15}
            scale={1}
            secondaryColor={isDark ? PROJECTS_FIBER_PALETTE.dark.secondaryColor : PROJECTS_FIBER_PALETTE.light.secondaryColor}
            sparkle={0.5}
            speed={0.5}
            spread={1}
            thickness={1}
            threads={68}
            tips={0}
            twist={1.2}
            vignette={0.3}
            volume={0.7}
            waves={1}
            maxDpr={isMobile ? 1 : 1.25}
          />
        </div>
      ) : (
        <>
          <div
            ref={dotGridWrapperRef}
            aria-hidden="true"
            className="fixed inset-0 z-0 pointer-events-none"
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 0,
              pointerEvents: 'none',
              opacity: 1,
            }}
          >
            {(!isMobile || introBgMount.dotGrid) && (
              <DotGrid
                baseColor="#27272A"
                activeColor="#3B82F6"
                shape="circle"
                dotSize={3}
                gap={18}
                proximity={155}
                strength={0.55}
                bounce={0.6}
                tension={0.2}
                returnDuration={0.8}
                shockRadius={320}
                shockStrength={2}
                swell={0.8}
                stretch={0.15}
                glow={0.5}
                fade={0}
                intro
                opacity={1}
                mouseInteraction={!isTouch}
                clickShock={!isTouch}
                dpr={isMobile ? 1 : undefined}
                controlRef={dotGridCtrlRef}
              />
            )}
          </div>
          <div
            ref={topographyWrapperRef}
            aria-hidden="true"
            className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 0,
              pointerEvents: 'none',
              overflow: 'hidden',
              opacity: 0,
            }}
          >
            <div className="w-full h-full">
              {(!isMobile || introBgMount.topography) && (
                <Topography
                  color="#0d70c2"
                  lineCount={18}
                  lineWidth={1.2}
                  elevation={0.15}
                  foreground={0.2}
                  tilt={24}
                  speed={0.25}
                  direction="forward"
                  glow={0.75}
                  depthOfField={0.22}
                  fog={0.5}
                  hoverEffect="lift"
                  clickEffect={isTouch ? 'none' : 'peak'}
                  majorLines
                  scale={0.9}
                  detail={0.25}
                  morph={0.24}
                  brightness={1}
                  markers="none"
                  glitch={0}
                  opacity={1}
                  mouseInteraction={!isTouch}
                  mouseRadius={0.75}
                  mouseStrength={0.3}
                  trail={0.21}
                  parallax={0.32}
                  intro
                  lightMode={false}
                  maxDpr={isMobile ? 1 : 1.25}
                  paused={!isMobile || !introBgMount.topography}
                  controlRef={topographyCtrlRef}
                />
              )}
            </div>
            <div
              ref={topographyScrimRef}
              className="absolute inset-0 pointer-events-none bg-light-surface dark:bg-dark-surface"
              style={{ opacity: 0 }}
            />
          </div>
        </>
      )}
      <Navbar activePage={activePage} onNavigate={navigateTo} />
      <main
        className="flex-grow flex flex-col items-center w-full px-4 sm:px-6 md:px-margin max-w-7xl mx-auto pb-6 md:pb-xl relative z-10"
        style={{ position: 'relative', zIndex: 10 }}
      >
        <div key={activePage} className="w-full">
          <ActiveComponent
            {...(activePage === 'intro'
              ? { bgRefs: introBgRefs, onBgMountChange: handleIntroBgMountChange }
              : {})}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;
