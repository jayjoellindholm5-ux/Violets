import React from 'react';

interface FloralBloomTransitionProps {
  active: boolean;
}

type FlowerKind =
  | 'peony-ivory'
  | 'peony-violet'
  | 'peony-mauve'
  | 'lily-cream'
  | 'lily-violet'
  | 'tulip-violet'
  | 'hydrangea-lavender'
  | 'plum-rosette';

interface PlacedFlower {
  id: string;
  kind: FlowerKind;
  x: number;
  y: number;
  scale: number;
  rot: number;
  soft?: boolean;
}

const FLOWER_TYPES: FlowerKind[] = [
  'peony-ivory',
  'peony-violet',
  'lily-cream',
  'hydrangea-lavender',
  'peony-mauve',
  'tulip-violet',
  'plum-rosette',
  'lily-violet',
];

// Deterministic golden-angle phyllotaxis packing so blooms fill from center to edges with zero gaps
const OUTER_BOUQUET: PlacedFlower[] = Array.from({ length: 92 }, (_, idx) => {
  const i = idx + 1;
  const angleRad = i * 2.3999632; // ~137.508deg golden angle
  const r = 58 * Math.sqrt(i);
  return {
    id: `ob-${idx}`,
    kind: FLOWER_TYPES[idx % FLOWER_TYPES.length],
    x: Number((Math.cos(angleRad) * r).toFixed(1)),
    y: Number((Math.sin(angleRad) * r).toFixed(1)),
    scale: Number((0.94 + ((idx * 17) % 11) * 0.06).toFixed(2)),
    rot: Math.round((idx * 47) % 360),
    soft: idx % 5 === 2,
  };
}).reverse(); // Render outer blooms behind inner ones for natural overlap depth

const CORE_BOUQUET: PlacedFlower[] = Array.from({ length: 22 }, (_, idx) => {
  const angleRad = idx * 2.3999632 + 0.6;
  const r = idx === 0 ? 0 : 45 * Math.sqrt(idx);
  const coreOrder: FlowerKind[] = [
    'peony-ivory',
    'peony-violet',
    'lily-cream',
    'hydrangea-lavender',
    'peony-mauve',
    'tulip-violet',
    'plum-rosette',
  ];
  return {
    id: `cb-${idx}`,
    kind: coreOrder[idx % coreOrder.length],
    x: Number((Math.cos(angleRad) * r).toFixed(1)),
    y: Number((Math.sin(angleRad) * r).toFixed(1)),
    scale: Number((0.92 + ((idx * 13) % 8) * 0.065).toFixed(2)),
    rot: Math.round((idx * 61) % 360),
  };
}).reverse();

const SharedFlowerDefs: React.FC<{ prefix: string }> = ({ prefix }) => (
  <defs>
    {/* Feathered Drop-Shadow Aura (zero harsh dark circle cutouts) */}
    <radialGradient id={`${prefix}-softShadow`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#260f47" stopOpacity="0.34" />
      <stop offset="55%" stopColor="#260f47" stopOpacity="0.14" />
      <stop offset="100%" stopColor="#260f47" stopOpacity="0" />
    </radialGradient>

    <radialGradient id={`${prefix}-hydrangeaAura`} cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#7948bd" stopOpacity="0.55" />
      <stop offset="65%" stopColor="#9d73de" stopOpacity="0.28" />
      <stop offset="100%" stopColor="#9d73de" stopOpacity="0" />
    </radialGradient>

    {/* Painterly Botanical Gradients */}
    <radialGradient id={`${prefix}-fbIvoryOuter`} cx="38%" cy="30%" r="72%">
      <stop offset="0%" stopColor="#fffdf9" />
      <stop offset="52%" stopColor="#f5e6d8" />
      <stop offset="100%" stopColor="#d1b4a0" />
    </radialGradient>
    <radialGradient id={`${prefix}-fbIvoryInner`} cx="45%" cy="35%" r="65%">
      <stop offset="0%" stopColor="#ffffff" />
      <stop offset="58%" stopColor="#faeee2" />
      <stop offset="100%" stopColor="#dfc2b0" />
    </radialGradient>

    <radialGradient id={`${prefix}-fbVioletOuter`} cx="38%" cy="30%" r="72%">
      <stop offset="0%" stopColor="#f5ebff" />
      <stop offset="50%" stopColor="#ac7ee8" />
      <stop offset="100%" stopColor="#582994" />
    </radialGradient>
    <radialGradient id={`${prefix}-fbVioletInner`} cx="44%" cy="36%" r="64%">
      <stop offset="0%" stopColor="#faf5ff" />
      <stop offset="54%" stopColor="#cba6fa" />
      <stop offset="100%" stopColor="#723eb8" />
    </radialGradient>

    <radialGradient id={`${prefix}-fbMauveOuter`} cx="38%" cy="30%" r="72%">
      <stop offset="0%" stopColor="#fdf2ff" />
      <stop offset="50%" stopColor="#d29ceb" />
      <stop offset="100%" stopColor="#7e43a6" />
    </radialGradient>

    <radialGradient id={`${prefix}-fbPlumOuter`} cx="38%" cy="32%" r="70%">
      <stop offset="0%" stopColor="#e2c2fc" />
      <stop offset="46%" stopColor="#7b3bb3" />
      <stop offset="100%" stopColor="#3c1363" />
    </radialGradient>

    <linearGradient id={`${prefix}-fbLilyCreamPetal`} x1="0.5" y1="0" x2="0.5" y2="1">
      <stop offset="0%" stopColor="#fffefb" />
      <stop offset="55%" stopColor="#f6e7dc" />
      <stop offset="100%" stopColor="#bd87c2" />
    </linearGradient>

    <linearGradient id={`${prefix}-fbLilyVioletPetal`} x1="0.5" y1="0" x2="0.5" y2="1">
      <stop offset="0%" stopColor="#faf5ff" />
      <stop offset="52%" stopColor="#be94f5" />
      <stop offset="100%" stopColor="#5d2c96" />
    </linearGradient>

    <linearGradient id={`${prefix}-fbTulipCup`} x1="0.3" y1="0" x2="0.7" y2="1">
      <stop offset="0%" stopColor="#f2e6ff" />
      <stop offset="45%" stopColor="#9b6ee8" />
      <stop offset="100%" stopColor="#4c2085" />
    </linearGradient>

    <filter id={`${prefix}-softBlur`} x="-25%" y="-25%" width="150%" height="150%">
      <feGaussianBlur stdDeviation="2.8" />
    </filter>

    {/* 1. Organic Painterly Creamy Ivory Peony */}
    <g id={`${prefix}-peony-ivory`}>
      <circle cx="0" cy="4" r="76" fill={`url(#${prefix}-softShadow)`} />
      {[
        { a: -12, rx: 35, ry: 31, dy: -34 },
        { a: 48, rx: 33, ry: 35, dy: -36 },
        { a: 108, rx: 36, ry: 32, dy: -33 },
        { a: 168, rx: 32, ry: 36, dy: -35 },
        { a: 230, rx: 35, ry: 31, dy: -34 },
        { a: 292, rx: 33, ry: 34, dy: -35 },
      ].map((p, idx) => (
        <path
          key={`io-${idx}`}
          d={`M-${p.rx} 0 C-${p.rx} ${p.dy} ${p.rx} ${p.dy} ${p.rx} 0 C${p.rx * 0.65} ${p.ry * 0.45} -${p.rx * 0.65} ${p.ry * 0.45} -${p.rx} 0 Z`}
          transform={`rotate(${p.a}) translate(0, -24)`}
          fill={`url(#${prefix}-fbIvoryOuter)`}
          stroke="#ccb099"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
      ))}
      {[18, 76, 134, 198, 258, 318].map((a, idx) => (
        <path
          key={`im-${idx}`}
          d="M-24 2 C-28 -22 24 -28 26 -2 C20 12 -14 14 -24 2 Z"
          transform={`rotate(${a}) translate(0, -14)`}
          fill={`url(#${prefix}-fbIvoryInner)`}
          stroke="#d9bea9"
          strokeOpacity="0.28"
          strokeWidth="0.9"
        />
      ))}
      {[0, 68, 136, 208, 282].map((a, idx) => (
        <path
          key={`ic-${idx}`}
          d="M-15 2 C-20 -16 14 -22 17 -3 C12 9 -6 11 -15 2 Z"
          transform={`rotate(${a}) translate(0, -5)`}
          fill="#fffbf5"
          stroke="#dec4b0"
          strokeOpacity="0.3"
          strokeWidth="0.8"
        />
      ))}
      <circle cx="0" cy="0" r="6.5" fill="#efd4a8" />
    </g>

    {/* 2. Organic Painterly Royal Violet Peony */}
    <g id={`${prefix}-peony-violet`}>
      <circle cx="0" cy="4" r="76" fill={`url(#${prefix}-softShadow)`} />
      {[
        { a: 6, rx: 35, ry: 32, dy: -34 },
        { a: 64, rx: 33, ry: 35, dy: -36 },
        { a: 122, rx: 36, ry: 31, dy: -33 },
        { a: 184, rx: 32, ry: 36, dy: -35 },
        { a: 244, rx: 35, ry: 32, dy: -34 },
        { a: 306, rx: 33, ry: 34, dy: -35 },
      ].map((p, idx) => (
        <path
          key={`vo-${idx}`}
          d={`M-${p.rx} 0 C-${p.rx} ${p.dy} ${p.rx} ${p.dy} ${p.rx} 0 C${p.rx * 0.65} ${p.ry * 0.45} -${p.rx * 0.65} ${p.ry * 0.45} -${p.rx} 0 Z`}
          transform={`rotate(${p.a}) translate(0, -24)`}
          fill={`url(#${prefix}-fbVioletOuter)`}
          stroke="#4c2185"
          strokeOpacity="0.2"
          strokeWidth="1"
        />
      ))}
      {[28, 92, 152, 212, 274, 334].map((a, idx) => (
        <path
          key={`vm-${idx}`}
          d="M-23 2 C-27 -21 23 -27 25 -2 C19 12 -13 13 -23 2 Z"
          transform={`rotate(${a}) translate(0, -14)`}
          fill={`url(#${prefix}-fbVioletInner)`}
          stroke="#7240ba"
          strokeOpacity="0.24"
          strokeWidth="0.9"
        />
      ))}
      {[12, 82, 154, 224, 294].map((a, idx) => (
        <path
          key={`vc-${idx}`}
          d="M-14 2 C-18 -16 14 -21 16 -3 C11 8 -6 10 -14 2 Z"
          transform={`rotate(${a}) translate(0, -5)`}
          fill="#f1e2ff"
          stroke="#9666db"
          strokeOpacity="0.28"
          strokeWidth="0.8"
        />
      ))}
      <circle cx="0" cy="0" r="6" fill="#f7df9c" />
    </g>

    {/* 3. Soft Blush-Mauve Ruffled Garden Rose */}
    <g id={`${prefix}-peony-mauve`}>
      <circle cx="0" cy="4" r="74" fill={`url(#${prefix}-softShadow)`} />
      {[0, 58, 118, 178, 238, 298].map((a, idx) => (
        <path
          key={`mo-${idx}`}
          d="M-31 0 C-33 -33 33 -35 31 0 C21 14 -21 14 -31 0 Z"
          transform={`rotate(${a}) translate(0, -23)`}
          fill={`url(#${prefix}-fbMauveOuter)`}
          stroke="#8a4db8"
          strokeOpacity="0.2"
          strokeWidth="1"
        />
      ))}
      {[26, 86, 146, 206, 266, 326].map((a, idx) => (
        <path
          key={`mm-${idx}`}
          d="M-22 2 C-25 -21 22 -25 24 -2 C18 11 -12 12 -22 2 Z"
          transform={`rotate(${a}) translate(0, -12)`}
          fill="#f5dffb"
          stroke="#b27ad9"
          strokeOpacity="0.24"
          strokeWidth="0.9"
        />
      ))}
      {[10, 82, 154, 226, 298].map((a, idx) => (
        <path
          key={`mc-${idx}`}
          d="M-13 2 C-16 -14 13 -19 15 -2 C10 7 -6 8 -13 2 Z"
          transform={`rotate(${a}) translate(0, -4)`}
          fill="#fff2ff"
          stroke="#c995e8"
          strokeOpacity="0.3"
          strokeWidth="0.8"
        />
      ))}
      <circle cx="0" cy="0" r="5" fill="#fae59c" />
    </g>

    {/* 4. Deep Plum Velvet Ruffled Rose */}
    <g id={`${prefix}-plum-rosette`}>
      <circle cx="0" cy="4" r="70" fill={`url(#${prefix}-softShadow)`} />
      {[0, 51, 102, 154, 205, 257, 308].map((a) => (
        <path
          key={`po-${a}`}
          d="M-27 0 C-29 -30 29 -32 27 0 C18 12 -18 12 -27 0 Z"
          transform={`rotate(${a}) translate(0, -20)`}
          fill={`url(#${prefix}-fbPlumOuter)`}
          stroke="#2d0c4f"
          strokeOpacity="0.24"
          strokeWidth="1"
        />
      ))}
      {[24, 84, 144, 204, 264, 324].map((a) => (
        <path
          key={`pm-${a}`}
          d="M-19 2 C-21 -18 19 -22 21 -2 C15 9 -10 10 -19 2 Z"
          transform={`rotate(${a}) translate(0, -10)`}
          fill="#985ed9"
          stroke="#4d1c80"
          strokeOpacity="0.26"
          strokeWidth="0.9"
        />
      ))}
      {[0, 72, 144, 216, 288].map((a) => (
        <path
          key={`pc-${a}`}
          d="M-11 2 C-13 -11 11 -15 13 -2 C8 6 -5 7 -11 2 Z"
          transform={`rotate(${a}) translate(0, -3)`}
          fill="#c494f7"
          stroke="#5c2396"
          strokeOpacity="0.28"
          strokeWidth="0.8"
        />
      ))}
      <circle cx="0" cy="0" r="4.5" fill="#f7da92" />
    </g>

    {/* 5. Starry Open Cream & Lilac-Throat Lily */}
    <g id={`${prefix}-lily-cream`}>
      <circle cx="0" cy="4" r="70" fill={`url(#${prefix}-softShadow)`} />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <g key={`lc-${a}`} transform={`rotate(${a})`}>
          <path
            d="M0 0 C-18 -18 -20 -48 0 -68 C20 -48 18 -18 0 0 Z"
            fill={`url(#${prefix}-fbLilyCreamPetal)`}
            stroke="#cbb19c"
            strokeOpacity="0.28"
            strokeWidth="0.9"
          />
          <line x1="0" y1="-6" x2="0" y2="-56" stroke="#c8a8c9" strokeOpacity="0.48" strokeWidth="1.1" />
        </g>
      ))}
      {[15, 75, 135, 195, 255, 315].map((a) => (
        <g key={`st-${a}`} transform={`rotate(${a})`}>
          <line x1="0" y1="0" x2="0" y2="-22" stroke="#b9c78b" strokeWidth="1.4" />
          <ellipse cx="0" cy="-23" rx="3.2" ry="1.8" fill="#d98c3f" />
        </g>
      ))}
    </g>

    {/* 6. Starry Open Violet Lily */}
    <g id={`${prefix}-lily-violet`}>
      <circle cx="0" cy="4" r="70" fill={`url(#${prefix}-softShadow)`} />
      {[30, 90, 150, 210, 270, 330].map((a) => (
        <g key={`lv-${a}`} transform={`rotate(${a})`}>
          <path
            d="M0 0 C-19 -18 -21 -48 0 -66 C21 -48 19 -18 0 0 Z"
            fill={`url(#${prefix}-fbLilyVioletPetal)`}
            stroke="#e9d8fd"
            strokeOpacity="0.32"
            strokeWidth="0.9"
          />
          <line x1="0" y1="-6" x2="0" y2="-52" stroke="#f3e8ff" strokeOpacity="0.45" strokeWidth="1.1" />
        </g>
      ))}
      {[0, 72, 144, 216, 288].map((a) => (
        <g key={`sv-${a}`} transform={`rotate(${a})`}>
          <line x1="0" y1="0" x2="0" y2="-20" stroke="#c5d69a" strokeWidth="1.4" />
          <ellipse cx="0" cy="-21" rx="3" ry="1.8" fill="#f3c66b" />
        </g>
      ))}
    </g>

    {/* 7. Lush Cupped Tulip Cluster */}
    <g id={`${prefix}-tulip-violet`}>
      <circle cx="0" cy="2" r="66" fill={`url(#${prefix}-softShadow)`} />
      <path d="M-8 46 Q-18 12 -24 -12 Q-6 4 0 42 Z" fill="#4f7359" />
      <path d="M8 46 Q18 14 26 -8 Q8 6 2 42 Z" fill="#638c6d" />
      <g transform="translate(-14, -4) rotate(-18) scale(0.86)">
        <path
          d="M0 24 C-22 20 -26 -8 -18 -26 C-10 -18 -4 -18 0 -30 C4 -18 10 -18 18 -26 C26 -8 22 20 0 24 Z"
          fill="#632ba3"
        />
        <path
          d="M0 24 C-14 20 -16 -6 -8 -24 C-3 -30 0 -32 0 -32 C0 -32 3 -30 8 -24 C16 -6 14 20 0 24 Z"
          fill={`url(#${prefix}-fbLilyCreamPetal)`}
        />
      </g>
      <g transform="translate(12, -2) rotate(14) scale(0.95)">
        <path
          d="M0 26 C-24 22 -28 -8 -20 -28 C-11 -19 -5 -19 0 -32 C5 -19 11 -19 20 -28 C28 -8 24 22 0 26 Z"
          fill="#4a1d7d"
        />
        <path
          d="M0 26 C-15 22 -17 -6 -9 -26 C-3 -32 0 -34 0 -34 C0 -34 3 -32 9 -26 C17 -6 15 22 0 26 Z"
          fill={`url(#${prefix}-fbTulipCup)`}
        />
      </g>
    </g>

    {/* 8. Lush Lavender / Hydrangea Floret Cushion Puff */}
    <g id={`${prefix}-hydrangea-lavender`}>
      <circle cx="0" cy="0" r="68" fill={`url(#${prefix}-hydrangeaAura)`} />
      {[
        { x: -26, y: -22, c: '#cbb0f7' },
        { x: 4, y: -33, c: '#dec9fc' },
        { x: 28, y: -18, c: '#a97ee8' },
        { x: -35, y: 4, c: '#b891f2' },
        { x: -10, y: -8, c: '#e8d9ff' },
        { x: 16, y: 2, c: '#c49ef7' },
        { x: 34, y: 16, c: '#9462d9' },
        { x: -22, y: 28, c: '#a97ee8' },
        { x: 6, y: 30, c: '#d8c0fa' },
        { x: 0, y: 11, c: '#f2e8ff' },
        { x: -12, y: 16, c: '#d4bbfa' },
        { x: 22, y: -30, c: '#e4d2ff' },
      ].map((f, idx) => (
        <g key={`hf-${idx}`} transform={`translate(${f.x}, ${f.y})`}>
          <circle cx="-6.5" cy="0" r="8" fill={f.c} />
          <circle cx="6.5" cy="0" r="8" fill={f.c} />
          <circle cx="0" cy="-6.5" r="8" fill={f.c} />
          <circle cx="0" cy="6.5" r="8" fill={f.c} />
          <circle cx="0" cy="0" r="2.2" fill="#f7e8aa" />
        </g>
      ))}
    </g>
  </defs>
);

export const FloralBloomTransition: React.FC<FloralBloomTransitionProps> = ({ active }) => {
  if (!active) return null;

  return (
    <div
      data-testid="floral-bloom-transition"
      className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle Dreamy Mist Veil (peeks smoothly only at peak saturation so flowers stay center-stage) */}
      <div
        className="animate-bloom-veil absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at center, rgba(247,239,255,0.92) 0%, rgba(232,212,250,0.88) 55%, rgba(196,164,235,0.82) 100%)',
        }}
      />

      {/* Main Tightly Packed Phyllotaxis Bouquet Wall (fills 100% of screen edge-to-edge) */}
      <div className="animate-bloom-outer relative flex h-[192vmax] w-[192vmax] items-center justify-center">
        <svg viewBox="-640 -640 1280 1280" className="h-full w-full overflow-visible">
          <SharedFlowerDefs prefix="outer" />

          {/* Subtle sage garden leaf tips peeking around the outer perimeter */}
          {Array.from({ length: 18 }, (_, i) => i * 20).map((ang) => (
            <path
              key={`leaf-${ang}`}
              d="M0 0 C-22 -45 -18 -95 0 -130 C18 -95 22 -45 0 0 Z"
              transform={`rotate(${ang}) translate(0, -455)`}
              fill={ang % 40 === 0 ? '#4d7057' : '#5e8568'}
              opacity="0.82"
            />
          ))}

          {OUTER_BOUQUET.map((flower) => (
            <use
              key={flower.id}
              href={`#outer-${flower.kind}`}
              filter={flower.soft ? 'url(#outer-softBlur)' : undefined}
              opacity={flower.soft ? 0.9 : 1}
              transform={`translate(${flower.x}, ${flower.y}) scale(${flower.scale}) rotate(${flower.rot})`}
            />
          ))}
        </svg>
      </div>

      {/* Counter-Rotating Foreground Center Bouquet Core (creates dimensional 3D floral swell) */}
      <div className="animate-bloom-inner absolute flex h-[132vmax] w-[132vmax] items-center justify-center">
        <svg viewBox="-460 -460 920 920" className="h-full w-full overflow-visible">
          <SharedFlowerDefs prefix="core" />
          {CORE_BOUQUET.map((flower) => (
            <use
              key={flower.id}
              href={`#core-${flower.kind}`}
              transform={`translate(${flower.x}, ${flower.y}) scale(${flower.scale}) rotate(${flower.rot})`}
            />
          ))}
        </svg>
      </div>
    </div>
  );
};
