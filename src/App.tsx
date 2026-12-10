import { useCallback, useEffect, useRef, useState } from 'react';
import { FloralBloomTransition } from './components/FloralBloomTransition';
import { ForestGateScene } from './components/ForestGateScene';
import { ForestMemoryPavilion } from './components/ForestMemoryPavilion';
import { GardenSanctuary } from './components/GardenSanctuary';
import { PersonalizeModal, SurpriseModal } from './components/SurpriseModals';
import {
  AUDIO_TRACK_SRC,
  GardenStage,
  GiftConfig,
  loadGiftConfigFromStorage,
  MemoryMediaType,
  saveGiftConfigToStorage,
  shouldAutostartFromSearch,
  SurpriseCardId,
  TRANSITION_TIMINGS_MS,
  updateMemoryMediaInList,
  updateMemoryTextInList,
} from './utils/gardenLogic';
import { deleteMemoryBlob, loadMemoryBlob, saveMemoryBlob } from './utils/mediaStore';

export default function App() {
  const [stage, setStage] = useState<GardenStage>(() => {
    if (typeof window !== 'undefined' && shouldAutostartFromSearch(window.location.search)) {
      return 'garden';
    }
    return 'gate';
  });

  const [showBloomOverlay, setShowBloomOverlay] = useState(false);
  const [showGardenUnderlay, setShowGardenUnderlay] = useState(() => {
    if (typeof window !== 'undefined' && shouldAutostartFromSearch(window.location.search)) {
      return true;
    }
    return false;
  });

  const [config, setConfig] = useState<GiftConfig>(() => loadGiftConfigFromStorage());
  const [activeCard, setActiveCard] = useState<SurpriseCardId | null>(null);
  const [openedCards, setOpenedCards] = useState<Set<SurpriseCardId>>(() => new Set());
  const [personalizeOpen, setPersonalizeOpen] = useState(false);

  // Ambient music playback state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const timersRef = useRef<number[]>([]);
  const objectUrlsRef = useRef<string[]>([]);

  const clearTransitionTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    document.body.dataset.stage = stage;
  }, [stage]);

  // Hydrate any locally persisted photo/video blobs from IndexedDB on load
  useEffect(() => {
    let cancelled = false;
    const memoriesWithBlobs = config.memories.filter((m) => m.hasLocalBlob);
    if (memoriesWithBlobs.length === 0) return;

    Promise.all(
      memoriesWithBlobs.map(async (mem) => {
        const blob = await loadMemoryBlob(mem.id);
        if (!blob) return null;
        const url = URL.createObjectURL(blob);
        objectUrlsRef.current.push(url);
        return { id: mem.id, mediaType: mem.mediaType ?? 'image', url };
      })
    ).then((resolved) => {
      if (cancelled) return;
      const map = new Map(
        resolved.filter((r): r is NonNullable<typeof r> => r !== null).map((r) => [r.id, r])
      );
      if (map.size === 0) return;
      setConfig((prev) => ({
        ...prev,
        memories: prev.memories.map((m) => {
          const item = map.get(m.id);
          if (!item) return m;
          return item.mediaType === 'video'
            ? { ...m, mediaType: 'video', customVideoUrl: item.url }
            : { ...m, mediaType: 'image', customImageUrl: item.url };
        }),
      }));
    });

    return () => {
      cancelled = true;
    };
    // Only run once on mount to rehydrate IndexedDB blobs
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    return () => {
      clearTransitionTimers();
      objectUrlsRef.current.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [clearTransitionTimers]);

  const startMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.72;
    const promise = audio.play();
    if (promise && typeof promise.catch === 'function') {
      promise.catch(() => {
        // Browser blocked autoplay; user can click Play Song inside the garden
      });
    }
  }, []);

  const toggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      startMusic();
    } else {
      audio.pause();
    }
  }, [startMusic]);

  const pauseMusic = useCallback(() => {
    const audio = audioRef.current;
    if (audio && !audio.paused) {
      audio.pause();
    }
  }, []);

  const handleSeek = useCallback((nextTime: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  }, []);

  const triggerGateToGardenTransition = useCallback(() => {
    clearTransitionTimers();
    startMusic();
    setStage('opening');
    setShowGardenUnderlay(false);
    setShowBloomOverlay(false);

    const t1 = window.setTimeout(() => {
      setStage('blooming');
      setShowBloomOverlay(true);
    }, TRANSITION_TIMINGS_MS.gateOpenToBloomDelay);

    const t2 = window.setTimeout(() => {
      setShowGardenUnderlay(true);
    }, TRANSITION_TIMINGS_MS.gateOpenToBloomDelay + TRANSITION_TIMINGS_MS.bloomRevealGardenDelay);

    const t3 = window.setTimeout(() => {
      setShowBloomOverlay(false);
      setStage('garden');
    }, TRANSITION_TIMINGS_MS.gateOpenToBloomDelay + TRANSITION_TIMINGS_MS.bloomCompleteDelay);

    timersRef.current.push(t1, t2, t3);
  }, [clearTransitionTimers, startMusic]);

  const handleBackToGate = useCallback(() => {
    clearTransitionTimers();
    setActiveCard(null);
    setShowBloomOverlay(false);
    setShowGardenUnderlay(false);
    setStage('gate');
  }, [clearTransitionTimers]);

  const handleReplayEntrance = useCallback(() => {
    setActiveCard(null);
    setShowBloomOverlay(false);
    setShowGardenUnderlay(false);
    setStage('gate');
    window.setTimeout(() => {
      triggerGateToGardenTransition();
    }, 120);
  }, [triggerGateToGardenTransition]);

  const handleOpenCard = useCallback((cardId: SurpriseCardId) => {
    setActiveCard(cardId);
    setOpenedCards((prev) => {
      const next = new Set(prev);
      next.add(cardId);
      return next;
    });
  }, []);

  const handleSaveConfig = useCallback((updated: GiftConfig) => {
    setConfig(updated);
    saveGiftConfigToStorage(updated);
  }, []);

  const handleUpdateMemoryMedia = useCallback(
    (memoryId: string, mediaType: MemoryMediaType, file: File) => {
      const objectUrl = URL.createObjectURL(file);
      objectUrlsRef.current.push(objectUrl);
      void saveMemoryBlob(memoryId, file);

      setConfig((prev) => {
        const updated: GiftConfig = {
          ...prev,
          memories: updateMemoryMediaInList(prev.memories, memoryId, mediaType, objectUrl, true),
        };
        saveGiftConfigToStorage(updated);
        return updated;
      });
    },
    []
  );

  const handleAddMemoryMedia = useCallback(
    (title: string, dateLabel: string, caption: string, mediaType: MemoryMediaType, file: File) => {
      const id = `mem-custom-${Date.now()}`;
      const objectUrl = URL.createObjectURL(file);
      objectUrlsRef.current.push(objectUrl);
      void saveMemoryBlob(id, file);

      setConfig((prev) => {
        const nextNum = prev.memories.length + 1;
        const newMemory = {
          id,
          title,
          dateLabel: dateLabel.trim() || `Memory ${nextNum.toString().padStart(2, '0')}`,
          caption,
          scene: 'lavender-field' as const,
          mediaType,
          customImageUrl: mediaType === 'image' ? objectUrl : undefined,
          customVideoUrl: mediaType === 'video' ? objectUrl : undefined,
          hasLocalBlob: true,
          focalPoint: 'top' as const,
        };
        const updated: GiftConfig = {
          ...prev,
          memories: [...prev.memories, newMemory],
        };
        saveGiftConfigToStorage(updated);
        return updated;
      });
    },
    []
  );

  const handleUpdateMemoryText = useCallback(
    (memoryId: string, patch: { title: string; dateLabel: string; caption: string }) => {
      setConfig((prev) => {
        const updated: GiftConfig = {
          ...prev,
          memories: updateMemoryTextInList(prev.memories, memoryId, patch),
        };
        saveGiftConfigToStorage(updated);
        return updated;
      });
    },
    []
  );

  const handleDeleteMemory = useCallback((memoryId: string) => {
    void deleteMemoryBlob(memoryId);
    setConfig((prev) => {
      if (prev.memories.length <= 1) return prev;
      const updated: GiftConfig = {
        ...prev,
        memories: prev.memories.filter((m) => m.id !== memoryId),
      };
      saveGiftConfigToStorage(updated);
      return updated;
    });
  }, []);

  return (
    <div className="relative min-h-screen w-full" data-stage={stage}>
      {/* Persistent Ambient Music Element */}
      <audio
        ref={audioRef}
        src={AUDIO_TRACK_SRC}
        loop
        preload="metadata"
        onPlay={() => setIsMusicPlaying(true)}
        onPause={() => setIsMusicPlaying(false)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
      />

      {/* Front Page: Forest Garden Gate */}
      {!showGardenUnderlay && (
        <ForestGateScene
          recipientName={config.recipientName}
          gateGreeting={config.gateGreeting}
          isOpening={stage === 'opening' || stage === 'blooming'}
          isMusicPlaying={isMusicPlaying}
          onToggleMusic={toggleMusic}
          onEnterGarden={triggerGateToGardenTransition}
        />
      )}

      {/* Secret Garden Sanctuary (revealed beneath the parting floral bloom) */}
      {showGardenUnderlay && (
        <GardenSanctuary
          config={config}
          isPlaying={isMusicPlaying}
          currentTime={currentTime}
          duration={duration}
          openedCards={openedCards}
          onOpenCard={handleOpenCard}
          onOpenPersonalize={() => setPersonalizeOpen(true)}
          onReplayEntrance={handleReplayEntrance}
          onBackToGate={handleBackToGate}
          onTogglePlay={toggleMusic}
          onSeek={handleSeek}
        />
      )}

      {/* Video-Inspired Radial Floral Bloom Transition Overlay */}
      <FloralBloomTransition active={showBloomOverlay} />

      {/* Forest Garden Photo Memory Pavilion (video-inspired gallery with photos & videos) */}
      {activeCard === 'memories' && (
        <ForestMemoryPavilion
          recipientName={config.recipientName}
          senderName={config.senderName}
          memories={config.memories}
          isMusicPlaying={isMusicPlaying}
          onToggleMusic={toggleMusic}
          onPauseMusic={pauseMusic}
          onClose={() => setActiveCard(null)}
          onUpdateMemoryMedia={handleUpdateMemoryMedia}
          onAddMemoryMedia={handleAddMemoryMedia}
          onUpdateMemoryText={handleUpdateMemoryText}
          onDeleteMemory={handleDeleteMemory}
        />
      )}

      {/* Interactive Card Modals (Letter, Reasons, Bouquet) */}
      <SurpriseModal
        activeCard={activeCard === 'memories' ? null : activeCard}
        config={config}
        onClose={() => setActiveCard(null)}
      />

      {/* Personalize Gift Modal */}
      <PersonalizeModal
        open={personalizeOpen}
        config={config}
        onClose={() => setPersonalizeOpen(false)}
        onSave={handleSaveConfig}
      />
    </div>
  );
}
