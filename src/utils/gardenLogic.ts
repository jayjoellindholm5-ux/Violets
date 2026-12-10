export type GardenStage = 'gate' | 'opening' | 'blooming' | 'garden';

export type SurpriseCardId = 'memories' | 'letter' | 'reasons' | 'bouquet';

export type MemoryMediaType = 'image' | 'video';

export interface MemoryItem {
  id: string;
  title: string;
  dateLabel: string;
  caption: string;
  scene: 'twilight-walk' | 'lavender-field' | 'rainy-coffee' | 'moonlit-tulips';
  mediaType?: MemoryMediaType;
  customImageUrl?: string;
  customVideoUrl?: string;
  hasLocalBlob?: boolean;
  focalPoint?: 'top' | 'center';
  featured?: boolean;
}

export interface FlowerNote {
  id: string;
  name: string;
  variety: string;
  meaning: string;
  note: string;
  accentHex: string;
}

export interface GiftConfig {
  recipientName: string;
  senderName: string;
  gateGreeting: string;
  letterTitle: string;
  letterBody: string;
  reasons: string[];
  memories: MemoryItem[];
}

export const AUDIO_TRACK_SRC =
  './assets/aistudio/Daniel_Caesar_-_Blessed_67648d65.mp3';

export const AUDIO_TRACK_TITLE = 'Blessed';
export const AUDIO_TRACK_ARTIST = 'Daniel Caesar';

export const ANNIVERSARY_VIDEO_SRC =
  './assets/aistudio/copy_7251BC52-C46B-49DA-9067-1B25C07AF41E__1__fc6cbf5c.mp4';
export const ANNIVERSARY_VIDEO_TITLE = '4th Year Anniversary';
export const ANNIVERSARY_VIDEO_DATE = '12 / 15 / 26';

export const TRANSITION_TIMINGS_MS = {
  gateOpenToBloomDelay: 850,
  bloomRevealGardenDelay: 1150,
  bloomCompleteDelay: 2750,
} as const;

export const STORAGE_KEY = 'violet_garden_gift_v2';
export const LEGACY_STORAGE_KEY = 'violet_garden_gift_v1';

export const DEFAULT_GIFT_CONFIG: GiftConfig = {
  recipientName: 'You',
  senderName: 'Always Yours',
  gateGreeting: 'I waited by the forest gate with your favorite blooms.',
  letterTitle: 'To the one who makes every season bloom',
  letterBody:
    "Every quiet evening and every bright morning feels gentler since you walked into my life. I built this little violet sanctuary for you because you deserve a place filled with lavender calm, purple tulips, and the warmth you bring to my world.\n\nNo matter how busy the days get, remember that right here—behind this gate—there is someone endlessly grateful for your smile, your laugh, and every small moment we share.",
  reasons: [
    'The way your eyes light up whenever you spot purple flowers on a walk.',
    'How your laugh instantly turns an ordinary afternoon into my favorite memory.',
    'Your gentle patience and the quiet warmth you bring into every room.',
    'Every late-night conversation where time seems to stop just for us.',
    'The little details you notice that nobody else thinks to care about.',
    'How holding your hand feels like stepping into a peaceful garden.',
    'Your kindness, your strength, and the way you make me want to be better every day.',
    'Because even the sweetest song reminds me of you.',
  ],
  memories: [
    {
      id: 'mem-1',
      title: 'Purple Flower Plushie',
      dateLabel: 'Memory 01',
      caption: 'You hugging that giant violet blossom—already knowing purple fits your heart best.',
      scene: 'lavender-field',
      customImageUrl: './assets/aistudio/photo_6107364674132186911_y_f11bfa8f.jpg',
      focalPoint: 'top',
      featured: true,
    },
    {
      id: 'mem-2',
      title: 'Midnight Bouquet',
      dateLabel: 'Memory 02',
      caption: 'Holding a violet-wrapped bouquet beside me in the quiet dark—one of my favorite nights.',
      scene: 'moonlit-tulips',
      customImageUrl: './assets/aistudio/photo_6107364674132186910_y_df856b5a.jpg',
      focalPoint: 'top',
      featured: true,
    },
    {
      id: 'mem-3',
      title: 'Red Curtain Photobooth',
      dateLabel: 'Memory 03',
      caption: 'Two strips of pure laughter, warm hugs, and piggyback closeness behind the velvet curtain.',
      scene: 'twilight-walk',
      customImageUrl: './assets/aistudio/photo_6107364674132186913_y_1651b0ad.jpg',
      focalPoint: 'top',
      featured: true,
    },
    {
      id: 'mem-4',
      title: 'Candle & Little Cake',
      dateLabel: 'Memory 04',
      caption: 'Sitting side by side with a tiny lit candle—wishing for a hundred more celebrations with you.',
      scene: 'rainy-coffee',
      customImageUrl: './assets/aistudio/photo_6107364674132186909_y_221aed72.jpg',
      focalPoint: 'top',
    },
    {
      id: 'mem-5',
      title: 'Fries & Peace Signs',
      dateLabel: 'Memory 05',
      caption: 'Easy afternoon laughs over fries, matching energy, and zero rush to go anywhere else.',
      scene: 'twilight-walk',
      customImageUrl: './assets/aistudio/photo_6107364674132186916_y_9f6701b7.jpg',
      focalPoint: 'top',
    },
    {
      id: 'mem-6',
      title: 'Roses in Soft Blue',
      dateLabel: 'Memory 06',
      caption: 'Watching you smile down at a bouquet in your hands—every flower still tries to compete with you.',
      scene: 'moonlit-tulips',
      customImageUrl: './assets/aistudio/photo_6107364674132186914_y_159c8092.jpg',
      focalPoint: 'top',
    },
    {
      id: 'mem-7',
      title: 'Two Kids on a Polaroid',
      dateLabel: 'Memory 07',
      caption: 'Little us on faded film—like even back then the story was quietly waiting to find its way here.',
      scene: 'lavender-field',
      customImageUrl: './assets/aistudio/photo_6107364674132186912_y_69a8179a.jpg',
      focalPoint: 'center',
    },
    {
      id: 'mem-8',
      title: 'Late Night Shoulder Lean',
      dateLabel: 'Memory 08',
      caption: 'Close in the night air, right where everything feels calm, safe, and effortlessly ours.',
      scene: 'twilight-walk',
      customImageUrl: './assets/aistudio/photo_6107364674132186921_y_cb3e1c4f.jpg',
      focalPoint: 'top',
    },
    {
      id: 'mem-9',
      title: 'Across the Wooden Table',
      dateLabel: 'Memory 09',
      caption: 'A quiet dinner moment—just watching you across the table is enough to make the whole week worth it.',
      scene: 'rainy-coffee',
      customImageUrl: './assets/aistudio/photo_6107364674132186918_y_00f66058.jpg',
      focalPoint: 'top',
    },
    {
      id: 'mem-10',
      title: 'Beneath the Greenery',
      dateLabel: 'Memory 10',
      caption: 'So poised and radiant under the warm restaurant lights, with ivy leaves framed above you.',
      scene: 'lavender-field',
      customImageUrl: './assets/aistudio/photo_6107364674132186915_y_19511bbb.jpg',
      focalPoint: 'top',
    },
    {
      id: 'mem-11',
      title: 'Soft Candid Daydream',
      dateLabel: 'Memory 11',
      caption: 'Eyes closed with the gentlest little smile—frozen in a frame I could look at forever.',
      scene: 'rainy-coffee',
      customImageUrl: './assets/aistudio/photo_6107364674132186920_y_0e8374e9.jpg',
      focalPoint: 'top',
    },
    {
      id: 'mem-12',
      title: 'Sweet Close-Up',
      dateLabel: 'Memory 12',
      caption: 'A little ring, a quiet glance, and the kind of warmth no camera ever forgets to catch.',
      scene: 'twilight-walk',
      customImageUrl: './assets/aistudio/photo_6107364674132186917_y_e65b132f.jpg',
      focalPoint: 'top',
    },
    {
      id: 'mem-13',
      title: 'Ordinary Days Glow',
      dateLabel: 'Memory 13',
      caption: 'Even between busy school days and navy jackets, you carry light everywhere you go.',
      scene: 'lavender-field',
      customImageUrl: './assets/aistudio/photo_6107364674132186919_y_3ff66d03.jpg',
      focalPoint: 'top',
    },
  ],
};

export const BOUQUET_FLOWERS: FlowerNote[] = [
  {
    id: 'royal-tulip',
    name: 'Royal Violet Tulip',
    variety: 'Tulipa gesneriana',
    meaning: 'Admiration & quiet devotion',
    note: 'You carry a grace that makes every ordinary day feel extraordinary.',
    accentHex: '#7C4DFF',
  },
  {
    id: 'french-lavender',
    name: 'French Lavender',
    variety: 'Lavandula stoechas',
    meaning: 'Serenity & calm',
    note: 'Being beside you feels like exhaling after a long day—pure peace.',
    accentHex: '#A78BFA',
  },
  {
    id: 'champagne-tulip',
    name: 'Champagne Ivory Tulip',
    variety: 'Tulipa Triumph',
    meaning: 'Warmth & new beginnings',
    note: 'For every adventure waiting for us on the other side of tomorrow.',
    accentHex: '#E5D3B3',
  },
  {
    id: 'english-lavender',
    name: 'English Lavender',
    variety: 'Lavandula angustifolia',
    meaning: 'Unspoken tenderness',
    note: 'A reminder that you are thought of warmly, even in the quietest hours.',
    accentHex: '#9366D9',
  },
  {
    id: 'plum-tulip',
    name: 'Deep Plum Tulip',
    variety: 'Queen of Night',
    meaning: 'Depth & lasting promise',
    note: 'My favorite place to be is wherever we are together.',
    accentHex: '#5B21B6',
  },
];

export function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '0:00';
  }
  const whole = Math.floor(seconds);
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function getNextReasonIndex(currentIndex: number, totalReasons: number): number {
  if (totalReasons <= 1) return 0;
  return (currentIndex + 1) % totalReasons;
}

export function getWrappedIndex(currentIndex: number, delta: number, total: number): number {
  if (total <= 1) return 0;
  return (((currentIndex + delta) % total) + total) % total;
}

export function getFeaturedKeepsakeMemories(memories: MemoryItem[]): MemoryItem[] {
  const marked = memories.filter((m) => m.featured);
  if (marked.length >= 3) return marked.slice(0, 3);
  return memories.slice(0, 3);
}

export function shouldAutostartFromSearch(search: string): boolean {
  const params = new URLSearchParams(search);
  return params.get('autostart') === '1';
}

export function detectMediaTypeFromMimeOrName(mimeType?: string, fileName?: string): MemoryMediaType {
  if (mimeType && mimeType.toLowerCase().startsWith('video/')) {
    return 'video';
  }
  if (fileName && /\.(mp4|mov|webm|m4v|ogg|avi)$/i.test(fileName)) {
    return 'video';
  }
  return 'image';
}

export function updateMemoryTextInList(
  memories: MemoryItem[],
  memoryId: string,
  patch: { title: string; dateLabel: string; caption: string }
): MemoryItem[] {
  return memories.map((m) => {
    if (m.id !== memoryId) return m;
    const nextTitle = patch.title.trim().slice(0, 80) || m.title;
    const nextDate = patch.dateLabel.trim().slice(0, 40) || m.dateLabel;
    const nextCaption = patch.caption.trim().slice(0, 320) || m.caption;
    return {
      ...m,
      title: nextTitle,
      dateLabel: nextDate,
      caption: nextCaption,
    };
  });
}

export function updateMemoryMediaInList(
  memories: MemoryItem[],
  memoryId: string,
  mediaType: MemoryMediaType,
  mediaUrl: string,
  hasLocalBlob = false
): MemoryItem[] {
  return memories.map((m) => {
    if (m.id !== memoryId) return m;
    if (mediaType === 'video') {
      return {
        ...m,
        mediaType: 'video',
        customVideoUrl: mediaUrl,
        customImageUrl: undefined,
        hasLocalBlob,
      };
    }
    return {
      ...m,
      mediaType: 'image',
      customImageUrl: mediaUrl,
      customVideoUrl: undefined,
      hasLocalBlob,
    };
  });
}

export function normalizePublicAssetPath(url?: string): string | undefined {
  if (!url) return url;
  if (url.startsWith('/assets/')) {
    return `.${url}`;
  }
  return url;
}

export function sanitizeGiftConfig(input: Partial<GiftConfig>): GiftConfig {
  const rawRecipient = typeof input.recipientName === 'string' ? input.recipientName.trim() : '';
  const recipientName =
    rawRecipient.length > 0 && rawRecipient.toLowerCase() !== 'my love'
      ? rawRecipient.slice(0, 60)
      : DEFAULT_GIFT_CONFIG.recipientName;

  const senderName =
    typeof input.senderName === 'string' && input.senderName.trim().length > 0
      ? input.senderName.trim().slice(0, 60)
      : DEFAULT_GIFT_CONFIG.senderName;

  const gateGreeting =
    typeof input.gateGreeting === 'string' && input.gateGreeting.trim().length > 0
      ? input.gateGreeting.trim().slice(0, 140)
      : DEFAULT_GIFT_CONFIG.gateGreeting;

  const letterTitle =
    typeof input.letterTitle === 'string' && input.letterTitle.trim().length > 0
      ? input.letterTitle.trim().slice(0, 100)
      : DEFAULT_GIFT_CONFIG.letterTitle;

  const letterBody =
    typeof input.letterBody === 'string' && input.letterBody.trim().length > 0
      ? input.letterBody.trim().slice(0, 2000)
      : DEFAULT_GIFT_CONFIG.letterBody;

  const reasons =
    Array.isArray(input.reasons) && input.reasons.length > 0
      ? input.reasons
          .filter((r): r is string => typeof r === 'string' && r.trim().length > 0)
          .slice(0, 20)
      : DEFAULT_GIFT_CONFIG.reasons;

  const memories =
    Array.isArray(input.memories) && input.memories.length > 0
      ? input.memories.slice(0, 36).map((m) => ({
          ...m,
          customImageUrl: normalizePublicAssetPath(m.customImageUrl),
          customVideoUrl: normalizePublicAssetPath(m.customVideoUrl),
          mediaType: m.mediaType ?? (m.customVideoUrl ? 'video' : 'image'),
        }))
      : DEFAULT_GIFT_CONFIG.memories;

  return {
    recipientName,
    senderName,
    gateGreeting,
    letterTitle,
    letterBody,
    reasons: reasons.length > 0 ? reasons : DEFAULT_GIFT_CONFIG.reasons,
    memories,
  };
}

export function loadGiftConfigFromStorage(storage?: Pick<Storage, 'getItem'>): GiftConfig {
  try {
    const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!store) return DEFAULT_GIFT_CONFIG;
    const rawV2 = store.getItem(STORAGE_KEY);
    if (rawV2) {
      const parsed = JSON.parse(rawV2) as Partial<GiftConfig>;
      return sanitizeGiftConfig(parsed);
    }

    // Carry forward custom names/letter from v1 while upgrading memories to the 13 real photos
    const rawV1 = store.getItem(LEGACY_STORAGE_KEY);
    if (rawV1) {
      const parsedV1 = JSON.parse(rawV1) as Partial<GiftConfig>;
      const customV1Photos = Array.isArray(parsedV1.memories)
        ? parsedV1.memories.filter((m) => typeof m?.customImageUrl === 'string' && m.customImageUrl.length > 0)
        : [];
      return sanitizeGiftConfig({
        ...parsedV1,
        memories:
          customV1Photos.length > 0
            ? [...customV1Photos, ...DEFAULT_GIFT_CONFIG.memories]
            : DEFAULT_GIFT_CONFIG.memories,
      });
    }

    return DEFAULT_GIFT_CONFIG;
  } catch {
    return DEFAULT_GIFT_CONFIG;
  }
}

export function saveGiftConfigToStorage(
  config: GiftConfig,
  storage?: Pick<Storage, 'setItem'>
): void {
  try {
    const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
    if (!store) return;
    const sanitized = sanitizeGiftConfig(config);
    // Strip ephemeral blob: object URLs before persisting metadata; IndexedDB rehydrates them on load
    const persistable: GiftConfig = {
      ...sanitized,
      memories: sanitized.memories.map((m) => ({
        ...m,
        customImageUrl: m.customImageUrl?.startsWith('blob:') ? undefined : m.customImageUrl,
        customVideoUrl: m.customVideoUrl?.startsWith('blob:') ? undefined : m.customVideoUrl,
      })),
    };
    store.setItem(STORAGE_KEY, JSON.stringify(persistable));
  } catch {
    // Ignore quota or storage restriction errors gracefully
  }
}
