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

const MOBILE_SIGNAL_NODES = [
  { label: 'SMARTPHONE', sub: 'APP // TX CMD', link: 'BLUETOOTH' },
  { label: 'HC-05 MODULE', sub: '2.4 GHZ SERIAL', link: 'UART // TX / RX' },
  { label: 'ARDUINO', sub: 'MCU // C++ CORE', link: 'GPIO // 5V CTRL', featured: true },
  { label: 'RELAY', sub: 'ISOLATION SWITCH', link: 'SWITCHED PWR LINE' },
  { label: 'AC/DC LIGHT', sub: 'LOAD // OUTPUT', link: null, load: true },
];

const SchematicSvg = ({ uid, className = 'w-full h-full block', style }) => {
  const gridMinorId = `wld-grid-minor-${uid}`;
  const gridMajorId = `wld-grid-major-${uid}`;
  const glowBlueId = `wld-glow-blue-${uid}`;
  const glowSoftId = `wld-glow-soft-${uid}`;
  const arrowBlueId = `wld-arrow-blue-${uid}`;
  const radialBgId = `wld-radial-${uid}`;

  return (
    <svg
      viewBox="0 0 560 320"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Hardware block diagram showing signal flow from Smartphone via Bluetooth to HC-05 Module, to Arduino, to Relay, to AC/DC Light"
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

          <radialGradient id={radialBgId} cx="52%" cy="48%" r="58%">
            <stop offset="0%" stopColor="rgba(0, 85, 255, 0.18)" />
            <stop offset="60%" stopColor="rgba(9, 12, 20, 0.06)" />
            <stop offset="100%" stopColor="rgba(5, 6, 10, 0.45)" />
          </radialGradient>

          <filter id={glowBlueId} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id={glowSoftId} x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="5" result="blur" />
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

          <style>{`
            @keyframes wld-pulse {
              0%, 100% { opacity: 0.95; }
              50% { opacity: 0.4; }
            }
            .wld-pulse-dot {
              animation: wld-pulse 2.2s ease-in-out infinite;
            }
            @media (prefers-reduced-motion: reduce) {
              .wld-pulse-dot {
                animation: none !important;
              }
            }
          `}</style>
        </defs>

        {/* Background Grid & Subtle Ambient Glow */}
        <rect x="0" y="0" width="560" height="320" fill={`url(#${gridMajorId})`} />
        <rect x="0" y="0" width="560" height="320" fill={`url(#${radialBgId})`} />

        {/* Subtle Inner Schematic Frame */}
        <rect
          x="14"
          y="14"
          width="532"
          height="292"
          fill="none"
          stroke="rgba(255, 255, 255, 0.06)"
          strokeWidth="1"
        />

        {/* Top Telemetry Strip */}
        <text
          x="28"
          y="33"
          fill="rgba(161, 161, 170, 0.85)"
          fontSize="8.5"
          fontWeight="600"
          letterSpacing="1.4"
        >
          FIG.01 // HARDWARE_SIGNAL_FLOW
        </text>
        <g transform="translate(462, 26)">
          <rect
            x="0"
            y="1"
            width="5"
            height="5"
            fill="#3B82F6"
            filter={`url(#${glowBlueId})`}
            className="wld-pulse-dot"
          />
          <text
            x="10"
            y="7"
            fill="rgba(96, 165, 250, 0.95)"
            fontSize="8.2"
            fontWeight="700"
            letterSpacing="1.2"
          >
            ACTIVE
          </text>
        </g>
        <line
          x1="28"
          y1="42"
          x2="532"
          y2="42"
          stroke="rgba(59, 130, 246, 0.2)"
          strokeWidth="1"
        />

        {/* ================= CONNECTORS (rendered behind nodes) ================= */}

        {/* 1. SMARTPHONE -> HC-05 (Bluetooth Wireless Link) */}
        <g filter={`url(#${glowBlueId})`}>
          <line
            x1="152"
            y1="102"
            x2="213"
            y2="102"
            stroke="#3B82F6"
            strokeWidth="1.5"
            strokeLinejoin="miter"
            markerEnd={`url(#${arrowBlueId})`}
          />
          <rect x="150" y="100" width="4" height="4" fill="#3B82F6" />
          {/* Minimal wireless wave arcs */}
          <g transform="translate(184, 83)" fill="none" stroke="#93C5FD" strokeWidth="1.15">
            <path d="M -5 -3 A 7 7 0 0 1 -5 3" strokeOpacity="0.6" />
            <path d="M 5 -3 A 7 7 0 0 0 5 3" strokeOpacity="0.6" />
            <path d="M -9 -6 A 12 12 0 0 1 -9 6" strokeOpacity="0.35" />
            <path d="M 9 -6 A 12 12 0 0 0 9 6" strokeOpacity="0.35" />
            {/* Minimal geometric Bluetooth glyph */}
            <path
              d="M 0 -5.5 V 5.5 L 3.4 2.7 L -3 -2.6 M 0 -5.5 L 3.4 -2.7 L -3 2.6"
              stroke="#E2E8F0"
              strokeWidth="1.1"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
          </g>
        </g>
        <text
          x="185"
          y="119"
          textAnchor="middle"
          fill="#93C5FD"
          fontSize="7.4"
          fontWeight="700"
          letterSpacing="0.8"
        >
          BLUETOOTH
        </text>

        {/* 2. HC-05 -> ARDUINO (UART Wired Link) */}
        <g filter={`url(#${glowBlueId})`}>
          <line
            x1="342"
            y1="102"
            x2="403"
            y2="102"
            stroke="#3B82F6"
            strokeWidth="1.5"
            strokeLinejoin="miter"
            markerEnd={`url(#${arrowBlueId})`}
          />
          <rect x="340" y="100" width="4" height="4" fill="#3B82F6" />
        </g>
        <text
          x="373"
          y="93"
          textAnchor="middle"
          fill="rgba(226, 232, 240, 0.9)"
          fontSize="7.4"
          fontWeight="700"
          letterSpacing="1"
        >
          UART
        </text>
        <text
          x="373"
          y="117"
          textAnchor="middle"
          fill="rgba(161, 161, 170, 0.75)"
          fontSize="6.6"
          letterSpacing="0.8"
        >
          TX / RX
        </text>

        {/* 3. ARDUINO -> RELAY (Routed PCB-Style Control Bus) */}
        <g filter={`url(#${glowBlueId})`}>
          <path
            d="M 470 140 V 167 H 100 V 231 H 143"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="1.5"
            strokeLinejoin="miter"
            markerEnd={`url(#${arrowBlueId})`}
          />
          {/* Junction node dots */}
          <rect x="468" y="138" width="4" height="4" fill="#E2E8F0" />
          <rect x="468" y="165" width="4" height="4" fill="#3B82F6" />
          <rect x="98" y="165" width="4" height="4" fill="#3B82F6" />
          <rect x="98" y="229" width="4" height="4" fill="#3B82F6" />
        </g>
        {/* Mask pill for bus label */}
        <rect
          x="236"
          y="159"
          width="102"
          height="16"
          fill="rgba(9, 12, 20, 0.96)"
          stroke="rgba(59, 130, 246, 0.35)"
          strokeWidth="0.9"
        />
        <text
          x="287"
          y="170"
          textAnchor="middle"
          fill="#93C5FD"
          fontSize="7.2"
          fontWeight="600"
          letterSpacing="1"
        >
          GPIO // 5V CTRL
        </text>

        {/* 4. RELAY -> AC/DC LIGHT (Switched Load Output) */}
        <g filter={`url(#${glowBlueId})`}>
          <line
            x1="292"
            y1="231"
            x2="375"
            y2="231"
            stroke="#3B82F6"
            strokeWidth="1.5"
            strokeLinejoin="miter"
            markerEnd={`url(#${arrowBlueId})`}
          />
          <rect x="290" y="229" width="4" height="4" fill="#3B82F6" />
        </g>
        <text
          x="334"
          y="221"
          textAnchor="middle"
          fill="rgba(226, 232, 240, 0.92)"
          fontSize="7.4"
          fontWeight="700"
          letterSpacing="0.9"
        >
          SWITCHED
        </text>
        <text
          x="334"
          y="246"
          textAnchor="middle"
          fill="rgba(96, 165, 250, 0.85)"
          fontSize="6.6"
          letterSpacing="0.9"
        >
          PWR LINE
        </text>

        {/* ================= HARDWARE NODES ================= */}

        {/* NODE 1: SMARTPHONE */}
        <g transform="translate(28, 64)">
          <rect x="0" y="0" width="124" height="76" {...NODE_STYLE} />
          <CornerTicks x={0} y={0} w={124} h={76} />
          {/* Minimal phone icon */}
          <g transform="translate(52, 11)">
            <rect x="0" y="0" width="20" height="30" fill="rgba(0, 85, 255, 0.14)" stroke="#E2E8F0" strokeWidth="1.2" />
            <line x1="6" y1="3.5" x2="14" y2="3.5" stroke="#60A5FA" strokeWidth="1" />
            <rect x="3" y="6.5" width="14" height="16" fill="rgba(59, 130, 246, 0.2)" stroke="rgba(96, 165, 250, 0.65)" strokeWidth="0.8" />
            <rect x="8.5" y="25.5" width="3" height="2" fill="#E2E8F0" />
          </g>
          <text
            x="62"
            y="56"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9.5"
            fontWeight="700"
            letterSpacing="0.8"
          >
            SMARTPHONE
          </text>
          <text
            x="62"
            y="67.5"
            textAnchor="middle"
            fill="rgba(161, 161, 170, 0.85)"
            fontSize="6.7"
            letterSpacing="0.9"
          >
            APP // TX CMD
          </text>
        </g>

        {/* NODE 2: HC-05 MODULE */}
        <g transform="translate(218, 64)">
          <rect x="0" y="0" width="124" height="76" {...NODE_STYLE} />
          <CornerTicks x={0} y={0} w={124} h={76} />
          {/* Minimal RF transceiver / PCB antenna icon */}
          <g transform="translate(44, 13)">
            <rect x="0" y="0" width="36" height="24" fill="rgba(0, 85, 255, 0.14)" stroke="#E2E8F0" strokeWidth="1.2" />
            {/* Meander antenna trace */}
            <path
              d="M 5 18 V 6 H 9 V 15 H 13 V 6 H 17 V 18"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="1.2"
              strokeLinecap="square"
            />
            {/* Chip die */}
            <rect x="22" y="7" width="10" height="10" fill="rgba(59, 130, 246, 0.3)" stroke="#93C5FD" strokeWidth="0.9" />
            {/* Pin leads */}
            <line x1="8" y1="24" x2="8" y2="28" stroke="#E2E8F0" strokeWidth="1.2" />
            <line x1="15" y1="24" x2="15" y2="28" stroke="#E2E8F0" strokeWidth="1.2" />
            <line x1="22" y1="24" x2="22" y2="28" stroke="#E2E8F0" strokeWidth="1.2" />
            <line x1="29" y1="24" x2="29" y2="28" stroke="#E2E8F0" strokeWidth="1.2" />
          </g>
          <text
            x="62"
            y="56"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9.3"
            fontWeight="700"
            letterSpacing="0.7"
          >
            HC-05 MODULE
          </text>
          <text
            x="62"
            y="67.5"
            textAnchor="middle"
            fill="rgba(161, 161, 170, 0.85)"
            fontSize="6.7"
            letterSpacing="0.9"
          >
            2.4 GHZ SERIAL
          </text>
        </g>

        {/* NODE 3: ARDUINO */}
        <g transform="translate(408, 64)">
          <rect
            x="0"
            y="0"
            width="124"
            height="76"
            fill="rgba(0, 85, 255, 0.1)"
            stroke="#3B82F6"
            strokeWidth="1.4"
          />
          <CornerTicks x={0} y={0} w={124} h={76} s={6} color="#60A5FA" />
          {/* Minimal MCU IC package icon */}
          <g transform="translate(46, 11)">
            {/* Side pins */}
            <path
              d="M -4 7 H 0 M -4 13 H 0 M -4 19 H 0 M 32 7 H 36 M 32 13 H 36 M 32 19 H 36"
              stroke="#60A5FA"
              strokeWidth="1.2"
            />
            {/* Top/bottom pins */}
            <path
              d="M 8 -3 V 1 M 16 -3 V 1 M 24 -3 V 1 M 8 25 V 29 M 16 25 V 29 M 24 25 V 29"
              stroke="#60A5FA"
              strokeWidth="1.2"
            />
            <rect x="0" y="1" width="32" height="24" fill="rgba(13, 17, 26, 0.9)" stroke="#E2E8F0" strokeWidth="1.2" />
            <rect x="8" y="7" width="16" height="12" fill="rgba(0, 85, 255, 0.3)" stroke="#60A5FA" strokeWidth="1" />
            <rect x="3" y="4" width="2.5" height="2.5" fill="#60A5FA" />
          </g>
          <text
            x="62"
            y="56"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9.5"
            fontWeight="700"
            letterSpacing="0.9"
          >
            ARDUINO
          </text>
          <text
            x="62"
            y="67.5"
            textAnchor="middle"
            fill="rgba(147, 197, 253, 0.9)"
            fontSize="6.7"
            letterSpacing="0.9"
          >
            MCU // C++ CORE
          </text>
        </g>

        {/* NODE 4: RELAY */}
        <g transform="translate(148, 193)">
          <rect x="0" y="0" width="142" height="76" {...NODE_STYLE} />
          <CornerTicks x={0} y={0} w={142} h={76} />
          {/* Minimal electromagnetic relay schematic icon */}
          <g transform="translate(38, 13)">
            {/* Coil box on left */}
            <rect x="0" y="4" width="18" height="20" fill="rgba(0, 85, 255, 0.16)" stroke="#60A5FA" strokeWidth="1.1" />
            <path d="M 3 9 H 15 M 3 14 H 15 M 3 19 H 15" stroke="#93C5FD" strokeWidth="0.9" />
            {/* Magnetic coupling dashed line */}
            <line x1="20" y1="14" x2="36" y2="14" stroke="rgba(96, 165, 250, 0.7)" strokeWidth="1" strokeDasharray="2.5 2.5" />
            {/* Switch contacts on right */}
            <line x1="34" y1="22" x2="42" y2="22" stroke="#E2E8F0" strokeWidth="1.2" />
            <line x1="56" y1="22" x2="66" y2="22" stroke="#E2E8F0" strokeWidth="1.2" />
            <line x1="42" y1="22" x2="55" y2="10" stroke="#60A5FA" strokeWidth="1.6" filter={`url(#${glowBlueId})`} />
            <rect x="40.5" y="20.5" width="3.5" height="3.5" fill="#E2E8F0" />
            <rect x="54.5" y="20.5" width="3.5" height="3.5" fill="#E2E8F0" />
          </g>
          <text
            x="71"
            y="56"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9.5"
            fontWeight="700"
            letterSpacing="1"
          >
            RELAY
          </text>
          <text
            x="71"
            y="67.5"
            textAnchor="middle"
            fill="rgba(161, 161, 170, 0.85)"
            fontSize="6.7"
            letterSpacing="0.9"
          >
            ISOLATION SWITCH
          </text>
        </g>

        {/* NODE 5: AC/DC LIGHT */}
        <g transform="translate(380, 193)">
          <rect
            x="0"
            y="0"
            width="152"
            height="76"
            fill="rgba(13, 17, 26, 0.88)"
            stroke="rgba(226, 232, 240, 0.55)"
            strokeWidth="1.2"
          />
          <CornerTicks x={0} y={0} w={152} h={76} color="#E2E8F0" />
          {/* Minimal brutalist luminaire / bulb icon with electric-blue glow */}
          <g transform="translate(76, 25)">
            <circle
              cx="0"
              cy="0"
              r="11"
              fill="rgba(59, 130, 246, 0.16)"
              stroke="#E2E8F0"
              strokeWidth="1.25"
              filter={`url(#${glowSoftId})`}
            />
            {/* Filament / X schematic lamp symbol */}
            <path
              d="M -5.5 -5.5 L 5.5 5.5 M 5.5 -5.5 L -5.5 5.5"
              stroke="#60A5FA"
              strokeWidth="1.25"
            />
            {/* Crisp light rays */}
            <path
              d="M 0 -17 V -13.5 M 12 -12 L 9.5 -9.5 M -12 -12 L -9.5 -9.5 M 17 0 H 13.5 M -17 0 H -13.5"
              stroke="#93C5FD"
              strokeWidth="1.1"
              filter={`url(#${glowBlueId})`}
            />
            {/* Base */}
            <line x1="-5" y1="14" x2="5" y2="14" stroke="#E2E8F0" strokeWidth="1.2" />
          </g>
          <text
            x="76"
            y="56"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9.5"
            fontWeight="700"
            letterSpacing="0.9"
          >
            AC/DC LIGHT
          </text>
          <text
            x="76"
            y="67.5"
            textAnchor="middle"
            fill="rgba(161, 161, 170, 0.85)"
            fontSize="6.7"
            letterSpacing="0.9"
          >
            LOAD // OUTPUT
          </text>
        </g>

        {/* Bottom Micro-Legend Bar */}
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
          RF &gt; UART &gt; GPIO &gt; LOAD
        </text>
        <text
          x="532"
          y="296"
          textAnchor="end"
          fill="rgba(96, 165, 250, 0.82)"
          fontSize="7.4"
          letterSpacing="0.9"
        >
          5V LOGIC // ISOLATED RELAY
        </text>
      </svg>
  );
};

export const WirelessLightDiagram = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const uid = useId().replace(/:/g, '');
  const handleClose = useCallback(() => setIsExpanded(false), []);

  return (
    <>
      {/* Mobile compact vertical signal flow (< sm) with tap-to-expand fullscreen schematic */}
      <button
        type="button"
        onClick={() => setIsExpanded(true)}
        aria-haspopup="dialog"
        aria-label="Expand hardware signal flow schematic"
        className="sm:hidden w-full text-left p-4 flex flex-col gap-3 relative select-none cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue-glow"
        style={{
          backgroundColor: 'rgba(8, 10, 16, 0.92)',
          backgroundImage:
            'linear-gradient(135deg, rgba(0, 85, 255, 0.1) 0%, transparent 48%, rgba(59, 130, 246, 0.07) 100%)',
        }}
      >
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-electric-blue-glow/20 font-code-sm text-[10px] uppercase tracking-[0.12em]">
          <span className="text-dark-secondary">FIG.01 // SIGNAL_FLOW</span>
          <span className="inline-flex items-center gap-1.5 text-electric-blue-glow font-bold">
            <span className="w-1.5 h-1.5 bg-electric-blue-glow animate-pulse motion-reduce:animate-none" aria-hidden="true" />
            EXPAND
          </span>
        </div>

        <ol className="flex flex-col items-stretch w-full">
          {MOBILE_SIGNAL_NODES.map((node) => (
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
          <span>TAP FOR FULL SCHEMATIC</span>
          <span className="text-electric-blue-glow">5V // RELAY</span>
        </div>
      </button>

      {/* Tablet/Desktop full horizontal SVG diagram (>= sm) */}
      <button
        type="button"
        onClick={() => setIsExpanded(true)}
        aria-haspopup="dialog"
        aria-label="Expand hardware signal flow schematic"
        className="hidden sm:flex w-full h-full items-center justify-center relative select-none p-0 border-0 cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue-glow"
        style={{
          backgroundColor: 'rgba(8, 10, 16, 0.92)',
          backgroundImage:
            'linear-gradient(135deg, rgba(0, 85, 255, 0.08) 0%, transparent 45%, rgba(59, 130, 246, 0.06) 100%)',
        }}
      >
        <SchematicSvg uid={`${uid}-inline`} />
      </button>

      {/* Fullscreen viewport-fitted schematic lightbox (shared across mobile & desktop) */}
      <MediaLightbox
        isOpen={isExpanded}
        onClose={handleClose}
        ariaLabel="FIG.01 // HARDWARE_SIGNAL_FLOW"
      >
        <SchematicSvg
          uid={`${uid}-modal`}
          className="block w-full max-w-[92vw] max-h-[88svh] h-auto"
          style={{ maxWidth: 'min(92vw, calc(88svh * 1.75))' }}
        />
      </MediaLightbox>
    </>
  );
};
