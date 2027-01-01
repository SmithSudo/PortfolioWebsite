import React, { useCallback, useId, useState } from 'react';
import { MediaLightbox } from './MediaLightbox';

const NODE_STYLE = {
  fill: 'rgba(13, 17, 26, 0.88)',
  stroke: 'rgba(59, 130, 246, 0.55)',
  strokeWidth: 1.2,
};

const CornerTicks = ({ x, y, w, h, s = 5, color = '#3B82F6' }) => (
  <g stroke={color} strokeWidth="1.5" fill="none">
    <path d={`M ${x} ${y + s} V ${y} H ${x + s}`} />
    <path d={`M ${x + w - s} ${y} H ${x + w} V ${y + s}`} />
    <path d={`M ${x} ${y + h - s} V ${y + h} H ${x + s}`} />
    <path d={`M ${x + w - s} ${y + h} H ${x + w} V ${y + h - s}`} />
  </g>
);

const MOBILE_NODES = [
  { label: 'REACT UI', sub: 'TASK TABLE & TIMER', link: 'INVOKE' },
  { label: 'TAURI IPC', sub: 'COMMAND BRIDGE', link: 'COMMANDS' },
  { label: 'RUST BACKEND', sub: 'STATE & QUERIES', link: 'QUERIES', featured: true },
  { label: 'SQLITE', sub: 'LOCAL DATABASE', link: null, load: true },
];

export const TrackArchitectureSvg = ({ uid: uidProp, className = 'w-full h-full block', style }) => {
  const generatedUid = useId().replace(/:/g, '');
  const uid = uidProp || generatedUid;
  const gridMinorId = `tad-grid-minor-${uid}`;
  const gridMajorId = `tad-grid-major-${uid}`;
  const glowBlueId = `tad-glow-blue-${uid}`;
  const arrowBlueId = `tad-arrow-blue-${uid}`;
  const radialBgId = `tad-radial-${uid}`;

  return (
    <svg
      viewBox="0 0 560 320"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="System overview diagram showing React UI communicating through Tauri IPC to the Rust backend and SQLite local database"
      className={className}
      style={{
        fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
        ...style,
      }}
    >
      <defs>
        <pattern id={gridMinorId} width="16" height="16" patternUnits="userSpaceOnUse">
          <path
            d="M 16 0 L 0 0 0 16"
            fill="none"
            stroke="rgba(148, 163, 184, 0.07)"
            strokeWidth="0.75"
          />
        </pattern>
        <pattern id={gridMajorId} width="64" height="64" patternUnits="userSpaceOnUse">
          <rect width="64" height="64" fill={`url(#${gridMinorId})`} />
          <path
            d="M 64 0 L 0 0 0 64"
            fill="none"
            stroke="rgba(59, 130, 246, 0.13)"
            strokeWidth="0.85"
          />
        </pattern>

        <radialGradient id={radialBgId} cx="50%" cy="50%" r="58%">
          <stop offset="0%" stopColor="rgba(0, 85, 255, 0.16)" />
          <stop offset="60%" stopColor="rgba(9, 12, 20, 0.06)" />
          <stop offset="100%" stopColor="rgba(5, 6, 10, 0.45)" />
        </radialGradient>

        <filter
          id={glowBlueId}
          filterUnits="userSpaceOnUse"
          x="-40"
          y="-40"
          width="640"
          height="400"
        >
          <feGaussianBlur stdDeviation="2.6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <marker
          id={arrowBlueId}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="6.5"
          markerHeight="6.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.2 L 9 5 L 0 8.8 L 2 5 Z" fill="#60A5FA" />
        </marker>
      </defs>

      <rect x="0" y="0" width="560" height="320" fill={`url(#${gridMajorId})`} />
      <rect x="0" y="0" width="560" height="320" fill={`url(#${radialBgId})`} />

      <rect
        x="14"
        y="14"
        width="532"
        height="292"
        fill="none"
        stroke="rgba(255, 255, 255, 0.06)"
        strokeWidth="1"
      />

      {/* Top header */}
      <text
        x="28"
        y="33"
        fill="rgba(161, 161, 170, 0.85)"
        fontSize="8.5"
        fontWeight="600"
        letterSpacing="1.4"
      >
        FIG.02 // SYSTEM_OVERVIEW
      </text>
      <text
        x="532"
        y="33"
        textAnchor="end"
        fill="rgba(96, 165, 250, 0.9)"
        fontSize="8.2"
        fontWeight="700"
        letterSpacing="1.2"
      >
        MACOS
      </text>
      <line
        x1="28"
        y1="42"
        x2="532"
        y2="42"
        stroke="rgba(59, 130, 246, 0.2)"
        strokeWidth="1"
      />

      {/* Connectors */}
      <g filter={`url(#${glowBlueId})`}>
        <line
          x1="230"
          y1="106"
          x2="326"
          y2="106"
          stroke="#3B82F6"
          strokeWidth="1.5"
          strokeLinejoin="miter"
          markerEnd={`url(#${arrowBlueId})`}
        />
        <rect x="227" y="104" width="4" height="4" fill="#3B82F6" />
      </g>
      <text
        x="280"
        y="97"
        textAnchor="middle"
        fill="rgba(226, 232, 240, 0.9)"
        fontSize="7.4"
        fontWeight="700"
        letterSpacing="1"
      >
        INVOKE
      </text>

      <g filter={`url(#${glowBlueId})`}>
        <path
          d="M 418 144 V 168 H 142 V 187"
          fill="none"
          stroke="#3B82F6"
          strokeWidth="1.5"
          strokeLinejoin="miter"
          markerEnd={`url(#${arrowBlueId})`}
        />
        <rect x="416" y="142" width="4" height="4" fill="#E2E8F0" />
        <rect x="416" y="166" width="4" height="4" fill="#3B82F6" />
        <rect x="140" y="166" width="4" height="4" fill="#3B82F6" />
      </g>
      <rect
        x="238"
        y="160"
        width="84"
        height="16"
        fill="rgba(9, 12, 20, 0.96)"
        stroke="rgba(59, 130, 246, 0.35)"
        strokeWidth="0.9"
      />
      <text
        x="280"
        y="171"
        textAnchor="middle"
        fill="#93C5FD"
        fontSize="7.2"
        fontWeight="600"
        letterSpacing="1"
      >
        COMMANDS
      </text>

      <g filter={`url(#${glowBlueId})`}>
        <line
          x1="230"
          y1="230"
          x2="326"
          y2="230"
          stroke="#3B82F6"
          strokeWidth="1.5"
          strokeLinejoin="miter"
          markerEnd={`url(#${arrowBlueId})`}
        />
        <rect x="227" y="228" width="4" height="4" fill="#3B82F6" />
      </g>
      <text
        x="280"
        y="221"
        textAnchor="middle"
        fill="rgba(226, 232, 240, 0.92)"
        fontSize="7.4"
        fontWeight="700"
        letterSpacing="1"
      >
        QUERIES
      </text>

      {/* Node 1: REACT UI */}
      <g transform="translate(56, 68)">
        <rect x="0" y="0" width="172" height="76" {...NODE_STYLE} />
        <CornerTicks x={0} y={0} w={172} h={76} />
        <g transform="translate(66, 13)">
          <rect x="0" y="0" width="40" height="27" fill="rgba(0, 85, 255, 0.14)" stroke="#E2E8F0" strokeWidth="1.2" />
          <line x1="0" y1="6.5" x2="40" y2="6.5" stroke="#60A5FA" strokeWidth="1" />
          <rect x="3" y="2.3" width="2.2" height="2.2" fill="#60A5FA" />
          <rect x="7" y="2.3" width="2.2" height="2.2" fill="#93C5FD" />
          <rect x="11" y="2.3" width="2.2" height="2.2" fill="rgba(226, 232, 240, 0.55)" />
          <rect x="3.5" y="10" width="10" height="6" fill="rgba(59, 130, 246, 0.25)" stroke="rgba(96, 165, 250, 0.7)" strokeWidth="0.7" />
          <rect x="15.5" y="10" width="10" height="6" fill="rgba(59, 130, 246, 0.15)" stroke="rgba(96, 165, 250, 0.55)" strokeWidth="0.7" />
          <rect x="27.5" y="10" width="9" height="6" fill="rgba(59, 130, 246, 0.15)" stroke="rgba(96, 165, 250, 0.55)" strokeWidth="0.7" />
          <line x1="3.5" y1="19.5" x2="36.5" y2="19.5" stroke="rgba(226, 232, 240, 0.65)" strokeWidth="1" />
          <line x1="3.5" y1="23" x2="28" y2="23" stroke="rgba(147, 197, 253, 0.55)" strokeWidth="1" />
        </g>
        <text
          x="86"
          y="56"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="9.5"
          fontWeight="700"
          letterSpacing="0.9"
        >
          REACT UI
        </text>
        <text
          x="86"
          y="67.5"
          textAnchor="middle"
          fill="rgba(161, 161, 170, 0.85)"
          fontSize="7"
          letterSpacing="0.8"
        >
          TASK TABLE &amp; TIMER
        </text>
      </g>

      {/* Node 2: TAURI IPC */}
      <g transform="translate(332, 68)">
        <rect x="0" y="0" width="172" height="76" {...NODE_STYLE} />
        <CornerTicks x={0} y={0} w={172} h={76} />
        <g transform="translate(68, 13)">
          <rect x="0" y="0" width="8" height="27" fill="rgba(0, 85, 255, 0.16)" stroke="#E2E8F0" strokeWidth="1.2" />
          <rect x="28" y="0" width="8" height="27" fill="rgba(0, 85, 255, 0.16)" stroke="#E2E8F0" strokeWidth="1.2" />
          <line x1="10" y1="9" x2="24.5" y2="9" stroke="#60A5FA" strokeWidth="1.3" />
          <path d="M 22 6 L 26 9 L 22 12" fill="none" stroke="#60A5FA" strokeWidth="1.2" strokeLinejoin="miter" />
          <line x1="26" y1="18" x2="11.5" y2="18" stroke="#93C5FD" strokeWidth="1.3" />
          <path d="M 14 15 L 10 18 L 14 21" fill="none" stroke="#93C5FD" strokeWidth="1.2" strokeLinejoin="miter" />
          <rect x="2.5" y="12" width="3" height="3" fill="#60A5FA" />
          <rect x="30.5" y="12" width="3" height="3" fill="#60A5FA" />
        </g>
        <text
          x="86"
          y="56"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="9.5"
          fontWeight="700"
          letterSpacing="0.9"
        >
          TAURI IPC
        </text>
        <text
          x="86"
          y="67.5"
          textAnchor="middle"
          fill="rgba(161, 161, 170, 0.85)"
          fontSize="7"
          letterSpacing="0.8"
        >
          COMMAND BRIDGE
        </text>
      </g>

      {/* Node 3: RUST BACKEND */}
      <g transform="translate(56, 192)">
        <rect
          x="0"
          y="0"
          width="172"
          height="76"
          fill="rgba(0, 85, 255, 0.1)"
          stroke="#3B82F6"
          strokeWidth="1.4"
        />
        <CornerTicks x={0} y={0} w={172} h={76} s={6} color="#60A5FA" />
        <g transform="translate(70, 12)">
          <path
            d="M -4 7 H 0 M -4 13 H 0 M -4 19 H 0 M 32 7 H 36 M 32 13 H 36 M 32 19 H 36"
            stroke="#60A5FA"
            strokeWidth="1.2"
          />
          <path
            d="M 8 -3 V 1 M 16 -3 V 1 M 24 -3 V 1 M 8 25 V 29 M 16 25 V 29 M 24 25 V 29"
            stroke="#60A5FA"
            strokeWidth="1.2"
          />
          <rect x="0" y="1" width="32" height="24" fill="rgba(13, 17, 26, 0.9)" stroke="#E2E8F0" strokeWidth="1.2" />
          <rect x="7" y="6" width="18" height="14" fill="rgba(0, 85, 255, 0.3)" stroke="#60A5FA" strokeWidth="1" />
          <rect x="3" y="4" width="2.2" height="2.2" fill="#60A5FA" />
        </g>
        <text
          x="86"
          y="56"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="9.5"
          fontWeight="700"
          letterSpacing="0.9"
        >
          RUST BACKEND
        </text>
        <text
          x="86"
          y="67.5"
          textAnchor="middle"
          fill="rgba(147, 197, 253, 0.9)"
          fontSize="7"
          letterSpacing="0.8"
        >
          STATE &amp; QUERIES
        </text>
      </g>

      {/* Node 4: SQLITE */}
      <g transform="translate(332, 192)">
        <rect
          x="0"
          y="0"
          width="172"
          height="76"
          fill="rgba(13, 17, 26, 0.88)"
          stroke="rgba(226, 232, 240, 0.55)"
          strokeWidth="1.2"
        />
        <CornerTicks x={0} y={0} w={172} h={76} color="#E2E8F0" />
        <g transform="translate(64, 13)">
          <rect x="0" y="0" width="44" height="7" fill="rgba(0, 85, 255, 0.2)" stroke="#E2E8F0" strokeWidth="1.15" />
          <rect x="0" y="10" width="44" height="7" fill="rgba(0, 85, 255, 0.14)" stroke="#60A5FA" strokeWidth="1.15" />
          <rect x="0" y="20" width="44" height="7" fill="rgba(0, 85, 255, 0.14)" stroke="#E2E8F0" strokeWidth="1.15" />
          <rect x="4" y="2.5" width="4" height="2" fill="#60A5FA" />
          <rect x="4" y="12.5" width="4" height="2" fill="#93C5FD" />
          <rect x="4" y="22.5" width="4" height="2" fill="#60A5FA" />
          <line x1="12" y1="3.5" x2="39" y2="3.5" stroke="rgba(226, 232, 240, 0.4)" strokeWidth="0.9" />
          <line x1="12" y1="13.5" x2="34" y2="13.5" stroke="rgba(147, 197, 253, 0.5)" strokeWidth="0.9" />
          <line x1="12" y1="23.5" x2="39" y2="23.5" stroke="rgba(226, 232, 240, 0.4)" strokeWidth="0.9" />
        </g>
        <text
          x="86"
          y="56"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="9.5"
          fontWeight="700"
          letterSpacing="0.9"
        >
          SQLITE
        </text>
        <text
          x="86"
          y="67.5"
          textAnchor="middle"
          fill="rgba(161, 161, 170, 0.85)"
          fontSize="7"
          letterSpacing="0.8"
        >
          LOCAL DATABASE
        </text>
      </g>

      {/* Bottom legend */}
      <line
        x1="28"
        y1="283"
        x2="532"
        y2="283"
        stroke="rgba(255, 255, 255, 0.08)"
        strokeWidth="1"
      />
      <text
        x="28"
        y="296"
        fill="rgba(161, 161, 170, 0.72)"
        fontSize="7.4"
        letterSpacing="0.9"
      >
        UI &gt; IPC &gt; RUST &gt; SQLITE
      </text>
      <text
        x="532"
        y="296"
        textAnchor="end"
        fill="rgba(96, 165, 250, 0.82)"
        fontSize="7.4"
        letterSpacing="0.9"
      >
        LOCAL SQLITE STORE
      </text>
    </svg>
  );
};

export const TrackArchitectureDiagram = ({ onExpand }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const uid = useId().replace(/:/g, '');
  const handleClose = useCallback(() => setIsExpanded(false), []);
  const handleOpen = useCallback(() => {
    if (onExpand) {
      onExpand();
    } else {
      setIsExpanded(true);
    }
  }, [onExpand]);

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        aria-haspopup="dialog"
        aria-label="Expand Track system overview diagram"
        className="sm:hidden w-full text-left p-4 flex flex-col gap-3 relative select-none cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue-glow"
        style={{
          backgroundColor: 'rgba(8, 10, 16, 0.92)',
          backgroundImage:
            'linear-gradient(135deg, rgba(0, 85, 255, 0.1) 0%, transparent 48%, rgba(59, 130, 246, 0.07) 100%)',
        }}
      >
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-electric-blue-glow/20 font-code-sm text-[10px] uppercase tracking-[0.12em]">
          <span className="text-dark-secondary">FIG.02 // SYSTEM_OVERVIEW</span>
          <span className="text-electric-blue-glow font-bold">EXPAND</span>
        </div>

        <ol className="flex flex-col items-stretch w-full">
          {MOBILE_NODES.map((node) => (
            <li key={node.label} className="flex flex-col items-center">
              <div
                className={`w-full px-3 py-2 flex items-center justify-between gap-2 border ${
                  node.featured
                    ? 'border-electric-blue-glow bg-electric-blue/15'
                    : node.load
                      ? 'border-dark-on-surface/50 bg-dark-surface-container/90'
                      : 'border-electric-blue-glow/45 bg-dark-surface-container/85'
                }`}
              >
                <span className="font-label-bold text-[11px] uppercase tracking-[0.08em] text-dark-on-surface">
                  {node.label}
                </span>
                <span className="font-code-sm text-[10px] uppercase tracking-[0.06em] text-dark-secondary">
                  {node.sub}
                </span>
              </div>
              {node.link ? (
                <div className="flex items-center gap-2 py-1 text-electric-blue-glow font-code-sm text-[9.5px] uppercase tracking-[0.1em]" aria-hidden="true">
                  <span>↓</span>
                  <span>{node.link}</span>
                </div>
              ) : null}
            </li>
          ))}
        </ol>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-dark-on-surface/10 font-code-sm text-[10px] text-dark-secondary">
          <span>TAP FOR FULL DIAGRAM</span>
          <span className="text-electric-blue-glow">LOCAL SQLITE STORE</span>
        </div>
      </button>

      <button
        type="button"
        onClick={handleOpen}
        aria-haspopup="dialog"
        aria-label="Expand Track system overview diagram"
        className="hidden sm:flex w-full h-full items-center justify-center relative select-none p-0 border-0 cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue-glow"
        style={{
          backgroundColor: 'rgba(8, 10, 16, 0.92)',
          backgroundImage:
            'linear-gradient(135deg, rgba(0, 85, 255, 0.08) 0%, transparent 45%, rgba(59, 130, 246, 0.06) 100%)',
        }}
      >
        <TrackArchitectureSvg uid={`${uid}-inline`} />
      </button>

      {!onExpand && (
        <MediaLightbox
          isOpen={isExpanded}
          onClose={handleClose}
          ariaLabel="FIG.02 // SYSTEM_OVERVIEW"
        >
          <TrackArchitectureSvg
            uid={`${uid}-modal`}
            className="block h-auto"
            style={{
              width: 'min(92vw, calc(88svh * 1.75))',
              maxWidth: '92vw',
              maxHeight: '88svh',
            }}
          />
        </MediaLightbox>
      )}
    </>
  );
};
