import React, { useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Film,
  Frame,
  Maximize2,
  Pause,
  Pencil,
  Play,
  Plus,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  ANNIVERSARY_VIDEO_DATE,
  ANNIVERSARY_VIDEO_SRC,
  ANNIVERSARY_VIDEO_TITLE,
  detectMediaTypeFromMimeOrName,
  getWrappedIndex,
  MemoryItem,
  MemoryMediaType,
} from '../utils/gardenLogic';
import { PavilionGardenMeadow } from './BotanicalFlora';

interface ForestMemoryPavilionProps {
  recipientName: string;
  senderName: string;
  memories: MemoryItem[];
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
  onPauseMusic?: () => void;
  onClose: () => void;
  onUpdateMemoryMedia: (memoryId: string, mediaType: MemoryMediaType, file: File) => void;
  onAddMemoryMedia: (
    title: string,
    dateLabel: string,
    caption: string,
    mediaType: MemoryMediaType,
    file: File
  ) => void;
  onUpdateMemoryText: (
    memoryId: string,
    patch: { title: string; dateLabel: string; caption: string }
  ) => void;
  onDeleteMemory?: (memoryId: string) => void;
}

type PavilionZone = 'wall' | 'keepsake';

const IvyFrameGarland: React.FC<{ variant?: number }> = ({ variant = 0 }) => {
  const shift = (variant % 3) * 0.4;
  return (
    <svg
      viewBox="0 0 320 400"
      className="pointer-events-none absolute -inset-2.5 h-[calc(100%+20px)] w-[calc(100%+20px)]"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {/* Twining sage-emerald ivy stems around frame corners */}
      <path
        d="M12 110 Q6 54 24 18 Q72 4 134 14"
        fill="none"
        stroke="#4a6e53"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M308 288 Q314 344 296 382 Q248 394 188 386"
        fill="none"
        stroke="#46684f"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M14 300 Q10 352 28 382 Q66 392 104 386"
        fill="none"
        stroke="#52775b"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M306 112 Q312 52 292 18 Q252 6 208 14"
        fill="none"
        stroke="#52775b"
        strokeWidth="2.6"
        strokeLinecap="round"
      />

      {/* Ivy leaves top-left & bottom-right */}
      {[
        { x: 18, y: 74, r: -35, c: '#5b8464' },
        { x: 24, y: 36, r: 15, c: '#486d52' },
        { x: 52, y: 16, r: -18, c: '#65906f' },
        { x: 92, y: 12, r: 22, c: '#4f7659' },
        { x: 300, y: 328, r: 145, c: '#5b8464' },
        { x: 294, y: 368, r: -160, c: '#486d52' },
        { x: 256, y: 386, r: 165, c: '#65906f' },
        { x: 218, y: 386, r: -155, c: '#4f7659' },
        { x: 20, y: 344, r: 42, c: '#598162' },
        { x: 54, y: 382, r: -22, c: '#6b9475' },
        { x: 296, y: 66, r: -145, c: '#598162' },
        { x: 266, y: 16, r: 150, c: '#6b9475' },
      ].map((leaf, i) => (
        <path
          key={i}
          d="M0 0 C-7 -5 -9 -14 0 -19 C9 -14 7 -5 0 0 Z"
          transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.r})`}
          fill={leaf.c}
          opacity="0.92"
        />
      ))}

      {/* Subtle lavender buds tucked in top-left & bottom-right ivy */}
      <g transform="translate(26, 20) rotate(-32)" opacity="0.95">
        <ellipse cx="0" cy="-6" rx="3.2" ry="5" fill="#c09df5" />
        <ellipse cx="-4" cy="-1" rx="2.8" ry="4.5" fill="#9a6be3" />
        <ellipse cx="4" cy="0" rx="2.8" ry="4.5" fill="#d7befa" />
      </g>
      <g transform="translate(292, 378) rotate(148)" opacity="0.95">
        <ellipse cx="0" cy="-6" rx="3.2" ry="5" fill="#c09df5" />
        <ellipse cx="-4" cy="-1" rx="2.8" ry="4.5" fill="#9a6be3" />
        <ellipse cx="4" cy="0" rx="2.8" ry="4.5" fill="#d7befa" />
      </g>

      {/* Warm fairy-light bulbs strung across the ivy */}
      {[
        { x: 16, y: 92, op: 0.92 },
        { x: 34, y: 20, op: 1 },
        { x: 112, y: 11, op: 0.85 },
        { x: 280, y: 15, op: 0.95 },
        { x: 304, y: 312, op: 0.88 },
        { x: 274, y: 382, op: 1 },
        { x: 38, y: 376, op: 0.9 },
      ].map((bulb, idx) => (
        <g key={idx} opacity={bulb.op}>
          <circle cx={bulb.x} cy={bulb.y} r="7" fill="#ffe7a3" opacity="0.28" />
          <circle cx={bulb.x} cy={bulb.y} r="2.7" fill="#fff7da" />
        </g>
      ))}
    </svg>
  );
};

const PergolaHaloChandelier: React.FC = () => (
  <div className="pointer-events-none relative mx-auto mb-1 flex w-full max-w-4xl flex-col items-center overflow-hidden" aria-hidden="true">
    <svg viewBox="0 0 820 120" className="h-20 w-full max-w-3xl sm:h-24">
      <defs>
        <radialGradient id="haloLanternGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff3cb" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#f0ba67" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#f0ba67" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="brassRing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f3d8a0" />
          <stop offset="50%" stopColor="#b88a44" />
          <stop offset="100%" stopColor="#6b4b1e" />
        </linearGradient>
      </defs>

      {/* Woodland pergola timber crossbeam */}
      <path d="M20 14 Q410 34 800 14" stroke="#3c2649" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M55 20 Q410 74 765 20" stroke="#7d5c38" strokeOpacity="0.55" strokeWidth="1.6" fill="none" />

      {/* Hanging chains & warm center halo chandelier (echoing video 00:02) */}
      <line x1="410" y1="12" x2="410" y2="62" stroke="#8a6533" strokeWidth="2.2" />
      <line x1="330" y1="20" x2="365" y2="68" stroke="#8a6533" strokeWidth="1.4" opacity="0.7" />
      <line x1="490" y1="20" x2="455" y2="68" stroke="#8a6533" strokeWidth="1.4" opacity="0.7" />

      {/* Ambient radial light */}
      <ellipse cx="410" cy="70" rx="190" ry="56" fill="url(#haloLanternGlow)" opacity="0.55" />

      {/* Outer & Inner Brass Halo Rings */}
      <ellipse cx="410" cy="76" rx="126" ry="26" fill="none" stroke="url(#brassRing)" strokeWidth="2.8" />
      <ellipse cx="410" cy="64" rx="76" ry="16" fill="none" stroke="url(#brassRing)" strokeWidth="2.2" />

      {/* Center Warm Garden Lantern */}
      <rect x="398" y="46" width="24" height="32" rx="6" fill="#f7c873" stroke="#734c18" strokeWidth="2" />
      <rect x="403" y="51" width="14" height="22" rx="3" fill="#fff7da" />

      {/* Chandelier ring bulbs */}
      {[292, 326, 366, 454, 494, 528].map((bx, i) => {
        const by = 76 + (i === 0 || i === 5 ? 2 : i === 1 || i === 4 ? 14 : 21);
        return (
          <g key={bx} className="animate-fairy-bulb" style={{ animationDelay: `${i * 0.35}s` }}>
            <circle cx={bx} cy={by} r="8" fill="#ffe49c" opacity="0.32" />
            <circle cx={bx} cy={by} r="3" fill="#fff7dc" />
          </g>
        );
      })}

      {/* String fairy lights draping left and right */}
      {[100, 155, 212, 268, 552, 608, 665, 720].map((fx, i) => {
        const fy = 26 + Math.sin((i % 4) * 0.75 + 0.4) * 18;
        return (
          <g key={fx} className="animate-fairy-bulb" style={{ animationDelay: `${i * 0.28}s` }}>
            <circle cx={fx} cy={fy} r="6" fill="#ffd98e" opacity="0.3" />
            <circle cx={fx} cy={fy} r="2.3" fill="#fff4d2" />
          </g>
        );
      })}

      {/* Draping ivy & lavender along pergola beams */}
      {[68, 130, 198, 622, 690, 752].map((lx, idx) => (
        <g key={lx} transform={`translate(${lx}, ${18 + (idx % 2) * 8})`}>
          <ellipse cx="0" cy="8" rx="4" ry="8" fill="#51785b" transform="rotate(-18)" />
          <ellipse cx="7" cy="14" rx="3.5" ry="7" fill="#638c6e" transform="rotate(14)" />
          <ellipse cx="3" cy="21" rx="2.8" ry="5" fill="#b794f4" opacity="0.88" />
        </g>
      ))}
    </svg>
  </div>
);

const WaxCandle: React.FC<{ heightClass?: string; delay?: string }> = ({
  heightClass = 'h-16',
  delay = '0s',
}) => (
  <div className="flex flex-col items-center" aria-hidden="true">
    <div
      className="animate-candle-flame relative mb-0.5 flex flex-col items-center"
      style={{ animationDelay: delay }}
    >
      <div className="h-6 w-6 rounded-full bg-[#ffd67d]/35 blur-sm" />
      <div className="-mt-4 h-4 w-2.5 rounded-full bg-gradient-to-t from-[#f59e0b] via-[#fde68a] to-white shadow-[0_0_12px_rgba(253,224,71,0.85)]" />
    </div>
    <div className={`w-5 rounded-t-sm bg-gradient-to-b from-[#fbf5e8] via-[#ecdfc7] to-[#cbb595] shadow-md ${heightClass}`}>
      <div className="h-1.5 w-full rounded-t-sm bg-[#fffdf7]" />
    </div>
  </div>
);

export const ForestMemoryPavilion: React.FC<ForestMemoryPavilionProps> = ({
  recipientName,
  senderName,
  memories,
  isMusicPlaying,
  onToggleMusic,
  onPauseMusic,
  onClose,
  onUpdateMemoryMedia,
  onAddMemoryMedia,
  onUpdateMemoryText,
  onDeleteMemory,
}) => {
  const [zone, setZone] = useState<PavilionZone>('wall');
  const [chestOpen, setChestOpen] = useState(true);
  const [videoCinemaOpen, setVideoCinemaOpen] = useState(false);
  const [customVideoUrl, setCustomVideoUrl] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Add new Photo/Video modal state
  const [newPhotoOpen, setNewPhotoOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDateLabel, setNewDateLabel] = useState('');
  const [newCaption, setNewCaption] = useState('');
  const [newFile, setNewFile] = useState<File | null>(null);
  const [newPreviewUrl, setNewPreviewUrl] = useState('');
  const [newMediaType, setNewMediaType] = useState<MemoryMediaType>('image');
  const [uploadError, setUploadError] = useState('');

  // Inline card text editor state
  const [editingCardId, setEditingCardId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDateLabel, setEditDateLabel] = useState('');
  const [editCaption, setEditCaption] = useState('');

  // Lightbox text editor state
  const [editingLightbox, setEditingLightbox] = useState(false);
  const [lbTitle, setLbTitle] = useState('');
  const [lbDateLabel, setLbDateLabel] = useState('');
  const [lbCaption, setLbCaption] = useState('');

  useEffect(() => {
    return () => {
      if (customVideoUrl) {
        URL.revokeObjectURL(customVideoUrl);
      }
    };
  }, [customVideoUrl]);

  useEffect(() => {
    return () => {
      if (newPreviewUrl) {
        URL.revokeObjectURL(newPreviewUrl);
      }
    };
  }, [newPreviewUrl]);

  useEffect(() => {
    setEditingLightbox(false);
    if (lightboxIndex !== null && memories[lightboxIndex]) {
      const m = memories[lightboxIndex];
      setLbTitle(m.title);
      setLbDateLabel(m.dateLabel);
      setLbCaption(m.caption);
    }
  }, [lightboxIndex, memories]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const activeTag = (document.activeElement?.tagName ?? '').toLowerCase();
      const isTyping = activeTag === 'input' || activeTag === 'textarea';

      if (e.key === 'Escape') {
        if (editingCardId) {
          setEditingCardId(null);
        } else if (editingLightbox) {
          setEditingLightbox(false);
        } else if (videoCinemaOpen) {
          setVideoCinemaOpen(false);
        } else if (lightboxIndex !== null) {
          setLightboxIndex(null);
        } else if (newPhotoOpen) {
          setNewPhotoOpen(false);
        } else {
          onClose();
        }
      } else if (lightboxIndex !== null && !isTyping && !editingLightbox) {
        if (e.key === 'ArrowRight') {
          setLightboxIndex((prev) =>
            prev === null ? 0 : getWrappedIndex(prev, 1, memories.length)
          );
        } else if (e.key === 'ArrowLeft') {
          setLightboxIndex((prev) =>
            prev === null ? 0 : getWrappedIndex(prev, -1, memories.length)
          );
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    editingCardId,
    editingLightbox,
    lightboxIndex,
    memories.length,
    newPhotoOpen,
    onClose,
    videoCinemaOpen,
  ]);

  const handleCustomVideoPick = (file: File | undefined) => {
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setCustomVideoUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return objectUrl;
    });
  };

  const handleReplaceMedia = (memoryId: string, file: File | undefined) => {
    if (!file) return;
    const type = detectMediaTypeFromMimeOrName(file.type, file.name);
    onUpdateMemoryMedia(memoryId, type, file);
  };

  const handleNewFilePick = (file: File | undefined) => {
    if (!file) return;
    const detected = detectMediaTypeFromMimeOrName(file.type, file.name);
    const previewUrl = URL.createObjectURL(file);
    setNewPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return previewUrl;
    });
    setNewFile(file);
    setNewMediaType(detected);
    setUploadError('');
  };

  const handleCreateMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFile) {
      setUploadError('Please choose a photo or video first.');
      return;
    }
    if (!newTitle.trim()) {
      setUploadError('Give this memory a short title.');
      return;
    }
    onAddMemoryMedia(
      newTitle.trim(),
      newDateLabel.trim(),
      newCaption.trim() || 'Another moment inside our violet garden.',
      newMediaType,
      newFile
    );
    setNewTitle('');
    setNewDateLabel('');
    setNewCaption('');
    setNewFile(null);
    setNewPreviewUrl('');
    setNewMediaType('image');
    setUploadError('');
    setNewPhotoOpen(false);
    setZone('wall');
  };

  const startCardEdit = (mem: MemoryItem) => {
    setEditingCardId(mem.id);
    setEditTitle(mem.title);
    setEditDateLabel(mem.dateLabel);
    setEditCaption(mem.caption);
  };

  const handleSaveCardEdit = (e: React.FormEvent, memoryId: string) => {
    e.preventDefault();
    onUpdateMemoryText(memoryId, {
      title: editTitle,
      dateLabel: editDateLabel,
      caption: editCaption,
    });
    setEditingCardId(null);
  };

  const handleSaveLightboxEdit = (e: React.FormEvent, memoryId: string) => {
    e.preventDefault();
    onUpdateMemoryText(memoryId, {
      title: lbTitle,
      dateLabel: lbDateLabel,
      caption: lbCaption,
    });
    setEditingLightbox(false);
  };

  const activeLightboxMemory = lightboxIndex !== null ? memories[lightboxIndex] ?? null : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pavilion-title"
      data-testid="forest-memory-pavilion"
      className="fixed inset-0 z-50 overflow-y-auto bg-[#0e071a] text-[#f5eefc]"
    >
      {/* Twilight Violet Forest Backdrop Glow */}
      <div
        className="pointer-events-none fixed inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle at 50% 18%, rgba(167,139,250,0.22) 0%, rgba(56,28,96,0.38) 42%, rgba(12,6,22,0.98) 100%)',
        }}
      />

      {/* Sticky Header Bar */}
      <header className="sticky top-0 z-30 border-b border-[#b794f4]/20 bg-[#140a24]/88 px-4 py-3 backdrop-blur-md sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-medium tracking-[0.2em] text-[#cbb6eb] uppercase">
              Forest Garden Pavilion · For {recipientName}
            </p>
            <h2 id="pavilion-title" className="font-display text-2xl font-semibold text-white sm:text-3xl">
              Memories of Us
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {/* Switch between Ivy Wall and Floral Keepsake Chest */}
            <div
              role="tablist"
              aria-label="Gallery views"
              className="inline-flex rounded-full border border-[#b794f4]/30 bg-[#1f1236] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={zone === 'wall'}
                onClick={() => setZone('wall')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  zone === 'wall'
                    ? 'bg-[#6c3bb0] text-white shadow-sm'
                    : 'text-[#d9c8f2] hover:text-white'
                }`}
              >
                <Frame className="h-3.5 w-3.5" />
                <span>Ivy Photo Wall</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={zone === 'keepsake'}
                onClick={() => setZone('keepsake')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  zone === 'keepsake'
                    ? 'bg-[#6c3bb0] text-white shadow-sm'
                    : 'text-[#d9c8f2] hover:text-white'
                }`}
              >
                <Film className="h-3.5 w-3.5" />
                <span>Keepsake Video</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setNewPhotoOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#b794f4]/35 bg-[#251540] px-3.5 py-2 text-xs font-semibold text-[#f3ebff] transition hover:bg-[#351f59]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Photo / Video</span>
            </button>

            <button
              type="button"
              onClick={onToggleMusic}
              aria-label={isMusicPlaying ? 'Pause Music' : 'Play Music'}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#b794f4]/35 bg-[#251540] px-3.5 py-2 text-xs font-semibold text-[#f3ebff] transition hover:bg-[#351f59]"
            >
              {isMusicPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{isMusicPlaying ? 'Pause' : 'Play'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Back to Garden"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#f5eefc] px-4 py-2 text-xs font-semibold text-[#231438] transition hover:bg-white"
            >
              <X className="h-3.5 w-3.5" />
              <span>Back to Garden</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Forest Garden Exhibition Space */}
      <main className="relative z-10 mx-auto max-w-6xl px-4 pt-4 pb-16 sm:px-8">
        <PergolaHaloChandelier />

        {/* ZONE 1: THE IVY & FAIRY-LIT GARDEN PHOTO WALL (All 13+ photos) */}
        {zone === 'wall' && (
          <section aria-label="Ivy Garden Photo Wall">
            <div className="mb-8 text-center">
              <p className="text-sm text-[#dac9f2]">
                {memories.length} framed moments draped in forest ivy &amp; twilight fairy lights—tap any frame to step closer, or open the{' '}
                <button
                  type="button"
                  onClick={() => setZone('keepsake')}
                  className="font-semibold text-[#f3d99b] underline underline-offset-4 hover:text-white"
                >
                  Floral Keepsake Chest
                </button>
                .
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {memories.map((mem, idx) => {
                const tiltClass =
                  idx % 3 === 0
                    ? 'lg:rotate-[-1deg]'
                    : idx % 3 === 1
                    ? 'lg:translate-y-2'
                    : 'lg:rotate-[1deg]';
                const isVideo = mem.mediaType === 'video' && Boolean(mem.customVideoUrl);
                const isEditing = editingCardId === mem.id;

                return (
                  <article
                    key={mem.id}
                    data-testid={`memory-card-${mem.id}`}
                    className={`group relative flex flex-col rounded-lg border-2 border-[#a88248]/70 bg-gradient-to-b from-[#2b1a44] to-[#1a0f2b] p-3.5 shadow-[0_22px_45px_rgba(7,3,16,0.72)] transition duration-300 hover:-translate-y-1.5 hover:rotate-0 hover:border-[#f0cf8b] ${tiltClass}`}
                  >
                    {/* Framed Photo or Video Button with Ivy & Fairy Lights */}
                    <div className="relative">
                      <IvyFrameGarland />
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        aria-label={`Inspect ${mem.title}`}
                        className="relative block aspect-[4/5] w-full overflow-hidden rounded border border-[#f0cf8b]/40 bg-[#120921] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0cf8b]"
                      >
                        {isVideo ? (
                          <video
                            src={mem.customVideoUrl}
                            muted
                            playsInline
                            loop
                            autoPlay
                            preload="metadata"
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                          />
                        ) : mem.customImageUrl ? (
                          <img
                            src={mem.customImageUrl}
                            alt={mem.title}
                            referrerPolicy="no-referrer"
                            className={`h-full w-full object-cover transition duration-500 group-hover:scale-[1.03] ${
                              mem.focalPoint === 'center' ? 'object-center' : 'object-top'
                            }`}
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-[#26143f] text-xs text-[#cbb6eb]">
                            {mem.hasLocalBlob ? 'Restoring media...' : 'No media'}
                          </div>
                        )}

                        {isVideo && (
                          <span className="pointer-events-none absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full border border-[#f0cf8b]/50 bg-[#160b29]/85 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#fae8c0] uppercase backdrop-blur-sm">
                            <Film className="h-3 w-3" />
                            <span>Video</span>
                          </span>
                        )}

                        <div
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#120822]/90 via-[#120822]/30 to-transparent"
                          aria-hidden="true"
                        />
                        <span className="pointer-events-none absolute bottom-2.5 right-2.5 rounded-full bg-[#160b29]/80 px-2.5 py-1 text-[11px] font-medium text-[#f5e1b5] opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                          {isVideo ? 'Play Frame' : 'View Frame'}
                        </span>
                      </button>
                    </div>

                    {/* Brass Gallery Plaque or Inline Text Editor */}
                    {isEditing ? (
                      <form
                        onSubmit={(e) => handleSaveCardEdit(e, mem.id)}
                        className="relative z-10 mt-3.5 space-y-2 rounded-lg border border-[#f0cf8b]/40 bg-[#160c26] p-3"
                      >
                        <div className="grid grid-cols-3 gap-2">
                          <div className="col-span-2">
                            <label className="sr-only" htmlFor={`edit-title-${mem.id}`}>
                              Title
                            </label>
                            <input
                              id={`edit-title-${mem.id}`}
                              type="text"
                              value={editTitle}
                              onChange={(e) => setEditTitle(e.target.value)}
                              placeholder="Title"
                              className="w-full rounded border border-[#b794f4]/35 bg-[#231438] px-2.5 py-1.5 text-xs font-medium text-white focus:border-[#f0cf8b] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="sr-only" htmlFor={`edit-date-${mem.id}`}>
                              Date or label
                            </label>
                            <input
                              id={`edit-date-${mem.id}`}
                              type="text"
                              value={editDateLabel}
                              onChange={(e) => setEditDateLabel(e.target.value)}
                              placeholder="Date"
                              className="w-full rounded border border-[#b794f4]/35 bg-[#231438] px-2 py-1.5 text-[11px] text-[#f3d99b] focus:border-[#f0cf8b] focus:outline-none"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="sr-only" htmlFor={`edit-caption-${mem.id}`}>
                            Caption
                          </label>
                          <textarea
                            id={`edit-caption-${mem.id}`}
                            rows={2}
                            value={editCaption}
                            onChange={(e) => setEditCaption(e.target.value)}
                            placeholder="Write your note..."
                            className="w-full rounded border border-[#b794f4]/35 bg-[#231438] px-2.5 py-1.5 text-xs text-[#ece0fc] focus:border-[#f0cf8b] focus:outline-none"
                          />
                        </div>
                        <div className="flex items-center justify-between gap-2 pt-0.5">
                          {memories.length > 1 && onDeleteMemory ? (
                            <button
                              type="button"
                              onClick={() => {
                                setEditingCardId(null);
                                onDeleteMemory(mem.id);
                              }}
                              aria-label={`Remove ${mem.title}`}
                              className="inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-medium text-rose-300 hover:bg-rose-950/50 hover:text-rose-200"
                            >
                              <Trash2 className="h-3 w-3" />
                              <span>Remove</span>
                            </button>
                          ) : (
                            <span />
                          )}
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setEditingCardId(null)}
                              className="rounded-full border border-[#b794f4]/30 px-2.5 py-1 text-[11px] font-medium text-[#d8c4f4] hover:bg-[#2b1a44]"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              className="inline-flex items-center gap-1 rounded-full bg-[#6c3bb0] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#572d94]"
                            >
                              <Check className="h-3 w-3" />
                              <span>Save</span>
                            </button>
                          </div>
                        </div>
                      </form>
                    ) : (
                      <>
                        <div className="relative z-10 mt-3.5 flex items-baseline justify-between gap-2 px-1">
                          <h3 className="font-display text-xl font-semibold text-[#fdf8ff]">
                            {mem.title}
                          </h3>
                          <div className="flex shrink-0 items-center gap-1.5">
                            <span className="text-[11px] font-medium tracking-wider text-[#d9c08c] uppercase">
                              {mem.dateLabel}
                            </span>
                            <button
                              type="button"
                              onClick={() => startCardEdit(mem)}
                              aria-label={`Edit text for ${mem.title}`}
                              title="Edit text"
                              className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#b794f4]/25 bg-[#251540]/90 text-[#e4d3fa] transition hover:border-[#f0cf8b]/60 hover:bg-[#392160] hover:text-white"
                            >
                              <Pencil className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                        <p className="relative z-10 mt-1 px-1 pb-1 text-xs leading-relaxed text-[#d7c6ee]">
                          {mem.caption}
                        </p>
                      </>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* ZONE 2: THE CARVED FLORAL KEEPSAKE CHEST — DEDICATED ANNIVERSARY VIDEO THEATRE */}
        {zone === 'keepsake' && (
          <section aria-label="Carved Floral Keepsake Chest" className="mx-auto max-w-4xl">
            <div className="mb-3 text-center">
              <p className="text-sm text-[#dac9f2]">
                Resting upon a mossy twilight pedestal in the forest clearing—open the chest to watch our{' '}
                <span className="font-semibold text-[#f5dda4]">{ANNIVERSARY_VIDEO_TITLE}</span> keepsake film.
              </p>
            </div>

            <div className="keepsake-perspective relative mx-auto rounded-3xl border border-[#b794f4]/25 bg-gradient-to-b from-[#1e1035]/90 via-[#170c2b]/95 to-[#120822] px-4 py-5 shadow-[0_30px_80px_rgba(6,2,14,0.85)] sm:px-8 sm:py-6">
              {/* Toggle Chest Lid & Cinema View Buttons */}
              <div className="mb-4 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setChestOpen((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#f0cf8b]/50 bg-[#2e1b4c] px-5 py-1.5 text-xs font-semibold tracking-wide text-[#fae8c0] transition hover:bg-[#3f2668]"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#f7d88a]" />
                  <span>{chestOpen ? 'Close Keepsake Chest' : 'Open Keepsake Chest'}</span>
                </button>

                {chestOpen && (
                  <>
                    <button
                      type="button"
                      onClick={() => setVideoCinemaOpen(true)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#b794f4]/35 bg-[#23133d] px-4 py-1.5 text-xs font-semibold text-[#eadbfd] transition hover:bg-[#361e5c]"
                    >
                      <Maximize2 className="h-3.5 w-3.5 text-[#e6c484]" />
                      <span>Expand Film</span>
                    </button>

                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#b794f4]/35 bg-[#23133d] px-4 py-1.5 text-xs font-semibold text-[#eadbfd] transition hover:bg-[#361e5c]">
                      <Upload className="h-3.5 w-3.5 text-[#e6c484]" />
                      <span>{customVideoUrl ? 'Change Video' : 'Load Full Video'}</span>
                      <input
                        type="file"
                        accept="video/*"
                        className="sr-only"
                        onChange={(e) => handleCustomVideoPick(e.target.files?.[0])}
                      />
                    </label>
                  </>
                )}
              </div>

              <div className="relative flex flex-col items-center">
                {/* Raised Carved Wooden Lid holding the Anniversary Keepsake Video */}
                <div
                  className={`keepsake-lid relative z-20 w-full max-w-2xl rounded-t-2xl border-4 border-[#9d7540] bg-gradient-to-b from-[#4a2f1d] via-[#3d2517] to-[#2e1a10] p-3.5 shadow-2xl sm:p-5 ${
                    chestOpen ? 'keepsake-lid-open opacity-100' : 'keepsake-lid-closed pointer-events-none opacity-25'
                  }`}
                >
                  {/* Brass Header Plaque */}
                  <div className="mx-auto mb-3 flex w-fit items-center gap-2 rounded border border-[#f0cf8b]/60 bg-gradient-to-r from-[#87622f] via-[#bd914f] to-[#87622f] px-4 py-0.5 shadow-inner">
                    <p className="font-display text-sm font-semibold tracking-wider text-[#fff7e2] sm:text-base">
                      {ANNIVERSARY_VIDEO_TITLE} · {ANNIVERSARY_VIDEO_DATE}
                    </p>
                  </div>

                  {/* Brass-Framed Video Player inside the Keepsake Lid */}
                  <div className="relative overflow-hidden rounded-lg border-2 border-[#d8b16a] bg-[#090412] shadow-[0_14px_34px_rgba(0,0,0,0.75)]">
                    <video
                      data-testid="keepsake-anniversary-video"
                      src={customVideoUrl ?? ANNIVERSARY_VIDEO_SRC}
                      controls
                      playsInline
                      preload="metadata"
                      onPlay={() => onPauseMusic?.()}
                      className="aspect-video w-full bg-black object-contain"
                    />
                  </div>

                  {/* Fairy Light Strand Draped Along the Lid Interior */}
                  <div className="mt-2.5 flex justify-between px-4" aria-hidden="true">
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((dot) => (
                      <span
                        key={dot}
                        className="animate-fairy-bulb h-2 w-2 rounded-full bg-[#ffe8a3] shadow-[0_0_8px_rgba(255,232,163,0.9)]"
                        style={{ animationDelay: `${dot * 0.25}s` }}
                      />
                    ))}
                  </div>
                </div>

                {/* Chest Base with Golden Music-Box Cylinder & Keyhole */}
                <div className="relative z-20 flex w-full max-w-2xl items-end justify-center gap-3 sm:gap-5">
                  {/* Left Flanking Wax Candles */}
                  <div className="hidden items-end gap-2 pb-2 sm:flex">
                    <WaxCandle heightClass="h-12" delay="0.2s" />
                    <WaxCandle heightClass="h-16" delay="0.9s" />
                  </div>

                  {/* Chest Body */}
                  <div className="w-full rounded-b-2xl border-4 border-[#9d7540] bg-gradient-to-b from-[#5c3923] via-[#452918] to-[#2e1a10] p-3.5 shadow-[0_24px_50px_rgba(0,0,0,0.75)] sm:p-4">
                    {/* Open Music-Box Chime Comb & Golden Cylinder */}
                    {chestOpen && (
                      <div className="relative mb-3 overflow-hidden rounded-xl border border-[#d1a962]/50 bg-[#1c1026] px-4 py-2.5 shadow-inner">
                        {/* Floating Golden Chime Motes */}
                        <div className="pointer-events-none flex justify-around pb-1.5" aria-hidden="true">
                          {[0, 1, 2, 3, 4, 5].map((m) => (
                            <span
                              key={m}
                              className="animate-chime-mote h-1.5 w-1.5 rounded-full bg-[#ffe599] shadow-[0_0_8px_#ffd166]"
                              style={{ animationDelay: `${m * 0.42}s` }}
                            />
                          ))}
                        </div>

                        {/* Golden Pinned Cylinder */}
                        <div className="mx-auto h-3.5 w-4/5 rounded-full border border-[#ffe39f]/50 bg-gradient-to-b from-[#f6d37a] via-[#d29b3e] to-[#7f561a] shadow-[0_0_20px_rgba(246,211,122,0.35)]" />

                        {/* Metallic Acoustic Comb Teeth */}
                        <div className="mx-auto mt-1 grid w-4/5 grid-cols-16 gap-1">
                          {Array.from({ length: 16 }).map((_, tIdx) => (
                            <div
                              key={tIdx}
                              className="h-3.5 rounded-b-sm bg-gradient-to-b from-[#e8e3f0] to-[#9b8eb3]"
                            />
                          ))}
                        </div>
                        <p className="mt-1.5 text-center text-[11px] font-medium tracking-wider text-[#ebd198] uppercase">
                          {recipientName.trim().toLowerCase() === 'you'
                            ? `${ANNIVERSARY_VIDEO_TITLE} · ${senderName}`
                            : `${recipientName} & ${senderName}`}{' '}
                          · Press play in the lid to watch our story
                        </p>
                      </div>
                    )}

                    {/* Carved Tulip & Lavender Relief Front Panel + Brass Keyhole */}
                    <div className="relative flex items-center justify-between rounded-lg border border-[#c79e59]/40 bg-[#3a2214] px-5 py-2.5">
                      {/* Left Painted Botanical Motif */}
                      <svg viewBox="0 0 64 36" className="h-6 w-12 opacity-90" aria-hidden="true">
                        <path d="M8 26 Q24 20 50 18" stroke="#5a8064" strokeWidth="2.5" fill="none" />
                        <circle cx="22" cy="18" r="5" fill="#b788ee" />
                        <circle cx="38" cy="14" r="4.5" fill="#e5c8ff" />
                        <circle cx="14" cy="24" r="3.5" fill="#d9778b" />
                      </svg>

                      {/* Brass Lock Escutcheon */}
                      <button
                        type="button"
                        onClick={() => setChestOpen((prev) => !prev)}
                        aria-label={chestOpen ? 'Lock keepsake chest' : 'Unlock keepsake chest'}
                        className="flex h-10 w-8 flex-col items-center justify-center rounded-full border-2 border-[#f0cf8b] bg-gradient-to-b from-[#dcb264] to-[#876127] shadow-md transition hover:scale-105"
                      >
                        <span className="h-2 w-2 rounded-full bg-[#201109]" />
                        <span className="-mt-0.5 h-2.5 w-1.5 rounded-b-sm bg-[#201109]" />
                      </button>

                      {/* Right Painted Botanical Motif */}
                      <svg viewBox="0 0 64 36" className="h-6 w-12 scale-x-[-1] opacity-90" aria-hidden="true">
                        <path d="M8 26 Q24 20 50 18" stroke="#5a8064" strokeWidth="2.5" fill="none" />
                        <circle cx="22" cy="18" r="5" fill="#b788ee" />
                        <circle cx="38" cy="14" r="4.5" fill="#e5c8ff" />
                        <circle cx="14" cy="24" r="3.5" fill="#d9778b" />
                      </svg>
                    </div>
                  </div>

                  {/* Right Flanking Wax Candles */}
                  <div className="hidden items-end gap-2 pb-2 sm:flex">
                    <WaxCandle heightClass="h-16" delay="0.6s" />
                    <WaxCandle heightClass="h-12" delay="1.3s" />
                  </div>
                </div>

                {/* Mossy Forest Pedestal Table Edge */}
                <div className="h-3.5 w-full max-w-3xl rounded-full bg-gradient-to-r from-[#1d2b22] via-[#34223d] to-[#1d2b22] shadow-lg" />
              </div>

              <div className="mt-4 text-center">
                <button
                  type="button"
                  onClick={() => setZone('wall')}
                  className="text-xs font-semibold text-[#e6d6ff] underline underline-offset-4 hover:text-white"
                >
                  Browse all {memories.length} framed memories on the Ivy Wall
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Realistic Twilight Forest Garden Meadow Terrace with Tulips, Lavender & Pathway Lanterns */}
        <PavilionGardenMeadow recipientName={recipientName} senderName={senderName} />
      </main>

      {/* CLOSE-UP FRAMED PHOTO / VIDEO LIGHTBOX */}
      {activeLightboxMemory && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090412]/90 p-4 backdrop-blur-md"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxMemory.title}
            onClick={(e) => e.stopPropagation()}
            className="animate-envelope-unfold relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border-2 border-[#c8a263] bg-[#190e2b] shadow-[0_32px_90px_rgba(0,0,0,0.85)] md:flex-row"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close frame view"
              className="absolute top-3 right-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d6c4ee]/35 bg-[#190e2b]/85 text-white transition hover:bg-[#341f57]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Uncropped High-Resolution Photo or Video Frame */}
            <div className="relative flex min-h-[280px] flex-1 items-center justify-center bg-[#0e071a] p-4 sm:p-6">
              {activeLightboxMemory.mediaType === 'video' && activeLightboxMemory.customVideoUrl ? (
                <video
                  key={activeLightboxMemory.id}
                  data-testid="lightbox-memory-video"
                  src={activeLightboxMemory.customVideoUrl}
                  controls
                  autoPlay
                  playsInline
                  onPlay={() => onPauseMusic?.()}
                  className="max-h-[68vh] w-full rounded-lg border border-[#d8b46e]/50 bg-black object-contain shadow-2xl"
                />
              ) : (
                activeLightboxMemory.customImageUrl && (
                  <img
                    src={activeLightboxMemory.customImageUrl}
                    alt={activeLightboxMemory.title}
                    referrerPolicy="no-referrer"
                    className="max-h-[68vh] w-auto rounded-lg border border-[#d8b46e]/50 object-contain shadow-2xl"
                  />
                )
              )}

              {/* Previous / Next Buttons */}
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null ? 0 : getWrappedIndex(prev, -1, memories.length)
                  )
                }
                aria-label="Previous memory"
                className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#d8b46e]/40 bg-[#190e2b]/80 text-[#fae8c0] transition hover:bg-[#3a225e]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null ? 0 : getWrappedIndex(prev, 1, memories.length)
                  )
                }
                aria-label="Next memory"
                className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#d8b46e]/40 bg-[#190e2b]/80 text-[#fae8c0] transition hover:bg-[#3a225e]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Caption & Controls Side Panel */}
            <div className="flex w-full flex-col justify-between border-t border-[#b794f4]/20 bg-[#1e1233] p-6 md:w-80 md:border-t-0 md:border-l">
              {editingLightbox ? (
                <form
                  onSubmit={(e) => handleSaveLightboxEdit(e, activeLightboxMemory.id)}
                  className="space-y-3 pt-2"
                >
                  <p className="text-xs font-medium tracking-[0.16em] text-[#e4c488] uppercase">
                    Editing Frame Text
                  </p>
                  <div>
                    <label htmlFor="lb-edit-title" className="block text-[11px] font-semibold text-[#d9c8f2]">
                      Title
                    </label>
                    <input
                      id="lb-edit-title"
                      type="text"
                      value={lbTitle}
                      onChange={(e) => setLbTitle(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#b794f4]/35 bg-[#150b26] px-3 py-1.5 text-sm text-white focus:border-[#f0cf8b] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="lb-edit-date" className="block text-[11px] font-semibold text-[#d9c8f2]">
                      Label / Date
                    </label>
                    <input
                      id="lb-edit-date"
                      type="text"
                      value={lbDateLabel}
                      onChange={(e) => setLbDateLabel(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#b794f4]/35 bg-[#150b26] px-3 py-1.5 text-xs text-[#f3d99b] focus:border-[#f0cf8b] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="lb-edit-caption" className="block text-[11px] font-semibold text-[#d9c8f2]">
                      Note
                    </label>
                    <textarea
                      id="lb-edit-caption"
                      rows={4}
                      value={lbCaption}
                      onChange={(e) => setLbCaption(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#b794f4]/35 bg-[#150b26] px-3 py-1.5 text-xs leading-relaxed text-[#ece0fc] focus:border-[#f0cf8b] focus:outline-none"
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setEditingLightbox(false)}
                      className="rounded-full border border-[#b794f4]/30 px-3.5 py-1.5 text-xs font-semibold text-[#d8c4f4] hover:bg-[#2b1a44]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1 rounded-full bg-[#6c3bb0] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#572d94]"
                    >
                      <Check className="h-3.5 w-3.5" />
                      <span>Save Text</span>
                    </button>
                  </div>
                </form>
              ) : (
                <div>
                  <p className="text-xs font-medium tracking-[0.18em] text-[#e4c488] uppercase tabular-nums">
                    {activeLightboxMemory.dateLabel} · {lightboxIndex + 1} of {memories.length}
                  </p>
                  <h3 className="font-display mt-2 text-3xl font-semibold text-white">
                    {activeLightboxMemory.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#dfd0f5]">
                    “{activeLightboxMemory.caption}”
                  </p>
                  <button
                    type="button"
                    onClick={() => setEditingLightbox(true)}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#b794f4]/35 bg-[#291746] px-3.5 py-1.5 text-xs font-semibold text-[#efe3ff] transition hover:border-[#f0cf8b]/60 hover:bg-[#3a2261]"
                  >
                    <Pencil className="h-3 w-3" />
                    <span>Edit Text</span>
                  </button>
                </div>
              )}

              <div className="mt-6 space-y-4 border-t border-[#b794f4]/20 pt-4">
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null ? 0 : getWrappedIndex(prev, -1, memories.length)
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-full border border-[#b794f4]/30 px-3.5 py-1.5 text-xs font-semibold text-[#e6d7fa] hover:bg-[#321f52]"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null ? 0 : getWrappedIndex(prev, 1, memories.length)
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-full bg-[#6c3bb0] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#572d94]"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#d8c4f4] hover:text-white hover:underline">
                  <Upload className="h-3.5 w-3.5" />
                  <span>Replace photo or video</span>
                  <input
                    type="file"
                    accept="image/*,video/*"
                    className="sr-only"
                    onChange={(e) =>
                      handleReplaceMedia(activeLightboxMemory.id, e.target.files?.[0])
                    }
                  />
                </label>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ADD NEW PHOTO OR VIDEO MEMORY MODAL */}
      {newPhotoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090412]/80 p-4 backdrop-blur-sm"
          onClick={() => setNewPhotoOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-memory-title"
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-2xl border border-[#cbb6e6] bg-[#faf7fe] p-6 text-[#231438] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setNewPhotoOpen(false)}
              aria-label="Close add memory modal"
              className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#d6c5eb] bg-white text-[#3c2559] hover:bg-[#efe6fa]"
            >
              <X className="h-4 w-4" />
            </button>

            <h3 id="add-memory-title" className="font-display text-2xl font-semibold">
              Add Photo or Video Frame
            </h3>
            <p className="mt-1 text-xs text-[#5f4980]">
              Hang another photo or short video clip on the violet ivy wall.
            </p>

            <form onSubmit={handleCreateMemory} className="mt-4 space-y-4">
              {uploadError && (
                <p role="alert" className="rounded-lg bg-red-100 px-3 py-2 text-xs font-medium text-red-900">
                  {uploadError}
                </p>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#3c2559]">
                  Choose Photo or Video
                </label>
                <label className="mt-1.5 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#cbb6e6] bg-white px-4 py-4 text-xs font-medium text-[#5a2d8c] hover:bg-[#f5eefc]">
                  {newPreviewUrl ? (
                    newMediaType === 'video' ? (
                      <video
                        src={newPreviewUrl}
                        muted
                        playsInline
                        controls
                        className="max-h-36 w-full rounded-lg bg-black object-contain"
                      />
                    ) : (
                      <img
                        src={newPreviewUrl}
                        alt="Selected preview"
                        className="max-h-36 w-auto rounded-lg object-contain"
                      />
                    )
                  ) : (
                    <Upload className="h-5 w-5" />
                  )}
                  <span>
                    {newFile
                      ? `${newMediaType === 'video' ? 'Video' : 'Photo'} selected (${newFile.name}) · tap to change`
                      : 'Select an image or video'}
                  </span>
                  <input
                    id="new-memory-file"
                    type="file"
                    accept="image/*,video/*"
                    className="sr-only"
                    onChange={(e) => handleNewFilePick(e.target.files?.[0])}
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label htmlFor="new-memory-title" className="block text-xs font-semibold text-[#3c2559]">
                    Frame Title
                  </label>
                  <input
                    id="new-memory-title"
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. Sunset Walk"
                    className="mt-1.5 w-full rounded-lg border border-[#d2c0ea] bg-white px-3 py-2 text-sm text-[#231438] focus:border-[#5a2d8c] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="new-memory-date" className="block text-xs font-semibold text-[#3c2559]">
                    Date / Label
                  </label>
                  <input
                    id="new-memory-date"
                    type="text"
                    value={newDateLabel}
                    onChange={(e) => setNewDateLabel(e.target.value)}
                    placeholder="Memory 14"
                    className="mt-1.5 w-full rounded-lg border border-[#d2c0ea] bg-white px-3 py-2 text-sm text-[#231438] focus:border-[#5a2d8c] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="new-memory-caption" className="block text-xs font-semibold text-[#3c2559]">
                  Memory Note
                </label>
                <textarea
                  id="new-memory-caption"
                  rows={3}
                  value={newCaption}
                  onChange={(e) => setNewCaption(e.target.value)}
                  placeholder="Write a short note about this moment..."
                  className="mt-1.5 w-full rounded-lg border border-[#d2c0ea] bg-white px-3 py-2 text-sm text-[#231438] focus:border-[#5a2d8c] focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setNewPhotoOpen(false)}
                  className="rounded-full border border-[#d2c0ea] px-4 py-2 text-xs font-semibold text-[#4a2b73] hover:bg-[#efe6fa]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-[#5a2d8c] px-5 py-2 text-xs font-semibold text-white hover:bg-[#492274]"
                >
                  Hang Frame
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EXPANDED CINEMA VIDEO LIGHTBOX */}
      {videoCinemaOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090412]/92 p-4 backdrop-blur-md"
          onClick={() => setVideoCinemaOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${ANNIVERSARY_VIDEO_TITLE} cinema view`}
            onClick={(e) => e.stopPropagation()}
            className="animate-envelope-unfold relative w-full max-w-4xl overflow-hidden rounded-2xl border-2 border-[#c8a263] bg-[#160b26] p-4 shadow-[0_32px_90px_rgba(0,0,0,0.88)] sm:p-6"
          >
            <button
              type="button"
              onClick={() => setVideoCinemaOpen(false)}
              aria-label="Close expanded video"
              className="absolute top-3 right-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d6c4ee]/35 bg-[#190e2b]/85 text-white transition hover:bg-[#341f57]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-3 pr-10">
              <p className="text-xs font-medium tracking-[0.18em] text-[#e4c488] uppercase">
                {ANNIVERSARY_VIDEO_DATE} · For {recipientName}
              </p>
              <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                {ANNIVERSARY_VIDEO_TITLE}
              </h3>
            </div>

            <video
              src={customVideoUrl ?? ANNIVERSARY_VIDEO_SRC}
              controls
              autoPlay
              playsInline
              onPlay={() => onPauseMusic?.()}
              className="max-h-[72vh] w-full rounded-xl border border-[#d8b46e]/40 bg-black object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};
