import React from 'react';
import { Pause, Play, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { GiftConfig, SurpriseCardId } from '../utils/gardenLogic';
import { CassettePlayer } from './CassettePlayer';

interface GardenSanctuaryProps {
  config: GiftConfig;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  openedCards: Set<SurpriseCardId>;
  onOpenCard: (cardId: SurpriseCardId) => void;
  onOpenPersonalize: () => void;
  onReplayEntrance: () => void;
  onBackToGate: () => void;
  onTogglePlay: () => void;
  onSeek: (time: number) => void;
}

const CameraCardArt: React.FC = () => (
  <svg viewBox="0 0 180 120" className="h-28 w-40 drop-shadow-sm" aria-hidden="true">
    <rect x="26" y="28" width="128" height="76" rx="14" fill="#d8c5f0" stroke="#3c2559" strokeWidth="3.5" />
    <path d="M58 28 L68 14 L112 14 L122 28 Z" fill="#cbb2eb" stroke="#3c2559" strokeWidth="3.5" strokeLinejoin="round" />
    <rect x="122" y="38" width="18" height="10" rx="3" fill="#f7f1fc" stroke="#3c2559" strokeWidth="2.5" />
    <circle cx="44" cy="43" r="4.5" fill="#7e4eac" />
    <circle cx="90" cy="67" r="27" fill="#efe6fa" stroke="#3c2559" strokeWidth="3.5" />
    <circle cx="90" cy="67" r="19" fill="#b794f4" stroke="#3c2559" strokeWidth="2.5" />
    {/* Heart inside lens */}
    <path
      d="M90 77 C90 77 78 69 78 62 C78 58 81 55 85 55 C87.5 55 89.2 56.5 90 58.2 C90.8 56.5 92.5 55 95 55 C99 55 102 58 102 62 C102 69 90 77 90 77 Z"
      fill="#7e4eac"
    />
  </svg>
);

const EnvelopeCardArt: React.FC = () => (
  <svg viewBox="0 0 180 120" className="h-28 w-40 drop-shadow-sm" aria-hidden="true">
    <rect x="24" y="22" width="132" height="82" rx="8" fill="#f5eefc" stroke="#3c2559" strokeWidth="3.5" />
    <path d="M24 25 L90 72 L156 25" fill="none" stroke="#3c2559" strokeWidth="3.5" strokeLinejoin="round" />
    <path d="M24 102 L68 62 M156 102 L112 62" stroke="#3c2559" strokeWidth="3" strokeLinecap="round" />
    {/* Wax Heart Seal */}
    <circle cx="90" cy="68" r="15" fill="#c7aee8" stroke="#3c2559" strokeWidth="2.5" />
    <path
      d="M90 76 C90 76 80 69 80 63.5 C80 60.5 82.5 58 85.5 58 C87.5 58 89.2 59.3 90 61 C90.8 59.3 92.5 58 94.5 58 C97.5 58 100 60.5 100 63.5 C100 69 90 76 90 76 Z"
      fill="#6b34a6"
    />
  </svg>
);

const RibbonBowCardArt: React.FC = () => (
  <svg viewBox="0 0 180 120" className="h-28 w-40 drop-shadow-sm" aria-hidden="true">
    {/* Ribbon tails */}
    <path d="M84 62 L58 106 L74 101 L86 68 Z" fill="#9f7aea" stroke="#3c2559" strokeWidth="3" strokeLinejoin="round" />
    <path d="M96 62 L122 106 L106 101 L94 68 Z" fill="#9f7aea" stroke="#3c2559" strokeWidth="3" strokeLinejoin="round" />
    {/* Left & right bow loops */}
    <path
      d="M84 56 C52 24 26 42 32 64 C38 84 64 78 84 60 Z"
      fill="#c4a7e7"
      stroke="#3c2559"
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
    <path
      d="M96 56 C128 24 154 42 148 64 C142 84 116 78 96 60 Z"
      fill="#c4a7e7"
      stroke="#3c2559"
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
    {/* Inner bow creases */}
    <path d="M80 57 Q56 48 45 58" stroke="#3c2559" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <path d="M100 57 Q124 48 135 58" stroke="#3c2559" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    {/* Center knot */}
    <rect x="80" y="47" width="20" height="22" rx="7" fill="#7e4eac" stroke="#3c2559" strokeWidth="3.2" />
  </svg>
);

const BouquetCardArt: React.FC = () => (
  <svg viewBox="0 0 180 120" className="h-28 w-40 drop-shadow-sm" aria-hidden="true">
    <defs>
      <linearGradient id="cardKraft" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#f5eadb" />
        <stop offset="55%" stopColor="#dfc7ab" />
        <stop offset="100%" stopColor="#bd9f80" />
      </linearGradient>
      <radialGradient id="cardTulipV" cx="40%" cy="25%" r="75%">
        <stop offset="0%" stopColor="#efe2ff" />
        <stop offset="50%" stopColor="#864fe0" />
        <stop offset="100%" stopColor="#461b82" />
      </radialGradient>
      <radialGradient id="cardTulipI" cx="40%" cy="25%" r="75%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="60%" stopColor="#f2e4d3" />
        <stop offset="100%" stopColor="#bfa58c" />
      </radialGradient>
    </defs>
    {/* Back linen collar */}
    <path d="M58 62 Q90 50 122 62 L103 94 L77 94 Z" fill="#faf4eb" />
    {/* Eucalyptus leaves */}
    <path d="M78 68 C62 58 50 45 48 36 C58 43 69 54 81 66 Z" fill="#4f7358" />
    <path d="M102 68 C118 58 130 45 132 36 C122 43 111 54 99 66 Z" fill="#5e8568" />
    {/* Dense lavender spikes */}
    <g transform="translate(65, 42) rotate(-22)">
      <line x1="0" y1="26" x2="0" y2="-20" stroke="#53735b" strokeWidth="1.8" />
      {[-18, -13, -8, -3, 2].map((y) => (
        <g key={y}>
          <ellipse cx="-2.4" cy={y} rx="2.1" ry="3.2" fill="#b78ef2" />
          <ellipse cx="2.4" cy={y + 0.5} rx="2.1" ry="3.2" fill="#7c47cc" />
        </g>
      ))}
    </g>
    <g transform="translate(115, 42) rotate(22)">
      <line x1="0" y1="26" x2="0" y2="-20" stroke="#53735b" strokeWidth="1.8" />
      {[-18, -13, -8, -3, 2].map((y) => (
        <g key={y}>
          <ellipse cx="-2.4" cy={y} rx="2.1" ry="3.2" fill="#7c47cc" />
          <ellipse cx="2.4" cy={y + 0.5} rx="2.1" ry="3.2" fill="#c7a7f7" />
        </g>
      ))}
    </g>
    {/* Layered Tulips */}
    <g transform="translate(74, 52) rotate(-14)">
      <path d="M0 0 C-10 -2 -12 -16 -9 -26 C-6 -21 -3 -20 0 -29 C3 -20 6 -21 9 -26 C12 -16 10 -2 0 0 Z" fill="#461b82" />
      <path d="M0 0 C-7 -1 -8 -14 -6 -25 C-3 -29 0 -30 0 -30 C0 -30 3 -29 6 -25 C8 -14 7 -1 0 0 Z" fill="url(#cardTulipV)" />
    </g>
    <g transform="translate(106, 52) rotate(14)">
      <path d="M0 0 C-10 -2 -12 -16 -9 -26 C-6 -21 -3 -20 0 -29 C3 -20 6 -21 9 -26 C12 -16 10 -2 0 0 Z" fill="#bfa58c" />
      <path d="M0 0 C-7 -1 -8 -14 -6 -25 C-3 -29 0 -30 0 -30 C0 -30 3 -29 6 -25 C8 -14 7 -1 0 0 Z" fill="url(#cardTulipI)" />
    </g>
    <g transform="translate(90, 48)">
      <path d="M0 0 C-11 -2 -13 -18 -9 -29 C-6 -23 -3 -22 0 -32 C3 -22 6 -23 9 -29 C13 -18 11 -2 0 0 Z" fill="#5b28a3" />
      <path d="M0 0 C-8 -1 -9 -16 -7 -28 C-4 -32 0 -33 0 -33 C0 -33 4 -32 7 -28 C9 -16 8 -1 0 0 Z" fill="url(#cardTulipV)" />
    </g>
    {/* Folded Kraft Wrap & Satin Ribbon */}
    <path d="M66 64 L90 112 L100 72 Z" fill="#d9be9f" />
    <path d="M114 64 L90 112 L80 72 Z" fill="url(#cardKraft)" />
    <path d="M78 86 Q90 91 102 86" stroke="#6f39b5" strokeWidth="3.2" fill="none" />
    <circle cx="90" cy="88" r="3" fill="#4f2287" />
  </svg>
);

const SURPRISE_CARDS: Array<{
  id: SurpriseCardId;
  title: string;
  subtitle: string;
  Art: React.FC;
}> = [
  {
    id: 'memories',
    title: 'Photo Memories',
    subtitle: 'Captured chapters together',
    Art: CameraCardArt,
  },
  {
    id: 'letter',
    title: 'A Letter For You',
    subtitle: 'Words sealed with love',
    Art: EnvelopeCardArt,
  },
  {
    id: 'reasons',
    title: 'Reasons I Love You',
    subtitle: 'Untie the ribbon for a surprise',
    Art: RibbonBowCardArt,
  },
  {
    id: 'bouquet',
    title: 'Lavender & Tulips',
    subtitle: 'Tap each bloom for a note',
    Art: BouquetCardArt,
  },
];

const AMBIENT_PETALS = [
  { left: '8%', delay: '0s', duration: '15s', size: 10 },
  { left: '22%', delay: '-4s', duration: '18s', size: 8 },
  { left: '38%', delay: '-9s', duration: '14s', size: 11 },
  { left: '58%', delay: '-2s', duration: '17s', size: 9 },
  { left: '74%', delay: '-7s', duration: '16s', size: 10 },
  { left: '91%', delay: '-11s', duration: '19s', size: 8 },
];

export const GardenSanctuary: React.FC<GardenSanctuaryProps> = ({
  config,
  isPlaying,
  currentTime,
  duration,
  openedCards,
  onOpenCard,
  onOpenPersonalize,
  onReplayEntrance,
  onBackToGate,
  onTogglePlay,
  onSeek,
}) => {
  return (
    <div
      data-testid="garden-sanctuary"
      className="animate-garden-reveal relative min-h-screen w-full overflow-x-hidden bg-gradient-to-b from-[#f6f1fc] via-[#efe6fa] to-[#e7dbf7] text-[#231438]"
    >
      {/* Subtle Drifting Lavender Petals Inside the Garden */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        {AMBIENT_PETALS.map((p, idx) => (
          <div
            key={idx}
            className="absolute top-0 rounded-full bg-[#b794f4]/35"
            style={{
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size * 0.6}px`,
              animation: `floatPetal ${p.duration} linear infinite`,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      {/* 3-Zone Top Navigation Bar */}
      <header className="relative z-10 mx-auto max-w-5xl border-b border-[#d9c9ee] px-4 py-3.5 sm:px-8 sm:py-4">
        <div className="flex items-center justify-between gap-3 sm:gap-8">
          <span className="font-display text-lg font-semibold tracking-tight text-[#231438] whitespace-nowrap shrink-0 sm:text-xl">
            The Violet Garden
          </span>

          <nav className="hidden items-center gap-6 text-sm font-medium text-[#5f4980] sm:flex">
            <button
              type="button"
              onClick={onBackToGate}
              className="transition hover:text-[#231438] hover:underline whitespace-nowrap shrink-0"
            >
              Front Gate
            </button>
            <button
              type="button"
              onClick={onReplayEntrance}
              className="inline-flex items-center gap-1.5 transition hover:text-[#231438] hover:underline whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Replay Bloom</span>
            </button>
            <button
              type="button"
              onClick={onOpenPersonalize}
              className="inline-flex items-center gap-1.5 transition hover:text-[#231438] hover:underline whitespace-nowrap shrink-0"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Personalize</span>
            </button>
          </nav>

          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause Music' : 'Play Music'}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#5a2d8c] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#492274] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5a2d8c] whitespace-nowrap shrink-0 sm:px-4"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                <span>Pause</span>
                <span className="hidden sm:inline">Music</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" />
                <span>Play</span>
                <span className="hidden sm:inline">Music</span>
              </>
            )}
          </button>
        </div>

        {/* Mobile Secondary Controls Row (prevents clipping on 390px viewports) */}
        <nav
          aria-label="Garden actions"
          className="mt-2.5 flex items-center justify-center gap-5 border-t border-[#e5d8f5] pt-2 text-xs font-medium text-[#5f4980] sm:hidden"
        >
          <button
            type="button"
            onClick={onBackToGate}
            className="transition hover:text-[#231438] whitespace-nowrap"
          >
            Front Gate
          </button>
          <button
            type="button"
            onClick={onReplayEntrance}
            className="inline-flex items-center gap-1 transition hover:text-[#231438] whitespace-nowrap"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Replay Bloom</span>
          </button>
          <button
            type="button"
            onClick={onOpenPersonalize}
            className="inline-flex items-center gap-1 transition hover:text-[#231438] whitespace-nowrap"
          >
            <SlidersHorizontal className="h-3 w-3" />
            <span>Personalize</span>
          </button>
        </nav>
      </header>

      {/* Main Content */}
      <main className="relative z-10 mx-auto max-w-4xl px-6 py-6 sm:px-8 sm:py-8">
        {/* Editorial Header Matching Attached Reference Photo */}
        <div className="text-center">
          <p className="text-xs font-medium tracking-[0.2em] text-[#6d4f96] uppercase">
            For {config.recipientName}
          </p>
          <h1 className="font-display mt-1 text-4xl font-bold tracking-tight text-[#231438] sm:text-5xl">
            Made just for you
          </h1>
          <p className="mt-1.5 text-sm text-[#5c467d] sm:text-base">
            Tap a card to open your surprise
          </p>
        </div>

        {/* 2x2 Interactive Illustrated Surprise Cards */}
        <div className="mx-auto mt-6 grid max-w-2xl grid-cols-1 gap-5 sm:grid-cols-2">
          {SURPRISE_CARDS.map((card, index) => {
            const { Art } = card;
            const isOpened = openedCards.has(card.id);
            const subtleTilt =
              index === 3 ? 'sm:rotate-[1.5deg]' : index === 0 ? 'sm:-rotate-[1deg]' : '';

            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onOpenCard(card.id)}
                className={`group relative flex flex-col items-center justify-center rounded-2xl border-2 border-[#3c2559]/80 bg-[#e9dcf8] px-5 py-5 text-center shadow-[0_10px_24px_rgba(60,37,89,0.08)] transition duration-200 hover:-translate-y-1.5 hover:rotate-0 hover:bg-[#e3d2f6] hover:shadow-[0_18px_36px_rgba(74,42,115,0.16)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5a2d8c] ${subtleTilt}`}
              >
                <div className="transition-transform duration-300 group-hover:scale-105">
                  <Art />
                </div>
                <h2 className="font-display mt-2 text-2xl font-semibold text-[#231438]">
                  {card.title}
                </h2>
                <p className="mt-0.5 text-xs font-medium text-[#5c467d]">
                  {card.subtitle}
                  {isOpened ? ' · Opened' : ''}
                </p>
              </button>
            );
          })}
        </div>

        {/* Cassette Tape Player ("Songs for you" from video reveal) */}
        <CassettePlayer
          recipientName={config.recipientName}
          senderName={config.senderName}
          isPlaying={isPlaying}
          currentTime={currentTime}
          duration={duration}
          onTogglePlay={onTogglePlay}
          onSeek={onSeek}
        />

        <footer className="mt-7 text-center text-xs text-[#6f5891]">
          Picked with lavender, tulips &amp; love · {config.senderName}
        </footer>
      </main>
    </div>
  );
};
