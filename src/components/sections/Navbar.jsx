import React, { useEffect, useLayoutEffect, useRef, useState, useCallback } from 'react';
import { useViewport } from '../../hooks/useViewport';
import './Navbar.css';

const NAV_ITEMS = [
  { id: 'intro', index: '01', label: 'Intro', shortcut: '1' },
  { id: 'quals', index: '02', label: 'Quals', shortcut: '2' },
  { id: 'projects', index: '03', label: 'Projects', shortcut: '3' },
];

export const Navbar = ({ activePage = 'intro', onNavigate }) => {
  const { isTouch } = useViewport();
  const dockRef = useRef(null);
  const trackRef = useRef(null);
  const itemRefs = useRef({});
  const pulseTimerRef = useRef(null);
  const dockRectRef = useRef(null);
  const itemRectsRef = useRef({});
  const pointerRafRef = useRef(null);
  const pendingPointerRef = useRef({ dockX: 0, dockY: 0, dockDirty: false, itemId: null, itemX: 0, itemY: 0 });

  const [hoveredId, setHoveredId] = useState(null);
  const [pulsingId, setPulsingId] = useState(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  const triggerPulse = useCallback((id) => {
    setPulsingId(null);
    if (pulseTimerRef.current) {
      window.clearTimeout(pulseTimerRef.current);
    }
    window.requestAnimationFrame(() => {
      setPulsingId(id);
      pulseTimerRef.current = window.setTimeout(() => {
        setPulsingId(null);
      }, 380);
    });
  }, []);

  const navigateItem = useCallback(
    (id) => {
      triggerPulse(id);
      if (onNavigate) onNavigate(id);
    },
    [onNavigate, triggerPulse]
  );

  const updateIndicator = useCallback(() => {
    const targetId = hoveredId ?? activePage;
    const targetEl = itemRefs.current[targetId];
    if (!targetEl) return;
    setIndicator({
      left: targetEl.offsetLeft,
      width: targetEl.offsetWidth,
      ready: true,
    });
  }, [activePage, hoveredId]);

  useLayoutEffect(() => {
    updateIndicator();
  }, [updateIndicator]);

  const cacheRects = useCallback(() => {
    const dock = dockRef.current;
    if (dock) dockRectRef.current = dock.getBoundingClientRect();
    const nextRects = {};
    for (const { id } of NAV_ITEMS) {
      const el = itemRefs.current[id];
      if (el) nextRects[id] = el.getBoundingClientRect();
    }
    itemRectsRef.current = nextRects;
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(() => {
      updateIndicator();
      cacheRects();
    });
    observer.observe(track);
    window.addEventListener('resize', cacheRects, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', cacheRects);
    };
  }, [updateIndicator, cacheRects]);

  useEffect(() => {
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

      const match = NAV_ITEMS.find((item) => item.shortcut === event.key);
      if (!match) return;
      navigateItem(match.id);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigateItem]);

  useEffect(() => {
    return () => {
      if (pulseTimerRef.current) window.clearTimeout(pulseTimerRef.current);
      if (pointerRafRef.current !== null) window.cancelAnimationFrame(pointerRafRef.current);
    };
  }, []);

  const flushPointer = useCallback(() => {
    pointerRafRef.current = null;
    const pending = pendingPointerRef.current;
    const dock = dockRef.current;
    if (pending.dockDirty && dock && dockRectRef.current) {
      const rect = dockRectRef.current;
      dock.style.setProperty('--mx', `${(pending.dockX - rect.left).toFixed(1)}px`);
      dock.style.setProperty('--my', `${(pending.dockY - rect.top).toFixed(1)}px`);
      dock.style.setProperty('--spot-opacity', '1');
      pending.dockDirty = false;
    }
    if (pending.itemId) {
      const id = pending.itemId;
      const el = itemRefs.current[id];
      const rect = itemRectsRef.current[id];
      if (el && rect && rect.width > 0 && rect.height > 0) {
        const dx = ((pending.itemX - (rect.left + rect.width / 2)) / (rect.width / 2)) * 2.5;
        const dy = ((pending.itemY - (rect.top + rect.height / 2)) / (rect.height / 2)) * 2;
        el.style.setProperty('--mag-x', `${dx.toFixed(2)}px`);
        el.style.setProperty('--mag-y', `${dy.toFixed(2)}px`);
      }
      pending.itemId = null;
    }
  }, []);

  const schedulePointer = useCallback(() => {
    if (pointerRafRef.current !== null) return;
    pointerRafRef.current = window.requestAnimationFrame(flushPointer);
  }, [flushPointer]);

  const handleDockMouseEnter = () => {
    if (isTouch) return;
    cacheRects();
  };

  const handleDockMouseMove = (event) => {
    if (isTouch) return;
    const pending = pendingPointerRef.current;
    pending.dockX = event.clientX;
    pending.dockY = event.clientY;
    pending.dockDirty = true;
    schedulePointer();
  };

  const handleDockMouseLeave = () => {
    if (pointerRafRef.current !== null) {
      window.cancelAnimationFrame(pointerRafRef.current);
      pointerRafRef.current = null;
    }
    pendingPointerRef.current.dockDirty = false;
    pendingPointerRef.current.itemId = null;
    const dock = dockRef.current;
    if (dock) {
      dock.style.setProperty('--spot-opacity', '0');
    }
    setHoveredId(null);
  };

  const handleItemMouseMove = (event, id) => {
    if (isTouch) return;
    const pending = pendingPointerRef.current;
    pending.itemId = id;
    pending.itemX = event.clientX;
    pending.itemY = event.clientY;
    schedulePointer();
  };

  const handleItemMouseLeave = (id) => {
    if (pendingPointerRef.current.itemId === id) {
      pendingPointerRef.current.itemId = null;
    }
    const el = itemRefs.current[id];
    if (!el) return;
    el.style.setProperty('--mag-x', '0px');
    el.style.setProperty('--mag-y', '0px');
  };

  const handleClick = (event, id) => {
    event.preventDefault();
    navigateItem(id);
  };

  return (
    <nav
      ref={dockRef}
      aria-label="Primary navigation"
      className="hud-dock"
      onMouseEnter={handleDockMouseEnter}
      onMouseMove={handleDockMouseMove}
      onMouseLeave={handleDockMouseLeave}
    >
      <span className="hud-dock-spotlight" aria-hidden="true" />
      <span className="hud-dock-border-glow" aria-hidden="true" />
      <span className="hud-dock-corner hud-dock-corner--tl" aria-hidden="true" />
      <span className="hud-dock-corner hud-dock-corner--tr" aria-hidden="true" />
      <span className="hud-dock-corner hud-dock-corner--bl" aria-hidden="true" />
      <span className="hud-dock-corner hud-dock-corner--br" aria-hidden="true" />

      <div
        ref={trackRef}
        className={`hud-dock-track${hoveredId ? ' has-hover' : ''}`}
      >
        <span
          className="hud-dock-indicator"
          aria-hidden="true"
          style={{
            transform: `translate3d(${indicator.left}px, 0, 0) scaleX(${(indicator.width / 100).toFixed(4)})`,
            opacity: indicator.ready ? 1 : 0,
          }}
        />
        {NAV_ITEMS.map(({ id, index, label }) => {
          const isActive = activePage === id;
          const isHovered = hoveredId === id;
          const isPulsing = pulsingId === id;
          return (
            <a
              key={id}
              ref={(el) => {
                itemRefs.current[id] = el;
              }}
              href={`#${id}`}
              onClick={(event) => handleClick(event, id)}
              onMouseEnter={() => {
                if (!isTouch) setHoveredId(id);
              }}
              onMouseMove={(event) => handleItemMouseMove(event, id)}
              onMouseLeave={() => handleItemMouseLeave(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`hud-dock-item${isActive ? ' is-active' : ''}${isHovered ? ' is-hovered' : ''}${isPulsing ? ' is-pulsing' : ''}`}
            >
              <span className="hud-dock-item-index">
                {index}
                <span className="hud-dock-item-slash"> //</span>
              </span>
              <span className="hud-dock-item-label">{label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
};
