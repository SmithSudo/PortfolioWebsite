import React, { useState, useEffect, useCallback } from 'react';
import DotGrid from './components/ui/DotGrid';
import Topography from './components/ui/Topography';
import Heatwave from './components/ui/Heatwave';
import GhostFibers from './components/ui/GhostFibers';
import AnimatedContent from './components/ui/AnimatedContent';
import { Navbar } from './components/sections/Navbar';
import { Intro } from './components/sections/Intro';
import { Qualifications } from './components/sections/Qualifications';
import { Projects } from './components/sections/Projects';
import { Footer } from './components/sections/Footer';

const PAGES = [
  { id: 'intro', label: 'Intro', component: Intro },
  { id: 'quals', label: 'Quals', component: Qualifications },
  { id: 'projects', label: 'Projects', component: Projects },
];

const getInitialPage = () => {
  const hash = window.location.hash.replace('#', '');
  return PAGES.some((p) => p.id === hash) ? hash : 'intro';
};

function App() {
  const [activePage, setActivePage] = useState(getInitialPage);
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : true
  );

  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => setIsDark(root.classList.contains('dark'));
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const navigateTo = useCallback(
    (targetId, updateHash = true) => {
      if (targetId === activePage) return;
      const toIndex = PAGES.findIndex((p) => p.id === targetId);
      if (toIndex === -1) return;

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
            <div
              className="w-full h-full"
              style={{
                filter: 'blur(6px) brightness(0.75) contrast(1.06)',
                transform: 'scale(1.05)',
                transformOrigin: 'center center',
                willChange: 'filter, transform',
              }}
            >
              <Heatwave
                colors={['#53459c', '#8eb2ea', '#c8e1cd', '#428acc', '#5c89ad']}
                source="bottom"
                tilt={0}
                spacing={1}
                spread={1.05}
                stretch={1}
                sharpness={1}
                heat={0.9}
                fill={0.3}
                haze={0.25}
                shimmer={0}
                speed={0.85}
                grain={0.18}
                fade={0}
                opacity={1}
                intro
                mouseInteraction
                mouseStrength={1}
                clickWave
              />
            </div>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 top-0 h-[38vh] z-0 bg-gradient-to-b from-white/60 via-white/25 to-transparent dark:from-[#060911]/60 dark:via-[#060911]/25 dark:to-transparent"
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
            density={1}
            depthOfField={0.85}
            fiberStyle="dots"
            flow={0.4}
            focusDepth={0}
            foldGlow={1}
            glow={0.8}
            glowColor="#3430c4"
            gradient="depth"
            grain={0.08}
            hoverEffect="focus"
            intro
            layers={3}
            lightMode={!isDark}
            lineColor="#ffffff"
            mouseInteraction
            mouseStrength={1}
            particles={0.5}
            perspective={0.7}
            pulseOnClick
            rollSpeed={0.15}
            rotation={15}
            scale={1}
            secondaryColor="#224ca5"
            sparkle={0.5}
            speed={0.5}
            spread={1}
            thickness={1}
            threads={90}
            tips={0}
            twist={1.2}
            vignette={0.3}
            volume={0.7}
            waves={1}
          />
        </div>
      ) : (
        <>
          <div
            aria-hidden="true"
            className="fixed inset-0 z-0 pointer-events-none"
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 0,
              pointerEvents: 'none',
              opacity: 'var(--dotgrid-opacity, 1)',
            }}
          >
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
              mouseInteraction
              clickShock
            />
          </div>
          <div
            aria-hidden="true"
            className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 0,
              pointerEvents: 'none',
              overflow: 'hidden',
              opacity: 'var(--molten-opacity, 0)',
            }}
          >
            <div
              className="w-full h-full"
              style={{
                filter: 'blur(var(--topography-blur, 0px)) brightness(var(--topography-brightness, 1))',
                transform: 'scale(var(--topography-scale, 1))',
                transformOrigin: 'center center',
                willChange: 'filter, transform',
              }}
            >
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
                clickEffect="peak"
                majorLines
                scale={0.9}
                detail={0.25}
                morph={0.24}
                brightness={1}
                markers="none"
                glitch={0}
                opacity={1}
                mouseInteraction
                mouseRadius={0.75}
                mouseStrength={0.3}
                trail={0.21}
                parallax={0.32}
                intro
                lightMode={false}
              />
            </div>
          </div>
        </>
      )}
      <Navbar activePage={activePage} onNavigate={navigateTo} />
      <main
        className="flex-grow flex flex-col items-center w-full px-margin md:px-margin max-w-7xl mx-auto pb-xl relative z-10"
        style={{ position: 'relative', zIndex: 10 }}
      >
        <AnimatedContent
          key={activePage}
          distance={100}
          direction="vertical"
          duration={0.8}
          ease="power3.out"
          blur={0}
          threshold={0.1}
          stagger={0.08}
          trigger="mount"
          className="w-full"
        >
          <ActiveComponent />
        </AnimatedContent>
      </main>
      <Footer />
    </>
  );
}

export default App;
