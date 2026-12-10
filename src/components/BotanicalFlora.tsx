import React from 'react';

export interface TulipStemProps {
  id: string;
  left: string;
  height: number;
  delay: string;
  hue: 'violet' | 'plum' | 'ivory' | 'mauve';
  tilt?: number;
  depth?: 'back' | 'front';
  flip?: boolean;
}

export const TulipStem: React.FC<TulipStemProps> = ({
  id,
  left,
  height,
  delay,
  hue,
  tilt = 0,
  depth = 'front',
  flip,
}) => {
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
        width: '72px',
        animationDelay: delay,
        opacity: isBack ? 0.72 : 1,
        filter: isBack ? 'brightness(0.76)' : 'drop-shadow(0 6px 12px rgba(8,4,16,0.45))',
        transform: `${flip ? 'scaleX(-1) ' : ''}rotate(${tilt}deg)`,
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 80 210" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id={`pt-stem-${id}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2c4534" />
            <stop offset="45%" stopColor="#587d62" />
            <stop offset="100%" stopColor="#293d2f" />
          </linearGradient>
          <linearGradient id={`pt-leaf-l-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5c8266" />
            <stop offset="60%" stopColor="#35523d" />
            <stop offset="100%" stopColor="#1e3023" />
          </linearGradient>
          <linearGradient id={`pt-leaf-r-${id}`} x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#699173" />
            <stop offset="60%" stopColor="#3e5e46" />
            <stop offset="100%" stopColor="#213627" />
          </linearGradient>
          <linearGradient id={`pt-left-${id}`} x1="0.2" y1="0" x2="0.9" y2="1">
            <stop offset="0%" stopColor={palettes.frontTip} />
            <stop offset="45%" stopColor={palettes.midInner} />
            <stop offset="100%" stopColor={palettes.frontBase} />
          </linearGradient>
          <linearGradient id={`pt-right-${id}`} x1="0.8" y1="0" x2="0.1" y2="1">
            <stop offset="0%" stopColor={palettes.frontTip} />
            <stop offset="50%" stopColor={palettes.midOuter} />
            <stop offset="100%" stopColor={palettes.backPetal} />
          </linearGradient>
          <radialGradient id={`pt-center-${id}`} cx="42%" cy="22%" r="78%">
            <stop offset="0%" stopColor={palettes.rim} />
            <stop offset="32%" stopColor={palettes.frontTip} />
            <stop offset="70%" stopColor={palettes.midInner} />
            <stop offset="100%" stopColor={palettes.frontBase} />
          </radialGradient>
        </defs>

        <path
          d="M40 210 C37 168 42 126 39 74"
          stroke={`url(#pt-stem-${id})`}
          strokeWidth="4.8"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M39 206 C18 174 8 134 15 92 C23 116 32 146 40 184 Z"
          fill={`url(#pt-leaf-l-${id})`}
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
          fill={`url(#pt-leaf-r-${id})`}
        />
        <path
          d="M60 105 C53 132 47 156 40 184"
          stroke="#88b393"
          strokeOpacity="0.28"
          strokeWidth="1.1"
          fill="none"
        />
        <ellipse cx="39.5" cy="75" rx="5.5" ry="4" fill="#5e785f" />
        <path
          d="M27 42 C29 24 35 16 40 16 C45 16 51 24 53 42 C53 60 46 72 40 72 C34 72 27 60 27 42 Z"
          fill={palettes.backPetal}
        />
        <ellipse cx="40" cy="34" rx="4" ry="7" fill="#e6c87a" opacity="0.35" />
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
        <path
          d="M39 76 C22 74 16 52 19 30 C21 20 27 17 32 25 C36 38 38 58 39 76 Z"
          fill={`url(#pt-left-${id})`}
        />
        <path
          d="M40 76 C57 74 63 52 60 30 C58 20 52 17 47 25 C43 38 41 58 40 76 Z"
          fill={`url(#pt-right-${id})`}
        />
        <path
          d="M39.5 76 C27 74 23 54 27 32 C30 20 35 15 39.5 14 C44 15 49 20 52 32 C56 54 52 74 39.5 76 Z"
          fill={`url(#pt-center-${id})`}
        />
        <path
          d="M39.5 72 Q39.5 44 39.5 17 M34 71 Q32 46 33 24 M45 71 Q47 46 46 24"
          stroke={palettes.vein}
          strokeOpacity="0.42"
          strokeWidth="0.9"
          fill="none"
        />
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

export interface LavenderSprigProps {
  id: string;
  left: string;
  height: number;
  delay: string;
  scale?: number;
  tilt?: number;
  depth?: 'back' | 'front';
  variety?: 'french' | 'english';
}

export const LavenderSprig: React.FC<LavenderSprigProps> = ({
  id,
  left,
  height,
  delay,
  scale = 1,
  tilt = 0,
  depth = 'front',
  variety = 'english',
}) => {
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
          <radialGradient id={`plav-floret-${id}`} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#efe0ff" />
            <stop offset="45%" stopColor="#a780e6" />
            <stop offset="100%" stopColor="#582c94" />
          </radialGradient>
          <radialGradient id={`plav-deep-${id}`} cx="40%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#d3b4fa" />
            <stop offset="55%" stopColor="#7c4dc7" />
            <stop offset="100%" stopColor="#3e1b6e" />
          </radialGradient>
        </defs>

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

        {variety === 'french' && (
          <g>
            <path d="M28 20 C22 10 17 4 19 1 C24 3 27 11 28 19 Z" fill="#c9a7f5" opacity="0.92" />
            <path d="M28 20 C34 10 39 4 37 1 C32 3 29 11 28 19 Z" fill="#b589ed" opacity="0.92" />
            <path d="M28 19 C26 9 27 3 28 0 C29 3 30 9 28 19 Z" fill="#e6d2ff" />
          </g>
        )}

        {whorls.map((w, idx) => {
          const rx = 3.2 * w.size;
          const ry = 4.6 * w.size;
          return (
            <g key={w.y}>
              <ellipse cx={28 - w.spread * 0.45} cy={w.y - 1.5} rx={rx * 0.85} ry={ry * 0.9} fill="#44276e" />
              <ellipse cx={28 + w.spread * 0.45} cy={w.y - 1.5} rx={rx * 0.85} ry={ry * 0.9} fill="#3a1e61" />
              <ellipse cx="28" cy={w.y + 3} rx="2.6" ry="3.2" fill="#4f6659" opacity="0.88" />
              <ellipse
                cx={28 - w.spread}
                cy={w.y}
                rx={rx}
                ry={ry}
                transform={`rotate(-28 ${28 - w.spread} ${w.y})`}
                fill={`url(#plav-floret-${id})`}
              />
              <ellipse
                cx={28 + w.spread}
                cy={w.y + 0.8}
                rx={rx}
                ry={ry}
                transform={`rotate(28 ${28 + w.spread} ${w.y + 0.8})`}
                fill={`url(#plav-deep-${id})`}
              />
              <ellipse
                cx={28 + (idx % 2 === 0 ? -0.8 : 0.8)}
                cy={w.y + 1.6}
                rx={rx * 0.92}
                ry={ry * 0.95}
                fill={idx < 3 ? `url(#plav-floret-${id})` : `url(#plav-deep-${id})`}
              />
              <circle cx={28 - w.spread * 0.8} cy={w.y - 1.5} r={1.1 * w.size} fill="#f5e8ff" opacity="0.7" />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

interface PavilionGardenMeadowProps {
  recipientName: string;
  senderName: string;
}

const StoneLanternPost: React.FC<{ side: 'left' | 'right' }> = ({ side }) => (
  <div
    className={`pointer-events-none absolute bottom-10 z-20 hidden sm:block ${
      side === 'left' ? 'left-[8%] lg:left-[12%]' : 'right-[8%] lg:right-[12%]'
    }`}
    aria-hidden="true"
  >
    <svg viewBox="0 0 80 150" className="h-36 w-20 overflow-visible">
      <defs>
        <radialGradient id={`post-glow-${side}`} cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#fff4cf" stopOpacity="0.85" />
          <stop offset="40%" stopColor="#eab664" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#eab664" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Warm volumetric lantern aura */}
      <circle cx="40" cy="48" r="56" fill={`url(#post-glow-${side})`} />
      {/* Iron lantern finial & pitched cap */}
      <path d="M22 36 L40 20 L58 36 Z" fill="#231932" stroke="#7d6134" strokeWidth="1.5" />
      <circle cx="40" cy="18" r="3.5" fill="#9a753f" />
      {/* Glowing glass chamber */}
      <rect x="27" y="36" width="26" height="32" rx="3" fill="#ffe9ba" stroke="#2c213d" strokeWidth="2.5" />
      <rect x="33" y="42" width="14" height="20" rx="2" fill="#fffaf0" opacity="0.92" />
      {/* Stone pillar stand */}
      <rect x="24" y="68" width="32" height="7" rx="2" fill="#3a2f4a" />
      <rect x="31" y="75" width="18" height="66" fill="#282036" />
      <rect x="22" y="138" width="36" height="10" rx="3" fill="#382d47" />
    </svg>
  </div>
);

export const PavilionGardenMeadow: React.FC<PavilionGardenMeadowProps> = ({
  recipientName,
  senderName,
}) => {
  return (
    <section
      aria-label="Twilight garden terrace and blooming border"
      data-testid="pavilion-garden-meadow"
      className="relative mx-auto mt-14 w-full max-w-6xl overflow-hidden rounded-3xl border border-[#b794f4]/20 bg-gradient-to-b from-[#170c2b]/65 via-[#1c1033]/90 to-[#11081d] pt-16 pb-6 shadow-[0_24px_60px_rgba(4,1,10,0.7)]"
    >
      {/* Soft twilight violet mist bank rising above the garden bed */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-32"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse at 50% 65%, rgba(167,139,250,0.22) 0%, rgba(92,51,148,0.08) 55%, rgba(17,8,29,0) 100%)',
        }}
      />

      {/* Twinkling Garden Fireflies hovering over the tulips & lavender */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {[
          { left: '14%', top: '34%', delay: '0.2s', size: 6 },
          { left: '24%', top: '22%', delay: '1.1s', size: 5 },
          { left: '38%', top: '28%', delay: '0.6s', size: 7 },
          { left: '52%', top: '18%', delay: '1.5s', size: 6 },
          { left: '66%', top: '32%', delay: '0.4s', size: 5 },
          { left: '78%', top: '24%', delay: '1.8s', size: 7 },
          { left: '88%', top: '36%', delay: '0.9s', size: 5 },
        ].map((fly, idx) => (
          <span
            key={idx}
            className="animate-fairy-bulb absolute rounded-full bg-[#ffe89e] shadow-[0_0_12px_rgba(255,224,130,0.9)]"
            style={{
              left: fly.left,
              top: fly.top,
              width: `${fly.size}px`,
              height: `${fly.size}px`,
              animationDelay: fly.delay,
            }}
          />
        ))}
      </div>

      {/* Flanking Warm Garden Pathway Lanterns */}
      <StoneLanternPost side="left" />
      <StoneLanternPost side="right" />

      {/* Mossy Forest Terrace & Multi-Layer Realistic Tulip + Lavender Garden Beds */}
      <div className="relative mx-auto h-48 w-full sm:h-56">
        {/* Background mossy woodland ridge & stone garden curb */}
        <svg
          viewBox="0 0 1200 180"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="meadowMossBack" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#213328" />
              <stop offset="100%" stopColor="#121c17" />
            </linearGradient>
            <linearGradient id="meadowSoilFront" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1c2c22" />
              <stop offset="55%" stopColor="#151f19" />
              <stop offset="100%" stopColor="#0f091a" />
            </linearGradient>
          </defs>
          {/* Low misty woodland foliage silhouettes */}
          <path
            d="M0 95 Q110 68 230 88 Q360 105 490 80 Q620 62 760 86 Q900 106 1050 78 Q1130 68 1200 84 L1200 180 L0 180 Z"
            fill="url(#meadowMossBack)"
            opacity="0.92"
          />
          {/* Cobblestone garden pathway edging */}
          <path
            d="M0 126 Q300 112 600 118 Q900 124 1200 112 L1200 180 L0 180 Z"
            fill="url(#meadowSoilFront)"
          />
          <path
            d="M140 132 Q600 116 1060 132"
            stroke="#5a4875"
            strokeOpacity="0.35"
            strokeWidth="2"
            fill="none"
          />
        </svg>

        {/* Back Layer Foliage & Blooms (Subtle Twilight Depth) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-8 h-44" aria-hidden="true">
          <LavenderSprig id="mb-l1" left="4%" height={138} delay="0.2s" tilt={-8} depth="back" variety="french" />
          <TulipStem id="mb-t1" left="10%" height={144} delay="0.7s" hue="plum" tilt={-6} depth="back" />
          <LavenderSprig id="mb-l2" left="17%" height={128} delay="1.2s" tilt={5} depth="back" />
          <TulipStem id="mb-t2" left="23%" height={152} delay="0.4s" hue="violet" tilt={4} depth="back" />
          <LavenderSprig id="mb-l3" left="30%" height={132} delay="1.5s" tilt={-5} depth="back" variety="french" />
          <TulipStem id="mb-t3" left="37%" height={140} delay="0.9s" hue="ivory" tilt={-3} depth="back" />
          <LavenderSprig id="mb-l4" left="58%" height={134} delay="0.3s" tilt={6} depth="back" variety="french" />
          <TulipStem id="mb-t4" left="65%" height={148} delay="1.1s" hue="mauve" tilt={-4} depth="back" flip />
          <LavenderSprig id="mb-l5" left="73%" height={130} delay="0.8s" tilt={-6} depth="back" />
          <TulipStem id="mb-t5" left="80%" height={150} delay="0.5s" hue="plum" tilt={5} depth="back" />
          <LavenderSprig id="mb-l6" left="87%" height={138} delay="1.4s" tilt={7} depth="back" variety="french" />
          <TulipStem id="mb-t6" left="92%" height={142} delay="0.2s" hue="violet" tilt={6} depth="back" flip />
        </div>

        {/* Front Lush Hero Lavender & Tulip Clusters */}
        <div className="pointer-events-none absolute inset-x-0 bottom-3 h-48" aria-hidden="true">
          {/* Left Cluster */}
          <LavenderSprig id="mf-l1" left="2%" height={158} delay="0s" scale={1.06} tilt={-9} variety="french" />
          <TulipStem id="mf-t1" left="7%" height={164} delay="0.6s" hue="violet" tilt={-5} />
          <LavenderSprig id="mf-l2" left="14%" height={148} delay="1.1s" scale={0.98} tilt={6} />
          <TulipStem id="mf-t2" left="20%" height={172} delay="0.3s" hue="ivory" tilt={-2} />
          <TulipStem id="mf-t3" left="26%" height={158} delay="1.4s" hue="mauve" tilt={7} flip />
          <LavenderSprig id="mf-l3" left="33%" height={142} delay="0.7s" scale={0.94} tilt={-4} variety="french" />

          {/* Center-Flanking Framing Blooms (leave clear space for garden stone plaque) */}
          <div className="hidden md:block">
            <TulipStem id="mf-t4" left="39%" height={145} delay="0.9s" hue="plum" tilt={-6} />
            <LavenderSprig id="mf-l4" left="57%" height={144} delay="0.5s" scale={0.95} tilt={5} />
          </div>

          {/* Right Cluster */}
          <TulipStem id="mf-t5" left="63%" height={162} delay="1.2s" hue="violet" tilt={-6} />
          <LavenderSprig id="mf-l5" left="70%" height={152} delay="0.4s" scale={1} tilt={4} variety="french" />
          <TulipStem id="mf-t6" left="76%" height={174} delay="0.8s" hue="ivory" tilt={3} flip />
          <TulipStem id="mf-t7" left="83%" height={160} delay="0.1s" hue="plum" tilt={-4} />
          <LavenderSprig id="mf-l6" left="89%" height={156} delay="1.3s" scale={1.05} tilt={8} />
          <TulipStem id="mf-t8" left="93%" height={152} delay="0.5s" hue="mauve" tilt={9} flip />
        </div>

        {/* Carved Garden Stone Plaque nestled in the center clearing */}
        <div className="relative z-30 flex h-full items-end justify-center pb-3">
          <div className="rounded-2xl border border-[#d6c2ee]/30 bg-[#1a0f2e]/88 px-5 py-2.5 text-center shadow-[0_12px_30px_rgba(0,0,0,0.65)] backdrop-blur-md">
            <p className="font-display text-base italic text-[#f5ebff] sm:text-lg">
              {recipientName.trim().toLowerCase() === 'you'
                ? '“Every photo blooms a little brighter beside you.”'
                : `“Every photo blooms a little brighter beside you, ${recipientName}.”`}
            </p>
            <p className="mt-0.5 text-[11px] font-medium tracking-[0.18em] text-[#cbb4eb] uppercase">
              Under our twilight violet trees · {senderName}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
