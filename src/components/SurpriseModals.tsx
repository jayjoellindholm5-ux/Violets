import React, { useEffect, useState } from 'react';
import { ChevronRight, RotateCw, X } from 'lucide-react';
import {
  BOUQUET_FLOWERS,
  FlowerNote,
  getNextReasonIndex,
  GiftConfig,
  SurpriseCardId,
} from '../utils/gardenLogic';

interface SurpriseModalProps {
  activeCard: SurpriseCardId | null;
  config: GiftConfig;
  onClose: () => void;
}

export const SurpriseModal: React.FC<SurpriseModalProps> = ({
  activeCard,
  config,
  onClose,
}) => {
  const [reasonIndex, setReasonIndex] = useState(0);
  const [selectedFlower, setSelectedFlower] = useState<FlowerNote>(BOUQUET_FLOWERS[0]);
  const [letterOpened, setLetterOpened] = useState(true);

  useEffect(() => {
    if (!activeCard) return;
    setLetterOpened(true);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCard, onClose]);

  if (!activeCard) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#140b24]/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="surprise-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="animate-envelope-unfold relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#cbb6e6] bg-[#faf7fe] p-6 text-[#231438] shadow-2xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close surprise modal"
          className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d6c5eb] bg-white text-[#3c2559] transition hover:bg-[#efe6fa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5a2d8c]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* 2. Love Letter */}
        {activeCard === 'letter' && (
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[#6d4f96] uppercase">
              A Letter For {config.recipientName}
            </p>
            <h2 id="surprise-modal-title" className="font-display mt-1 text-3xl font-semibold">
              {config.letterTitle}
            </h2>

            {letterOpened && (
              <div className="mt-5 rounded-xl border border-[#decff2] bg-gradient-to-b from-[#fffdf9] to-[#f8f2fc] p-6 shadow-inner sm:p-8">
                <p className="font-display text-lg italic text-[#5a2d8c]">
                  {config.recipientName.trim().toLowerCase() === 'you'
                    ? 'To you,'
                    : `Dearest ${config.recipientName},`}
                </p>
                <div className="mt-4 space-y-4 text-sm leading-relaxed whitespace-pre-line text-[#2f1d4a] sm:text-base">
                  {config.letterBody}
                </div>
                <p className="font-display mt-6 text-right text-xl font-semibold italic text-[#4a2575]">
                  — {config.senderName}
                </p>
              </div>
            )}
          </div>
        )}

        {/* 3. Reasons I Love You */}
        {activeCard === 'reasons' && (
          <div className="text-center">
            <p className="text-xs font-medium tracking-[0.18em] text-[#6d4f96] uppercase">
              Untied With A Violet Ribbon
            </p>
            <h2 id="surprise-modal-title" className="font-display mt-1 text-3xl font-semibold">
              Reasons I Adore You
            </h2>
            <p className="mt-1 text-xs text-[#6f5891] tabular-nums">
              Note {reasonIndex + 1} of {config.reasons.length}
            </p>

            <div className="mx-auto mt-6 flex min-h-[170px] max-w-lg items-center justify-center rounded-2xl border border-[#d6c4ee] bg-gradient-to-br from-white via-[#f8f2fd] to-[#efe4fa] p-7 shadow-sm">
              <p className="font-display text-2xl leading-snug font-medium text-[#231438] sm:text-3xl">
                “{config.reasons[reasonIndex]}”
              </p>
            </div>

            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setReasonIndex((prev) => getNextReasonIndex(prev, config.reasons.length))
                }
                className="inline-flex items-center gap-2 rounded-full bg-[#5a2d8c] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#492274] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5a2d8c]"
              >
                <RotateCw className="h-4 w-4" />
                <span>Next Reason</span>
              </button>
            </div>
          </div>
        )}

        {/* 4. Interactive Lavender & Tulip Bouquet */}
        {activeCard === 'bouquet' && (
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[#6d4f96] uppercase">
              Botanical Keepsake
            </p>
            <h2 id="surprise-modal-title" className="font-display mt-1 text-3xl font-semibold">
              Your Lavender &amp; Tulip Bouquet
            </h2>
            <p className="mt-1.5 text-sm text-[#5f4980]">
              Tap any flower below to read the note tucked inside its petals.
            </p>

            <div className="mt-6 grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
              {/* Realistic Interactive Botanical Bouquet */}
              <div
                className="flex justify-center rounded-2xl border border-[#d9c8ef] p-4 sm:col-span-6"
                style={{
                  background:
                    'radial-gradient(circle at 50% 42%, #ffffff 0%, #f5eefc 65%, #eadcf9 100%)',
                }}
              >
                <svg viewBox="0 0 280 300" className="h-72 w-64 overflow-visible">
                  <defs>
                    <radialGradient id="bqWrapShadow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#3b2063" stopOpacity="0.24" />
                      <stop offset="100%" stopColor="#3b2063" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="linenBack" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#fffdf9" />
                      <stop offset="65%" stopColor="#efe2d2" />
                      <stop offset="100%" stopColor="#d4bea5" />
                    </linearGradient>
                    <linearGradient id="kraftLeft" x1="0" y1="0" x2="1" y2="0.8">
                      <stop offset="0%" stopColor="#f2e4d3" />
                      <stop offset="55%" stopColor="#dfc7ad" />
                      <stop offset="100%" stopColor="#bfa284" />
                    </linearGradient>
                    <linearGradient id="kraftRight" x1="1" y1="0" x2="0" y2="0.9">
                      <stop offset="0%" stopColor="#f8eee2" />
                      <stop offset="50%" stopColor="#e5d0b7" />
                      <stop offset="100%" stopColor="#c7aa8c" />
                    </linearGradient>
                    <linearGradient id="satinRibbon" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#a779eb" />
                      <stop offset="50%" stopColor="#6c36ad" />
                      <stop offset="100%" stopColor="#461d78" />
                    </linearGradient>

                    {/* Tulip Petal Gradients */}
                    <radialGradient id="bqRoyalCenter" cx="40%" cy="22%" r="78%">
                      <stop offset="0%" stopColor="#f2e5ff" />
                      <stop offset="35%" stopColor="#b282f0" />
                      <stop offset="75%" stopColor="#723cc4" />
                      <stop offset="100%" stopColor="#41197d" />
                    </radialGradient>
                    <linearGradient id="bqRoyalSide" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#d9bdfa" />
                      <stop offset="60%" stopColor="#7d48cf" />
                      <stop offset="100%" stopColor="#3f1975" />
                    </linearGradient>

                    <radialGradient id="bqPlumCenter" cx="42%" cy="24%" r="76%">
                      <stop offset="0%" stopColor="#dfc4fc" />
                      <stop offset="38%" stopColor="#864fc7" />
                      <stop offset="78%" stopColor="#4e2087" />
                      <stop offset="100%" stopColor="#280b4d" />
                    </radialGradient>
                    <linearGradient id="bqPlumSide" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#b585eb" />
                      <stop offset="65%" stopColor="#582594" />
                      <stop offset="100%" stopColor="#290d4f" />
                    </linearGradient>

                    <radialGradient id="bqIvoryCenter" cx="40%" cy="22%" r="78%">
                      <stop offset="0%" stopColor="#ffffff" />
                      <stop offset="40%" stopColor="#fbf4ea" />
                      <stop offset="78%" stopColor="#e3d0ba" />
                      <stop offset="100%" stopColor="#baa086" />
                    </radialGradient>
                    <linearGradient id="bqIvorySide" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#fffdf9" />
                      <stop offset="60%" stopColor="#e8d6c1" />
                      <stop offset="100%" stopColor="#b39a81" />
                    </linearGradient>

                    <radialGradient id="bqLavFloret" cx="35%" cy="30%" r="70%">
                      <stop offset="0%" stopColor="#f3e6ff" />
                      <stop offset="48%" stopColor="#a77ee6" />
                      <stop offset="100%" stopColor="#582c94" />
                    </radialGradient>
                    <radialGradient id="bqLavDeep" cx="40%" cy="30%" r="70%">
                      <stop offset="0%" stopColor="#d5b8fa" />
                      <stop offset="55%" stopColor="#7a4ac4" />
                      <stop offset="100%" stopColor="#3f1c70" />
                    </radialGradient>
                  </defs>

                  {/* Soft Ground Shadow under Bouquet */}
                  <ellipse cx="140" cy="284" rx="54" ry="10" fill="url(#bqWrapShadow)" />

                  {/* Back Flared Florist Linen Paper Collar */}
                  <path
                    d="M58 142 Q100 112 140 120 Q180 112 222 142 L176 218 L104 218 Z"
                    fill="url(#linenBack)"
                  />
                  <path
                    d="M74 152 Q140 132 206 152 L172 214 L108 214 Z"
                    fill="#f8f3eb"
                    opacity="0.88"
                  />

                  {/* Back Eucalyptus & Tulip Leaves Fanning Out */}
                  <g opacity="0.92">
                    <path d="M126 172 C88 144 60 110 56 80 C76 98 102 128 130 166 Z" fill="#46694f" />
                    <path d="M154 172 C192 144 220 110 224 80 C204 98 178 128 150 166 Z" fill="#547a5e" />
                    <ellipse cx="76" cy="118" rx="11" ry="6.5" transform="rotate(-38 76 118)" fill="#6e9478" />
                    <ellipse cx="92" cy="134" rx="10" ry="6" transform="rotate(-24 92 134)" fill="#597d62" />
                    <ellipse cx="204" cy="118" rx="11" ry="6.5" transform="rotate(38 204 118)" fill="#789e82" />
                    <ellipse cx="188" cy="134" rx="10" ry="6" transform="rotate(24 188 134)" fill="#5f8569" />
                  </g>

                  {/* 2. French Lavender (Left Tall Spike) */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label="Inspect French Lavender"
                    onClick={() => setSelectedFlower(BOUQUET_FLOWERS[1])}
                    onKeyDown={(e) => e.key === 'Enter' && setSelectedFlower(BOUQUET_FLOWERS[1])}
                    className="cursor-pointer transition-all duration-200 hover:brightness-105"
                    style={{
                      filter:
                        selectedFlower.id === 'french-lavender'
                          ? 'drop-shadow(0 0 10px rgba(139,92,246,0.65))'
                          : 'drop-shadow(0 3px 6px rgba(35,20,56,0.18))',
                    }}
                  >
                    <g transform="translate(86, 94) rotate(-22)">
                      <line x1="0" y1="88" x2="0" y2="-48" stroke="#577860" strokeWidth="2.8" strokeLinecap="round" />
                      {/* French lavender rabbit-ear crown bracts */}
                      <path d="M0 -48 C-6 -58 -10 -64 -8 -67 C-3 -65 0 -57 0 -49 Z" fill="#cfaef7" />
                      <path d="M0 -48 C6 -58 10 -64 8 -67 C3 -65 0 -57 0 -49 Z" fill="#b78bed" />
                      <path d="M0 -49 C-2 -59 -1 -65 0 -68 C1 -65 2 -59 0 -49 Z" fill="#ead8ff" />
                      {[-42, -34, -26, -18, -10, -2, 6, 14].map((y, idx) => (
                        <g key={y}>
                          <ellipse cx="0" cy={y + 2} rx="2.6" ry="3.2" fill="#4f6b58" />
                          <ellipse
                            cx="-4.8"
                            cy={y}
                            rx="3.3"
                            ry="4.8"
                            transform={`rotate(-26 -4.8 ${y})`}
                            fill="url(#bqLavFloret)"
                          />
                          <ellipse
                            cx="4.8"
                            cy={y + 0.6}
                            rx="3.3"
                            ry="4.8"
                            transform={`rotate(26 4.8 ${y + 0.6})`}
                            fill="url(#bqLavDeep)"
                          />
                          <ellipse
                            cx={idx % 2 === 0 ? -0.8 : 0.8}
                            cy={y + 1.4}
                            rx="3.1"
                            ry="4.5"
                            fill={idx < 3 ? 'url(#bqLavFloret)' : 'url(#bqLavDeep)'}
                          />
                        </g>
                      ))}
                    </g>
                  </g>

                  {/* 4. English Lavender (Right Tall Spike) */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label="Inspect English Lavender"
                    onClick={() => setSelectedFlower(BOUQUET_FLOWERS[3])}
                    onKeyDown={(e) => e.key === 'Enter' && setSelectedFlower(BOUQUET_FLOWERS[3])}
                    className="cursor-pointer transition-all duration-200 hover:brightness-105"
                    style={{
                      filter:
                        selectedFlower.id === 'english-lavender'
                          ? 'drop-shadow(0 0 10px rgba(139,92,246,0.65))'
                          : 'drop-shadow(0 3px 6px rgba(35,20,56,0.18))',
                    }}
                  >
                    <g transform="translate(194, 96) rotate(22)">
                      <line x1="0" y1="88" x2="0" y2="-46" stroke="#577860" strokeWidth="2.8" strokeLinecap="round" />
                      {[-44, -36, -28, -20, -12, -4, 4, 12, 20].map((y, idx) => (
                        <g key={y}>
                          <ellipse cx="0" cy={y + 2} rx="2.5" ry="3.1" fill="#4f6b58" />
                          <ellipse
                            cx="-4.5"
                            cy={y}
                            rx="3.1"
                            ry="4.5"
                            transform={`rotate(-24 -4.5 ${y})`}
                            fill="url(#bqLavDeep)"
                          />
                          <ellipse
                            cx="4.5"
                            cy={y + 0.6}
                            rx="3.1"
                            ry="4.5"
                            transform={`rotate(24 4.5 ${y + 0.6})`}
                            fill="url(#bqLavFloret)"
                          />
                          <ellipse
                            cx={idx % 2 === 0 ? 0.6 : -0.6}
                            cy={y + 1.2}
                            rx="3"
                            ry="4.3"
                            fill={idx < 3 ? 'url(#bqLavFloret)' : 'url(#bqLavDeep)'}
                          />
                        </g>
                      ))}
                    </g>
                  </g>

                  {/* 1. Royal Violet Tulip (Center Tall Hero Bloom) */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label="Inspect Royal Violet Tulip"
                    onClick={() => setSelectedFlower(BOUQUET_FLOWERS[0])}
                    onKeyDown={(e) => e.key === 'Enter' && setSelectedFlower(BOUQUET_FLOWERS[0])}
                    className="cursor-pointer transition-all duration-200 hover:brightness-105"
                    style={{
                      filter:
                        selectedFlower.id === 'royal-tulip'
                          ? 'drop-shadow(0 0 11px rgba(124,77,255,0.62))'
                          : 'drop-shadow(0 4px 8px rgba(35,20,56,0.2))',
                    }}
                  >
                    <path d="M140 176 Q138 134 140 96" stroke="#4d7057" strokeWidth="4.6" fill="none" />
                    <ellipse cx="140" cy="96" rx="6" ry="4" fill="#638067" />
                    {/* Back depth */}
                    <path d="M126 60 C128 40 135 32 140 32 C145 32 152 40 154 60 C154 80 146 93 140 93 C134 93 126 80 126 60 Z" fill="#3a166b" />
                    <ellipse cx="140" cy="50" rx="4" ry="7" fill="#ebd088" opacity="0.4" />
                    {/* Left & Right cupped petals */}
                    <path d="M139 95 C120 93 113 68 117 44 C119 34 126 31 131 39 C136 53 138 76 139 95 Z" fill="url(#bqRoyalSide)" />
                    <path d="M141 95 C160 93 167 68 163 44 C161 34 154 31 149 39 C144 53 142 76 141 95 Z" fill="#55279c" />
                    {/* Center cupped petal with veins & rim */}
                    <path d="M140 96 C126 94 122 70 126 46 C129 33 135 28 140 27 C145 28 151 33 154 46 C158 70 154 94 140 96 Z" fill="url(#bqRoyalCenter)" />
                    <path d="M140 91 V31 M134 90 Q132 62 133 38 M146 90 Q148 62 147 38" stroke="#c8a8f5" strokeOpacity="0.42" strokeWidth="0.9" fill="none" />
                    <path d="M127 45 C130 33 135 28.5 140 27.5 C145 28.5 150 33 153 45" stroke="#f7eeff" strokeOpacity="0.72" strokeWidth="1.2" fill="none" />
                  </g>

                  {/* 5. Deep Plum Tulip (Left Lower) */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label="Inspect Deep Plum Tulip"
                    onClick={() => setSelectedFlower(BOUQUET_FLOWERS[4])}
                    onKeyDown={(e) => e.key === 'Enter' && setSelectedFlower(BOUQUET_FLOWERS[4])}
                    className="cursor-pointer transition-all duration-200 hover:brightness-105"
                    style={{
                      filter:
                        selectedFlower.id === 'plum-tulip'
                          ? 'drop-shadow(0 0 11px rgba(91,33,182,0.65))'
                          : 'drop-shadow(0 4px 8px rgba(35,20,56,0.22))',
                    }}
                  >
                    <g transform="translate(97, 128) rotate(-18)">
                      <path d="M0 54 Q-2 26 0 0" stroke="#45664e" strokeWidth="4.2" fill="none" />
                      <ellipse cx="0" cy="0" rx="5.5" ry="3.5" fill="#59755d" />
                      <path d="M-12 -30 C-10 -48 -4 -55 0 -55 C4 -55 10 -48 12 -30 C12 -12 5 -1 0 -1 C-5 -1 -12 -12 -12 -30 Z" fill="#250b47" />
                      <path d="M-1 0 C-18 -2 -23 -24 -20 -45 C-18 -54 -12 -56 -7 -49 C-3 -37 -1 -16 -1 0 Z" fill="url(#bqPlumSide)" />
                      <path d="M1 0 C18 -2 23 -24 20 -45 C18 -54 12 -56 7 -49 C3 -37 1 -16 1 0 Z" fill="#3a146b" />
                      <path d="M0 1 C-13 -1 -16 -22 -12 -43 C-9 -54 -4 -59 0 -60 C4 -59 9 -54 12 -43 C16 -22 13 -1 0 1 Z" fill="url(#bqPlumCenter)" />
                      <path d="M-11 -44 C-8 -54 -4 -58 0 -59 C4 -58 8 -54 11 -44" stroke="#e4cffc" strokeOpacity="0.65" strokeWidth="1.1" fill="none" />
                    </g>
                  </g>

                  {/* 3. Champagne Ivory Tulip (Right Lower) */}
                  <g
                    role="button"
                    tabIndex={0}
                    aria-label="Inspect Champagne Ivory Tulip"
                    onClick={() => setSelectedFlower(BOUQUET_FLOWERS[2])}
                    onKeyDown={(e) => e.key === 'Enter' && setSelectedFlower(BOUQUET_FLOWERS[2])}
                    className="cursor-pointer transition-all duration-200 hover:brightness-105"
                    style={{
                      filter:
                        selectedFlower.id === 'champagne-tulip'
                          ? 'drop-shadow(0 0 11px rgba(180,145,105,0.7))'
                          : 'drop-shadow(0 4px 8px rgba(35,20,56,0.18))',
                    }}
                  >
                    <g transform="translate(182, 126) rotate(17)">
                      <path d="M0 54 Q2 26 0 0" stroke="#53755c" strokeWidth="4.2" fill="none" />
                      <ellipse cx="0" cy="0" rx="5.5" ry="3.5" fill="#67826b" />
                      <path d="M-12 -30 C-10 -48 -4 -55 0 -55 C4 -55 10 -48 12 -30 C12 -12 5 -1 0 -1 C-5 -1 -12 -12 -12 -30 Z" fill="#9c846d" />
                      <path d="M-1 0 C-18 -2 -23 -24 -20 -45 C-18 -54 -12 -56 -7 -49 C-3 -37 -1 -16 -1 0 Z" fill="url(#bqIvorySide)" />
                      <path d="M1 0 C18 -2 23 -24 20 -45 C18 -54 12 -56 7 -49 C3 -37 1 -16 1 0 Z" fill="#c7b097" />
                      <path d="M0 1 C-13 -1 -16 -22 -12 -43 C-9 -54 -4 -59 0 -60 C4 -59 9 -54 12 -43 C16 -22 13 -1 0 1 Z" fill="url(#bqIvoryCenter)" />
                      <path d="M0 -3 V-55 M-5 -4 Q-7 -28 -6 -48 M5 -4 Q7 -28 6 -48" stroke="#cbb8a3" strokeOpacity="0.45" strokeWidth="0.9" fill="none" />
                      <path d="M-11 -44 C-8 -54 -4 -58 0 -59 C4 -58 8 -54 11 -44" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1.2" fill="none" />
                    </g>
                  </g>

                  {/* Front Layered Florist Kraft Paper Cone & Folded Collar */}
                  <g>
                    {/* Left folded kraft sheet */}
                    <path
                      d="M70 158 L140 278 L158 176 Q116 164 70 158 Z"
                      fill="url(#kraftLeft)"
                    />
                    {/* Right overlapping folded kraft sheet */}
                    <path
                      d="M210 158 L140 278 L118 182 Q164 166 210 158 Z"
                      fill="url(#kraftRight)"
                    />
                    {/* Soft folded paper edge highlight */}
                    <path
                      d="M118 182 Q164 166 210 158"
                      stroke="#fff8ef"
                      strokeOpacity="0.7"
                      strokeWidth="1.5"
                      fill="none"
                    />
                    <path
                      d="M118 182 L140 278"
                      stroke="#a68a6d"
                      strokeOpacity="0.45"
                      strokeWidth="1.2"
                      fill="none"
                    />

                    {/* Violet Satin Silk Ribbon & Realistic Tied Bow */}
                    <path
                      d="M107 216 Q140 227 173 216 L169 227 Q140 237 111 227 Z"
                      fill="url(#satinRibbon)"
                    />
                    {/* Ribbon Tails */}
                    <path d="M136 226 L121 268 L131 263 L140 229 Z" fill="#5e2d9c" />
                    <path d="M144 226 L159 268 L149 263 L140 229 Z" fill="#7c48c4" />
                    {/* Satin Bow Loops */}
                    <path
                      d="M136 221 C116 205 103 215 108 227 C113 238 127 232 137 224 Z"
                      fill="url(#satinRibbon)"
                    />
                    <path
                      d="M144 221 C164 205 177 215 172 227 C167 238 153 232 143 224 Z"
                      fill="url(#satinRibbon)"
                    />
                    {/* Center Ribbon Knot */}
                    <rect x="133" y="216" width="14" height="14" rx="5" fill="#4f2287" />
                    <ellipse cx="139" cy="221" rx="4" ry="2" fill="#c49ef7" opacity="0.45" />
                  </g>
                </svg>
              </div>

              {/* Selected Bloom Details & Selector List */}
              <div className="flex flex-col gap-4 sm:col-span-6">
                <div className="rounded-xl border border-[#d6c4ee] bg-white p-5 shadow-sm">
                  <p className="text-xs font-medium text-[#6f5891]">{selectedFlower.variety}</p>
                  <h3 className="font-display mt-0.5 text-2xl font-semibold text-[#231438]">
                    {selectedFlower.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#5a2d8c]">
                    Symbolism: {selectedFlower.meaning}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#3c2559]">
                    “{selectedFlower.note}”
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {BOUQUET_FLOWERS.map((flower) => (
                    <button
                      key={flower.id}
                      type="button"
                      onClick={() => setSelectedFlower(flower)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                        selectedFlower.id === flower.id
                          ? 'border-[#5a2d8c] bg-[#5a2d8c] text-white'
                          : 'border-[#d6c4ee] bg-white text-[#3c2559] hover:bg-[#efe6fa]'
                      }`}
                    >
                      <span>{flower.name}</span>
                      <ChevronRight className="h-3 w-3" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

interface PersonalizeModalProps {
  open: boolean;
  config: GiftConfig;
  onClose: () => void;
  onSave: (updated: GiftConfig) => void;
}

export const PersonalizeModal: React.FC<PersonalizeModalProps> = ({
  open,
  config,
  onClose,
  onSave,
}) => {
  const [recipientName, setRecipientName] = useState(config.recipientName);
  const [senderName, setSenderName] = useState(config.senderName);
  const [gateGreeting, setGateGreeting] = useState(config.gateGreeting);
  const [letterTitle, setLetterTitle] = useState(config.letterTitle);
  const [letterBody, setLetterBody] = useState(config.letterBody);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!open) return;
    setRecipientName(config.recipientName);
    setSenderName(config.senderName);
    setGateGreeting(config.gateGreeting);
    setLetterTitle(config.letterTitle);
    setLetterBody(config.letterBody);
    setErrorMsg('');
  }, [open, config]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipientName.trim() || !senderName.trim() || !letterBody.trim()) {
      setErrorMsg('Please fill in her name, your signature, and the letter message.');
      return;
    }
    onSave({
      ...config,
      recipientName: recipientName.trim(),
      senderName: senderName.trim(),
      gateGreeting: gateGreeting.trim() || config.gateGreeting,
      letterTitle: letterTitle.trim() || config.letterTitle,
      letterBody: letterBody.trim(),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#140b24]/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="personalize-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#cbb6e6] bg-[#faf7fe] p-6 text-[#231438] shadow-2xl sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close personalize modal"
          className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d6c5eb] bg-white text-[#3c2559] transition hover:bg-[#efe6fa]"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="text-xs font-medium tracking-[0.18em] text-[#6d4f96] uppercase">
          Customize Gift
        </p>
        <h2 id="personalize-modal-title" className="font-display mt-1 text-3xl font-semibold">
          Personalize Your Message
        </h2>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {errorMsg && (
            <p role="alert" className="rounded-lg bg-red-100 px-3 py-2 text-xs font-medium text-red-900">
              {errorMsg}
            </p>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="recipient-name" className="block text-xs font-semibold text-[#3c2559]">
                Her Name
              </label>
              <input
                id="recipient-name"
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#d2c0ea] bg-white px-3 py-2 text-sm text-[#231438] focus:border-[#5a2d8c] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="sender-name" className="block text-xs font-semibold text-[#3c2559]">
                Your Signature
              </label>
              <input
                id="sender-name"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#d2c0ea] bg-white px-3 py-2 text-sm text-[#231438] focus:border-[#5a2d8c] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="gate-greeting" className="block text-xs font-semibold text-[#3c2559]">
              Front Gate Note
            </label>
            <input
              id="gate-greeting"
              type="text"
              value={gateGreeting}
              onChange={(e) => setGateGreeting(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#d2c0ea] bg-white px-3 py-2 text-sm text-[#231438] focus:border-[#5a2d8c] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="letter-title" className="block text-xs font-semibold text-[#3c2559]">
              Letter Headline
            </label>
            <input
              id="letter-title"
              type="text"
              value={letterTitle}
              onChange={(e) => setLetterTitle(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#d2c0ea] bg-white px-3 py-2 text-sm text-[#231438] focus:border-[#5a2d8c] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="letter-body" className="block text-xs font-semibold text-[#3c2559]">
              Love Letter Message
            </label>
            <textarea
              id="letter-body"
              rows={5}
              value={letterBody}
              onChange={(e) => setLetterBody(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#d2c0ea] bg-white px-3 py-2 text-sm text-[#231438] focus:border-[#5a2d8c] focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[#d2c0ea] px-5 py-2 text-xs font-semibold text-[#4a2b73] hover:bg-[#efe6fa]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-full bg-[#5a2d8c] px-6 py-2 text-xs font-semibold text-white hover:bg-[#492274]"
            >
              Save Gift
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
