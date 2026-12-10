import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { ForestAtmosphereCanvas } from './ForestAtmosphereCanvas';

interface ForestGateSceneProps {
  recipientName: string;
  gateGreeting: string;
  isOpening: boolean;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
  onEnterGarden: () => void;
}

const TulipStem: React.FC<{
  id: string;
  left: string;
  height: number;
  delay: string;
  hue: 'violet' | 'plum' | 'ivory' | 'mauve';
  tilt?: number;
  depth?: 'back' | 'front';
  flip?: boolean;
}> = ({ id, left, height, delay, hue, tilt = 0, depth = 'front', flip }) => {
  const palettes = {
    violet: {
      backPetal: '#381959',
      midOuter: '#6b38a3',
      midInner: '#9867d6',
      frontBase: '#4c227a',
      frontTip: '#d6bcf7',
      vein: '#b894ea',
      rim: '#f0e4ff',
    },
    plum: {
      backPetal: '#260e40',
      midOuter: '#4c1e78',
      midInner: '#7844ad',
      frontBase: '#331157',
      frontTip: '#b791e6',
      vein: '#996dcc',
      rim: '#e2d0fa',
    },
    mauve: {
      backPetal: '#4b2566',
      midOuter: '#844fa6',
      midInner: '#b584d4',
      frontBase: '#633582',
      frontTip: '#ebd2fa',
      vein: '#d1ade8',
      rim: '#faf0ff',
    },
    ivory: {
      backPetal: '#8a7665',
      midOuter: '#ccb8a2',
      midInner: '#f2e6d8',
      frontBase: '#bfa790',
      frontTip: '#fffdf9',
      vein: '#ded0c0',
      rim: '#ffffff',
    },
  }[hue];

  const isBack = depth === 'back';

  return (
    <div
      className="animate-sway-slow pointer-events-none absolute bottom-0"
      style={{
        left,
        height: `${height}px`,
        width: '74px',
        animationDelay: delay,
        opacity: isBack ? 0.72 : 1,
        filter: isBack ? 'brightness(0.76)' : 'drop-shadow(0 6px 12px rgba(8,4,16,0.45))',
        transform: `${flip ? 'scaleX(-1) ' : ''}rotate(${tilt}deg)`,
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 80 210" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id={`t-stem-${id}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2c4534" />
            <stop offset="45%" stopColor="#587d62" />
            <stop offset="100%" stopColor="#293d2f" />
          </linearGradient>
          <linearGradient id={`t-leaf-l-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5c8266" />
            <stop offset="60%" stopColor="#35523d" />
            <stop offset="100%" stopColor="#1e3023" />
          </linearGradient>
          <linearGradient id={`t-leaf-r-${id}`} x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#699173" />
            <stop offset="60%" stopColor="#3e5e46" />
            <stop offset="100%" stopColor="#213627" />
          </linearGradient>
          <linearGradient id={`t-left-${id}`} x1="0.2" y1="0" x2="0.9" y2="1">
            <stop offset="0%" stopColor={palettes.frontTip} />
            <stop offset="45%" stopColor={palettes.midInner} />
            <stop offset="100%" stopColor={palettes.frontBase} />
          </linearGradient>
          <linearGradient id={`t-right-${id}`} x1="0.8" y1="0" x2="0.1" y2="1">
            <stop offset="0%" stopColor={palettes.frontTip} />
            <stop offset="50%" stopColor={palettes.midOuter} />
            <stop offset="100%" stopColor={palettes.backPetal} />
          </linearGradient>
          <radialGradient id={`t-center-${id}`} cx="42%" cy="22%" r="78%">
            <stop offset="0%" stopColor={palettes.rim} />
            <stop offset="32%" stopColor={palettes.frontTip} />
            <stop offset="70%" stopColor={palettes.midInner} />
            <stop offset="100%" stopColor={palettes.frontBase} />
          </radialGradient>
        </defs>

        {/* Natural Curved Fleshy Tulip Stem */}
        <path
          d="M40 210 C37 168 42 126 39 74"
          stroke={`url(#t-stem-${id})`}
          strokeWidth="4.8"
          fill="none"
          strokeLinecap="round"
        />

        {/* Broad Clasping Tulip Leaves with Midrib Fold */}
        <path
          d="M39 206 C18 174 8 134 15 92 C23 116 32 146 40 184 Z"
          fill={`url(#t-leaf-l-${id})`}
        />
        <path
          d="M16 96 C23 128 31 158 39 190"
          stroke="#759e80"
          strokeOpacity="0.32"
          strokeWidth="1.2"
          fill="none"
        />
        <path
          d="M40 202 C59 172 68 138 61 102 C53 124 46 150 39 182 Z"
          fill={`url(#t-leaf-r-${id})`}
        />
        <path
          d="M60 105 C53 132 47 156 40 184"
          stroke="#88b393"
          strokeOpacity="0.28"
          strokeWidth="1.1"
          fill="none"
        />

        {/* Tulip Receptacle (green-tinted base transition into petals) */}
        <ellipse cx="39.5" cy="75" rx="5.5" ry="4" fill="#5e785f" />

        {/* Back Inner Cup Depth & Shadowed Back Petals */}
        <path
          d="M27 42 C29 24 35 16 40 16 C45 16 51 24 53 42 C53 60 46 72 40 72 C34 72 27 60 27 42 Z"
          fill={palettes.backPetal}
        />
        {/* Subtle Inner Stamen Glow */}
        <ellipse cx="40" cy="34" rx="4" ry="7" fill="#e6c87a" opacity="0.35" />

        {/* Back-Left & Back-Right Flaring Outer Sepals/Petals */}
        <path
          d="M39 75 C23 73 14 54 16 32 C17 20 24 16 29 22 C33 34 35 56 39 75 Z"
          fill={palettes.midOuter}
          opacity="0.92"
        />
        <path
          d="M40 75 C56 73 65 54 63 32 C62 20 55 16 50 22 C46 34 44 56 40 75 Z"
          fill={palettes.backPetal}
          opacity="0.95"
        />

        {/* Embracing Left & Right Cupped Petals */}
        <path
          d="M39 76 C22 74 16 52 19 30 C21 20 27 17 32 25 C36 38 38 58 39 76 Z"
          fill={`url(#t-left-${id})`}
        />
        <path
          d="M40 76 C57 74 63 52 60 30 C58 20 52 17 47 25 C43 38 41 58 40 76 Z"
          fill={`url(#t-right-${id})`}
        />

        {/* Prominent Center Cupped Petal with Botanical Veining & Twilight Rim Light */}
        <path
          d="M39.5 76 C27 74 23 54 27 32 C30 20 35 15 39.5 14 C44 15 49 20 52 32 C56 54 52 74 39.5 76 Z"
          fill={`url(#t-center-${id})`}
        />
        {/* Delicate Longitudinal Petal Veins */}
        <path
          d="M39.5 72 Q39.5 44 39.5 17 M34 71 Q32 46 33 24 M45 71 Q47 46 46 24"
          stroke={palettes.vein}
          strokeOpacity="0.42"
          strokeWidth="0.9"
          fill="none"
        />
        {/* Crisp Specular Rim Highlight along Top Cup Edge */}
        <path
          d="M27.5 31 C30.5 20 35.5 15.5 39.5 14.5 C43.5 15.5 48.5 20 51.5 31"
          stroke={palettes.rim}
          strokeOpacity="0.72"
          strokeWidth="1.2"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

const LavenderSprig: React.FC<{
  id: string;
  left: string;
  height: number;
  delay: string;
  scale?: number;
  tilt?: number;
  depth?: 'back' | 'front';
  variety?: 'french' | 'english';
}> = ({
  id,
  left,
  height,
  delay,
  scale = 1,
  tilt = 0,
  depth = 'front',
  variety = 'english',
}) => {
  // 10 dense whorls along the flower spike (from top down)
  const whorls = [
    { y: 20, spread: 3.2, size: 0.72 },
    { y: 27, spread: 4.5, size: 0.85 },
    { y: 34, spread: 5.5, size: 0.95 },
    { y: 42, spread: 6.2, size: 1.05 },
    { y: 50, spread: 6.5, size: 1.08 },
    { y: 59, spread: 6.2, size: 1.02 },
    { y: 68, spread: 5.8, size: 0.96 },
    { y: 78, spread: 5.2, size: 0.9 },
    { y: 89, spread: 4.8, size: 0.84 },
    { y: 101, spread: 4.2, size: 0.76 },
  ];

  const isBack = depth === 'back';

  return (
    <div
      className="animate-sway-gentle pointer-events-none absolute bottom-0"
      style={{
        left,
        height: `${height}px`,
        width: `${44 * scale}px`,
        animationDelay: delay,
        opacity: isBack ? 0.72 : 1,
        filter: isBack ? 'brightness(0.75)' : 'drop-shadow(0 4px 10px rgba(8,4,16,0.4))',
        transform: `rotate(${tilt}deg)`,
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 56 190" className="h-full w-full overflow-visible">
        <defs>
          <radialGradient id={`lav-floret-${id}`} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#efe0ff" />
            <stop offset="45%" stopColor="#a780e6" />
            <stop offset="100%" stopColor="#582c94" />
          </radialGradient>
          <radialGradient id={`lav-deep-${id}`} cx="40%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#d3b4fa" />
            <stop offset="55%" stopColor="#7c4dc7" />
            <stop offset="100%" stopColor="#3e1b6e" />
          </radialGradient>
        </defs>

        {/* Woody Silvery-Sage Square Stem */}
        <path
          d="M28 190 Q26 132 28 20"
          stroke="#5c7863"
          strokeWidth="2.3"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M27.4 188 Q25.6 132 27.4 24"
          stroke="#89a890"
          strokeOpacity="0.4"
          strokeWidth="0.9"
          fill="none"
        />

        {/* Narrow Opposite Silvery-Sage Linear Leaves at Lower Stem */}
        {[
          { y: 175, dx: -16, dy: -26 },
          { y: 173, dx: 16, dy: -28 },
          { y: 158, dx: -14, dy: -24 },
          { y: 156, dx: 15, dy: -22 },
          { y: 140, dx: -12, dy: -20 },
          { y: 138, dx: 12, dy: -18 },
        ].map((leaf, i) => (
          <path
            key={i}
            d={`M28 ${leaf.y} Q${28 + leaf.dx * 0.6} ${leaf.y + leaf.dy * 0.45} ${
              28 + leaf.dx
            } ${leaf.y + leaf.dy} Q${28 + leaf.dx * 0.35} ${leaf.y + leaf.dy * 0.65} 28 ${
              leaf.y - 3
            } Z`}
            fill={i % 2 === 0 ? '#5c7863' : '#73917b'}
          />
        ))}

        {/* French Lavender Crown Bracts ("rabbit ears") on selected stems */}
        {variety === 'french' && (
          <g>
            <path
              d="M28 20 C22 10 17 4 19 1 C24 3 27 11 28 19 Z"
              fill="#c9a7f5"
              opacity="0.92"
            />
            <path
              d="M28 20 C34 10 39 4 37 1 C32 3 29 11 28 19 Z"
              fill="#b589ed"
              opacity="0.92"
            />
            <path d="M28 19 C26 9 27 3 28 0 C29 3 30 9 28 19 Z" fill="#e6d2ff" />
          </g>
        )}

        {/* Dense Overlapping Whorled Calyxes & Bilabiate Lavender Florets */}
        {whorls.map((w, idx) => {
          const rx = 3.2 * w.size;
          const ry = 4.6 * w.size;
          return (
            <g key={w.y}>
              {/* Back darkened calyxes/buds */}
              <ellipse
                cx={28 - w.spread * 0.45}
                cy={w.y - 1.5}
                rx={rx * 0.85}
                ry={ry * 0.9}
                fill="#44276e"
              />
              <ellipse
                cx={28 + w.spread * 0.45}
                cy={w.y - 1.5}
                rx={rx * 0.85}
                ry={ry * 0.9}
                fill="#3a1e61"
              />
              {/* Tiny Calyx Leaf Cup */}
              <ellipse cx="28" cy={w.y + 3} rx="2.6" ry="3.2" fill="#4f6659" opacity="0.88" />

              {/* Left Floret */}
              <ellipse
                cx={28 - w.spread}
                cy={w.y}
                rx={rx}
                ry={ry}
                transform={`rotate(-28 ${28 - w.spread} ${w.y})`}
                fill={`url(#lav-floret-${id})`}
              />
              {/* Right Floret */}
              <ellipse
                cx={28 + w.spread}
                cy={w.y + 0.8}
                rx={rx}
                ry={ry}
                transform={`rotate(28 ${28 + w.spread} ${w.y + 0.8})`}
                fill={`url(#lav-deep-${id})`}
              />
              {/* Center Front Facing Floret with Petal Highlight */}
              <ellipse
                cx={28 + (idx % 2 === 0 ? -0.8 : 0.8)}
                cy={w.y + 1.6}
                rx={rx * 0.92}
                ry={ry * 0.95}
                fill={idx < 3 ? `url(#lav-floret-${id})` : `url(#lav-deep-${id})`}
              />
              {/* Tiny upper petal lip shimmer */}
              <circle
                cx={28 - w.spread * 0.8}
                cy={w.y - 1.5}
                r={1.1 * w.size}
                fill="#f5e8ff"
                opacity="0.7"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export const ForestGateScene: React.FC<ForestGateSceneProps> = ({
  recipientName,
  gateGreeting,
  isOpening,
  isMusicPlaying,
  onToggleMusic,
  onEnterGarden,
}) => {
  return (
    <section
      data-testid="forest-gate-scene"
      className={`relative min-h-screen w-full overflow-hidden select-none ${
        isOpening ? 'gate-open' : ''
      }`}
    >
      {/* Realistic Twilight Forest Atmosphere */}
      <ForestAtmosphereCanvas isOpening={isOpening} />

      {/* Top Subtle Ambient Audio Control */}
      <div className="relative z-30 flex items-center justify-between px-6 pt-5 sm:px-10">
        <span className="font-display text-lg tracking-wide text-violet-100/85">
          The Violet Garden
        </span>
        <button
          type="button"
          onClick={onToggleMusic}
          aria-label={isMusicPlaying ? 'Pause ambient music' : 'Play ambient music'}
          className="inline-flex items-center gap-2 rounded-full border border-violet-200/20 bg-black/30 px-4 py-2 text-xs font-medium text-violet-100 backdrop-blur-md transition hover:border-violet-200/45 hover:bg-black/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
        >
          {isMusicPlaying ? (
            <>
              <Volume2 className="h-3.5 w-3.5 text-violet-300" />
              <span>Music On</span>
            </>
          ) : (
            <>
              <VolumeX className="h-3.5 w-3.5 text-violet-300/75" />
              <span>Sound Off</span>
            </>
          )}
        </button>
      </div>

      {/* Main Architectural Stage with Camera Push-In on Open */}
      <div className="gate-camera-push relative z-10 flex min-h-[calc(100vh-76px)] flex-col items-center justify-end pb-7 sm:pb-9">
        <div className="relative flex w-full max-w-5xl flex-col items-center justify-end px-4">
          {/* Stone Pillars + Climbing Lavender Arch + Vista Clipped Inside Arch + 3D Wrought-Iron Double Gates */}
          <div
            className="gate-perspective relative z-10 flex items-end justify-center"
            style={{
              width: 'min(560px, 92vw)',
              height: 'min(440px, 56vh)',
            }}
          >
            {/* Garden Vista & Archway SVG (vista clipped strictly inside the archway span) */}
            <svg
              viewBox="0 0 540 460"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="stonePillar" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#231d2d" />
                  <stop offset="35%" stopColor="#453b54" />
                  <stop offset="78%" stopColor="#2f283b" />
                  <stop offset="100%" stopColor="#191422" />
                </linearGradient>
                <radialGradient id="lanternGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#fff3d6" stopOpacity="0.95" />
                  <stop offset="35%" stopColor="#e8ba78" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#e8ba78" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="vistaGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ede0ff" stopOpacity="0.9" />
                  <stop offset="50%" stopColor="#b894e6" stopOpacity="0.72" />
                  <stop offset="100%" stopColor="#351b59" stopOpacity="0.95" />
                </linearGradient>
                <clipPath id="archVistaClip">
                  <path d="M88 456 L88 158 C122 36 418 36 452 158 L452 456 Z" />
                </clipPath>
              </defs>

              {/* Enchanted Garden Vista Clipped Inside Gate Archway */}
              <g clipPath="url(#archVistaClip)">
                <rect
                  x="88"
                  y="36"
                  width="364"
                  height="420"
                  fill="url(#vistaGlow)"
                  opacity={isOpening ? '1' : '0.88'}
                />
                <path
                  d="M88 325 Q180 285 270 305 Q360 320 452 290 L452 456 L88 456 Z"
                  fill="#5a3487"
                  opacity="0.65"
                />
                <path
                  d="M196 310 L196 240 Q270 205 344 240 L344 310"
                  stroke="#6d439e"
                  strokeWidth="3.5"
                  fill="none"
                  opacity="0.55"
                />
                <path
                  d="M225 456 L256 305 L284 305 L315 456 Z"
                  fill="#e9dbfa"
                  opacity="0.72"
                />
              </g>

              {/* Left Stone Pillar with Masonry Lines */}
              <rect x="34" y="136" width="54" height="324" rx="4" fill="url(#stonePillar)" />
              <line x1="34" y1="220" x2="88" y2="220" stroke="#181321" strokeWidth="1.5" opacity="0.5" />
              <line x1="34" y1="305" x2="88" y2="305" stroke="#181321" strokeWidth="1.5" opacity="0.5" />
              <line x1="34" y1="390" x2="88" y2="390" stroke="#181321" strokeWidth="1.5" opacity="0.5" />
              <rect x="26" y="124" width="70" height="16" rx="3" fill="#4f465e" />
              <path d="M44 124 Q61 92 78 124 Z" fill="#5b506b" />
              <circle cx="61" cy="96" r="8" fill="#6d6080" />

              {/* Right Stone Pillar */}
              <rect x="452" y="136" width="54" height="324" rx="4" fill="url(#stonePillar)" />
              <line x1="452" y1="220" x2="506" y2="220" stroke="#181321" strokeWidth="1.5" opacity="0.5" />
              <line x1="452" y1="305" x2="506" y2="305" stroke="#181321" strokeWidth="1.5" opacity="0.5" />
              <line x1="452" y1="390" x2="506" y2="390" stroke="#181321" strokeWidth="1.5" opacity="0.5" />
              <rect x="444" y="124" width="70" height="16" rx="3" fill="#4f465e" />
              <path d="M462 124 Q479 92 496 124 Z" fill="#5b506b" />
              <circle cx="479" cy="96" r="8" fill="#6d6080" />

              {/* Iron Overhead Archway Frame */}
              <path
                d="M88 158 C122 36 418 36 452 158"
                stroke="#161120"
                strokeWidth="12"
                fill="none"
              />
              <path
                d="M88 144 C128 18 412 18 452 144"
                stroke="#2b213b"
                strokeWidth="5"
                fill="none"
              />
              <path
                d="M250 48 Q270 14 290 48 Q270 58 250 48 Z"
                fill="#2e2340"
                stroke="#c4a7e7"
                strokeOpacity="0.55"
                strokeWidth="1.5"
              />

              {/* Warm Champagne Lanterns Mounted on Pillars */}
              <circle cx="61" cy="182" r="50" fill="url(#lanternGlow)" />
              <rect x="52" y="168" width="18" height="26" rx="3" fill="#ffe7ba" stroke="#22192e" strokeWidth="2" />
              <path d="M48 168 L61 156 L74 168 Z" fill="#22192e" />

              <circle cx="479" cy="182" r="50" fill="url(#lanternGlow)" />
              <rect x="470" y="168" width="18" height="26" rx="3" fill="#ffe7ba" stroke="#22192e" strokeWidth="2" />
              <path d="M466 168 L479 156 L492 168 Z" fill="#22192e" />

              {/* Climbing Sage Vines & Detailed Hanging Lavender Spikes on Arch */}
              <path
                d="M72 154 Q130 62 210 52 Q270 46 340 54 Q415 66 468 152"
                stroke="#43634c"
                strokeWidth="4"
                fill="none"
                strokeLinecap="round"
              />
              {[
                { x: 108, y: 112, rot: -26 },
                { x: 140, y: 82, rot: -16 },
                { x: 180, y: 64, rot: -8 },
                { x: 356, y: 62, rot: 10 },
                { x: 394, y: 80, rot: 18 },
                { x: 428, y: 110, rot: 28 },
              ].map((b, i) => (
                <g key={i} transform={`translate(${b.x}, ${b.y}) rotate(${b.rot})`}>
                  <line x1="0" y1="-10" x2="0" y2="24" stroke="#4f7058" strokeWidth="1.8" />
                  {[0, 6, 12, 18].map((dy, j) => (
                    <g key={dy}>
                      <ellipse cx="-3" cy={dy} rx="2.6" ry="3.8" fill={j > 1 ? '#d6bcfa' : '#8b5cf6'} />
                      <ellipse cx="3" cy={dy + 1.5} rx="2.6" ry="3.8" fill={j > 1 ? '#e9d8fd' : '#6b3fa8'} />
                    </g>
                  ))}
                </g>
              ))}
            </svg>

            {/* Left & Right 3D Swinging Wrought-Iron Gate Doors */}
            <div
              className="gate-perspective relative flex items-end justify-center"
              style={{
                width: '68%',
                height: '69%',
                marginBottom: '2px',
              }}
            >
              {/* Left Gate Leaf */}
              <div className="gate-leaf-left h-full w-1/2">
                <svg viewBox="0 0 180 310" className="h-full w-full" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="ironMetalL" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#2c2438" />
                      <stop offset="50%" stopColor="#14101c" />
                      <stop offset="100%" stopColor="#261f33" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M4 308 L4 58 Q88 10 176 4 L176 308 Z"
                    fill="rgba(16, 10, 26, 0.2)"
                    stroke="url(#ironMetalL)"
                    strokeWidth="8"
                  />
                  <line x1="4" y1="110" x2="176" y2="110" stroke="#1c1626" strokeWidth="6" />
                  <line x1="4" y1="220" x2="176" y2="220" stroke="#1c1626" strokeWidth="6" />
                  <line x1="4" y1="296" x2="176" y2="296" stroke="#1c1626" strokeWidth="8" />
                  {[28, 56, 84, 112, 140, 164].map((x) => (
                    <g key={x}>
                      <line x1={x} y1={x < 60 ? 52 : 24} x2={x} y2="306" stroke="#1e1829" strokeWidth="4.2" />
                      <path
                        d={`M${x - 4} ${x < 60 ? 52 : 24} L${x} ${x < 60 ? 38 : 10} L${x + 4} ${x < 60 ? 52 : 24} Z`}
                        fill="#4c3e63"
                      />
                    </g>
                  ))}
                  <path
                    d="M26 165 C55 128 115 128 150 165 C120 198 62 198 26 165 Z"
                    fill="none"
                    stroke="#3c304f"
                    strokeWidth="4"
                  />
                  <circle cx="90" cy="165" r="14" fill="none" stroke="#c8a878" strokeOpacity="0.65" strokeWidth="2.5" />
                  <circle cx="164" cy="176" r="6.5" fill="#d8b888" />
                </svg>
              </div>

              {/* Right Gate Leaf */}
              <div className="gate-leaf-right h-full w-1/2">
                <svg viewBox="0 0 180 310" className="h-full w-full" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="ironMetalR" x1="1" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2c2438" />
                      <stop offset="50%" stopColor="#14101c" />
                      <stop offset="100%" stopColor="#261f33" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M176 308 L176 58 Q92 10 4 4 L4 308 Z"
                    fill="rgba(16, 10, 26, 0.2)"
                    stroke="url(#ironMetalR)"
                    strokeWidth="8"
                  />
                  <line x1="4" y1="110" x2="176" y2="110" stroke="#1c1626" strokeWidth="6" />
                  <line x1="4" y1="220" x2="176" y2="220" stroke="#1c1626" strokeWidth="6" />
                  <line x1="4" y1="296" x2="176" y2="296" stroke="#1c1626" strokeWidth="8" />
                  {[16, 40, 68, 96, 124, 152].map((x) => (
                    <g key={x}>
                      <line x1={x} y1={x > 120 ? 52 : 24} x2={x} y2="306" stroke="#1e1829" strokeWidth="4.2" />
                      <path
                        d={`M${x - 4} ${x > 120 ? 52 : 24} L${x} ${x > 120 ? 38 : 10} L${x + 4} ${x > 120 ? 52 : 24} Z`}
                        fill="#4c3e63"
                      />
                    </g>
                  ))}
                  <path
                    d="M30 165 C65 128 125 128 154 165 C118 198 60 198 30 165 Z"
                    fill="none"
                    stroke="#3c304f"
                    strokeWidth="4"
                  />
                  <circle cx="90" cy="165" r="14" fill="none" stroke="#c8a878" strokeOpacity="0.65" strokeWidth="2.5" />
                  <circle cx="16" cy="176" r="6.5" fill="#d8b888" />
                </svg>
              </div>
            </div>

            {/* Realistic Shaded Figure of the Man Standing Before the Gate Offering a Botanical Bouquet */}
            <div
              data-testid="man-offering-flower"
              className={`animate-offer-pulse pointer-events-none absolute bottom-[4px] left-1/2 z-20 -translate-x-[56%] transition-all duration-1000 ${
                isOpening ? 'translate-x-[-95%] opacity-0' : 'opacity-100'
              }`}
              style={{
                width: 'min(235px, 44vw)',
                height: 'min(285px, 38vh)',
              }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 260 310" className="h-full w-full overflow-visible">
                <defs>
                  <radialGradient id="manShadow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#080410" stopOpacity="0.78" />
                    <stop offset="100%" stopColor="#080410" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="coatGrad" x1="0.1" y1="0" x2="0.95" y2="0.85">
                    <stop offset="0%" stopColor="#43345e" />
                    <stop offset="48%" stopColor="#261c38" />
                    <stop offset="100%" stopColor="#120c1d" />
                  </linearGradient>
                  <linearGradient id="trouserGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#251c36" />
                    <stop offset="100%" stopColor="#110c1b" />
                  </linearGradient>
                  <linearGradient id="skinTone" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#f0d5c2" />
                    <stop offset="65%" stopColor="#d1a88c" />
                    <stop offset="100%" stopColor="#a1775e" />
                  </linearGradient>
                  <radialGradient id="flowerAura" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#f3e8ff" stopOpacity="0.72" />
                    <stop offset="45%" stopColor="#b794f4" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="bqTulipViolet" x1="0.2" y1="0" x2="0.8" y2="1">
                    <stop offset="0%" stopColor="#dec4ff" />
                    <stop offset="50%" stopColor="#854de0" />
                    <stop offset="100%" stopColor="#401a75" />
                  </linearGradient>
                  <linearGradient id="bqTulipIvory" x1="0.2" y1="0" x2="0.8" y2="1">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="55%" stopColor="#f4e8da" />
                    <stop offset="100%" stopColor="#bda48b" />
                  </linearGradient>
                </defs>

                <ellipse cx="116" cy="296" rx="68" ry="12" fill="url(#manShadow)" />

                <path
                  d="M90 192 C86 226 83 256 80 288 L98 290 C102 258 106 228 110 198 Z"
                  fill="url(#trouserGrad)"
                />
                <path
                  d="M112 196 C116 228 122 258 126 289 L144 289 C140 256 136 224 132 190 Z"
                  fill="#140f20"
                />
                <path d="M78 288 Q88 283 102 290 Q90 296 76 293 Z" fill="#0d0914" />
                <path d="M124 288 Q138 284 152 291 Q138 296 123 292 Z" fill="#0d0914" />

                <path
                  d="M84 88 C74 114 69 166 72 224 Q108 232 142 222 C144 166 139 112 128 88 Z"
                  fill="url(#coatGrad)"
                />
                <path d="M92 140 Q88 184 86 222" stroke="#171024" strokeWidth="2" fill="none" opacity="0.7" />
                <path d="M118 144 Q122 186 124 221" stroke="#130d1e" strokeWidth="2" fill="none" opacity="0.7" />
                <path
                  d="M84 88 C75 114 71 164 73 222"
                  stroke="#d6bcfa"
                  strokeOpacity="0.45"
                  strokeWidth="2"
                  fill="none"
                />

                <path d="M98 85 L110 122 L120 85 Z" fill="#f7f1e8" />
                <path d="M88 87 L109 128 L97 132 L82 98 Z" fill="#322647" />
                <path d="M126 87 L111 128 L122 132 L132 98 Z" fill="#1e152e" />

                <path d="M101 66 L101 86 L116 86 L115 66 Z" fill="url(#skinTone)" />
                <path
                  d="M94 52 C94 34 126 34 126 53 C126 67 118 75 110 75 C101 75 94 67 94 52 Z"
                  fill="url(#skinTone)"
                />
                <path
                  d="M92 52 C90 32 103 25 117 28 C128 31 130 42 126 51 C121 40 107 38 97 46 Z"
                  fill="#181223"
                />
                <path
                  d="M95 40 C102 30 116 28 124 34"
                  stroke="#9f8cc0"
                  strokeOpacity="0.38"
                  strokeWidth="1.4"
                  fill="none"
                />
                <path d="M115 51 Q118 50 121 52" stroke="#5c4135" strokeWidth="1.4" fill="none" />
                <path
                  d="M112 63 Q117 65.5 122 62"
                  stroke="#9e6d5a"
                  strokeWidth="1.5"
                  fill="none"
                  strokeLinecap="round"
                />

                <path
                  d="M84 92 C70 118 70 154 78 178 L90 174 C84 152 84 122 92 102 Z"
                  fill="#211833"
                />
                <ellipse cx="83" cy="180" rx="6" ry="7" fill="url(#skinTone)" />

                <path
                  d="M124 96 C140 118 162 128 186 124 L185 137 C156 142 132 132 118 112 Z"
                  fill="#312447"
                />
                <ellipse cx="190" cy="130" rx="8.5" ry="6" fill="url(#skinTone)" />

                {/* Radiant Halo Around Offered Lavender & Tulips */}
                <circle cx="204" cy="104" r="56" fill="url(#flowerAura)" />

                {/* Sage Foliage Leaves Framing the Offered Bouquet */}
                <path d="M188 122 Q168 102 170 84 Q182 98 192 120 Z" fill="#46694f" />
                <path d="M210 118 Q232 102 234 82 Q220 96 206 118 Z" fill="#5b8065" />

                {/* Dense Realistic Lavender Spikes in Bouquet */}
                <g>
                  <line x1="190" y1="120" x2="174" y2="66" stroke="#577860" strokeWidth="1.8" />
                  {[66, 72, 78, 84, 90].map((y, idx) => (
                    <g key={`bq-lav-l-${y}`}>
                      <ellipse
                        cx={174 + idx * 1.4 - 2.4}
                        cy={y}
                        rx="2.3"
                        ry="3.6"
                        fill={idx < 2 ? '#e0c7ff' : '#9567d6'}
                      />
                      <ellipse
                        cx={174 + idx * 1.4 + 2.4}
                        cy={y + 1}
                        rx="2.3"
                        ry="3.6"
                        fill={idx < 2 ? '#c4a7e7' : '#6f3eb3'}
                      />
                    </g>
                  ))}

                  <line x1="208" y1="116" x2="229" y2="68" stroke="#577860" strokeWidth="1.8" />
                  {[68, 74, 80, 86, 92].map((y, idx) => (
                    <g key={`bq-lav-r-${y}`}>
                      <ellipse
                        cx={229 - idx * 1.6 - 2.4}
                        cy={y}
                        rx="2.3"
                        ry="3.6"
                        fill={idx < 2 ? '#e9d8fd' : '#8d5bd4'}
                      />
                      <ellipse
                        cx={229 - idx * 1.6 + 2.4}
                        cy={y + 1}
                        rx="2.3"
                        ry="3.6"
                        fill={idx < 2 ? '#c4a7e7' : '#6535a8'}
                      />
                    </g>
                  ))}
                </g>

                {/* Layered Cupped Tulips in Offered Bouquet */}
                <g>
                  {/* Back Left Mauve Tulip */}
                  <line x1="192" y1="118" x2="184" y2="96" stroke="#4f7058" strokeWidth="2.2" />
                  <path
                    d="M184 98 C174 96 172 80 176 70 C180 75 182 76 184 68 C186 76 188 75 192 70 C196 80 194 96 184 98 Z"
                    fill="#9b6ee8"
                  />
                  {/* Center Royal Violet Cupped Tulip */}
                  <line x1="199" y1="118" x2="198" y2="86" stroke="#5a7d63" strokeWidth="2.4" />
                  <path
                    d="M198 89 C187 87 185 68 190 56 C193 62 195 62 198 53 C201 62 203 62 206 56 C211 68 209 87 198 89 Z"
                    fill="#481f7a"
                  />
                  <path
                    d="M198 89 C190 87 189 70 193 58 C195 54 198 52 198 52 C198 52 201 54 203 58 C207 70 206 87 198 89 Z"
                    fill="url(#bqTulipViolet)"
                  />
                  {/* Right Champagne Ivory Tulip */}
                  <line x1="208" y1="116" x2="216" y2="88" stroke="#5a7d63" strokeWidth="2.4" />
                  <path
                    d="M216 91 C206 89 205 72 210 61 C213 67 215 67 216 59 C218 67 220 67 223 61 C228 72 226 89 216 91 Z"
                    fill="url(#bqTulipIvory)"
                  />
                </g>

                {/* Kraft Parchment Cone Wrap & Layered Fold + Ribbon */}
                <path
                  d="M178 118 L194 162 L219 154 L217 110 L198 118 Z"
                  fill="#eadbc6"
                  stroke="#c5ae90"
                  strokeWidth="1.2"
                />
                <path d="M180 120 L196 160 L204 120 Z" fill="#dfc8ad" opacity="0.7" />
                <path d="M186 136 Q202 142 216 134" stroke="#7c4dff" strokeWidth="3.5" fill="none" />
              </svg>
            </div>
          </div>
        </div>

        {/* Lush Multi-Depth Foreground Botanical Lavender & Tulip Beds */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-56 overflow-hidden">
          {/* Soft Dark Woodland Moss Base under Left & Right Beds so stems emerge from foliage */}
          <div
            className="absolute bottom-0 -left-6 h-16 w-[34%] rounded-tr-[100%] bg-gradient-to-t from-[#09060f] via-[#131a16]/95 to-transparent blur-[2px]"
            aria-hidden="true"
          />
          <div
            className="absolute -right-6 bottom-0 h-16 w-[34%] rounded-tl-[100%] bg-gradient-to-t from-[#09060f] via-[#131a16]/95 to-transparent blur-[2px]"
            aria-hidden="true"
          />

          {/* Left Garden Bed (Back Depth Layer + Front Hero Blooms) */}
          <LavenderSprig id="lb1" left="-0.5%" height={182} delay="-0.6s" depth="back" tilt={-6} />
          <TulipStem id="tb1" left="3.5%" height={192} delay="-1.8s" hue="plum" depth="back" tilt={-4} />
          <LavenderSprig id="lb2" left="8.5%" height={168} delay="-2.9s" depth="back" tilt={4} variety="french" />
          <TulipStem id="tb2" left="13%" height={172} delay="-0.9s" hue="mauve" depth="back" tilt={5} flip />
          <LavenderSprig id="lb3" left="17.5%" height={146} delay="-3.4s" depth="back" tilt={8} scale={0.9} />

          <LavenderSprig id="lf1" left="1.2%" height={164} delay="0s" tilt={-4} variety="french" />
          <TulipStem id="tf1" left="4.8%" height={178} delay="-1.2s" hue="violet" tilt={-2} />
          <LavenderSprig id="lf2" left="9.8%" height={148} delay="-2.3s" scale={0.96} tilt={3} />
          <TulipStem id="tf2" left="12.5%" height={162} delay="-0.7s" hue="ivory" tilt={4} flip />
          <LavenderSprig id="lf3" left="16.8%" height={142} delay="-3.1s" scale={0.94} tilt={6} variety="french" />
          <TulipStem id="tf3" left="19.5%" height={138} delay="-1.5s" hue="plum" tilt={7} />
          <LavenderSprig id="lf4" left="23%" height={118} delay="-2.4s" scale={0.82} tilt={9} />

          {/* Right Garden Bed (Back Depth Layer + Front Hero Blooms) */}
          <LavenderSprig id="rb1" left="77.5%" height={142} delay="-1.9s" depth="back" tilt={-7} scale={0.88} />
          <TulipStem id="rb2t" left="81.5%" height={170} delay="-2.6s" hue="mauve" depth="back" tilt={-5} />
          <LavenderSprig id="rb2" left="86%" height={174} delay="-0.7s" depth="back" tilt={-2} variety="french" />
          <TulipStem id="rb3t" left="90.5%" height={188} delay="-1.4s" hue="plum" depth="back" tilt={4} flip />
          <LavenderSprig id="rb3" left="95%" height={176} delay="-2.8s" depth="back" tilt={6} />

          <LavenderSprig id="rf1" left="74.5%" height={120} delay="-1.1s" scale={0.84} tilt={-8} />
          <TulipStem id="rf1t" left="77.5%" height={142} delay="-2.7s" hue="plum" tilt={-6} flip />
          <LavenderSprig id="rf2" left="81.5%" height={150} delay="-0.4s" scale={0.96} tilt={-4} variety="french" />
          <TulipStem id="rf2t" left="84.5%" height={166} delay="-1.9s" hue="ivory" tilt={-2} />
          <LavenderSprig id="rf3" left="89%" height={156} delay="-3.2s" tilt={3} />
          <TulipStem id="rf3t" left="92%" height={178} delay="-0.9s" hue="violet" tilt={4} flip />
          <LavenderSprig id="rf4" left="96%" height={154} delay="-2.1s" scale={0.94} tilt={6} variety="french" />
        </div>

        {/* Central Gate Invitation Card & Enter the Garden CTA */}
        <div className="relative z-30 -mt-10 mx-4 flex max-w-xl flex-col items-center rounded-2xl border border-violet-200/20 bg-[#150d22]/80 px-7 py-6 text-center shadow-2xl backdrop-blur-md sm:px-10 sm:py-7">
          <p className="text-xs font-medium tracking-[0.2em] text-violet-200/80 uppercase">
            For {recipientName}
          </p>
          <h1
            className="font-display mt-1.5 text-3xl font-semibold tracking-tight text-violet-50 sm:text-[2.65rem]"
            style={{ textWrap: 'balance' }}
          >
            Step Into Our Violet Garden
          </h1>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-violet-100/80 sm:text-base">
            {gateGreeting}
          </p>

          <button
            type="button"
            onClick={onEnterGarden}
            disabled={isOpening}
            className="mt-5 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#7e4eac] via-[#9366d9] to-[#7c4dff] px-8 py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_10px_30px_rgba(124,77,255,0.42)] transition duration-200 hover:-translate-y-0.5 hover:brightness-110 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-200 disabled:cursor-default disabled:opacity-80 whitespace-nowrap"
          >
            {isOpening ? 'Opening the Gate...' : 'Enter the Garden'}
          </button>
        </div>
      </div>
    </section>
  );
};
