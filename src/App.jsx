import React, { useState, useEffect, useCallback } from 'react';
import DotGrid from './components/ui/DotGrid';
import MoltenMetal from './components/ui/MoltenMetal';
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

  const currentIndex = PAGES.findIndex((p) => p.id === activePage);
  const ActiveComponent = PAGES[currentIndex]?.component || Intro;

  return (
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
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
          opacity: 'var(--molten-opacity, 0)',
        }}
      >
        <MoltenMetal
          backgroundColor="transparent"
          colors={["#0055FF", "#3B82F6"]}
          coreColor="#FFFFFF"
          speed={0.35}
          scale={4}
          detail={3}
          glow={1.0}
          thickness={1}
          haze={0.75}
          mouseInteraction
          flareOnClick
          lightMode={false}
          swirl={1}
          turbulence={0.2}
          brightness={0.75}
          colorMode="molten"
          rotation={0}
          offsetX={0}
          offsetY={0}
          grain={0.05}
          opacity={0.75}
          drift={0.3}
          intro
          mouseStrength={0.5}
          paused={false}
        />
      </div>
      <Navbar activePage={activePage} onNavigate={navigateTo} />
      <main
        className="flex-grow flex flex-col items-center w-full px-margin md:px-margin max-w-7xl mx-auto pb-xl relative z-10 pt-[80px]"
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
