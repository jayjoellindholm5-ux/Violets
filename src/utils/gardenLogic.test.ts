import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ANNIVERSARY_VIDEO_SRC,
  AUDIO_TRACK_ARTIST,
  AUDIO_TRACK_SRC,
  AUDIO_TRACK_TITLE,
  DEFAULT_GIFT_CONFIG,
  detectMediaTypeFromMimeOrName,
  formatAudioTime,
  getFeaturedKeepsakeMemories,
  getNextReasonIndex,
  getWrappedIndex,
  LEGACY_STORAGE_KEY,
  loadGiftConfigFromStorage,
  normalizePublicAssetPath,
  sanitizeGiftConfig,
  saveGiftConfigToStorage,
  shouldAutostartFromSearch,
  TRANSITION_TIMINGS_MS,
  updateMemoryMediaInList,
  updateMemoryTextInList,
} from './gardenLogic';

test('formatAudioTime formats seconds cleanly into m:ss', () => {
  assert.equal(formatAudioTime(0), '0:00');
  assert.equal(formatAudioTime(9), '0:09');
  assert.equal(formatAudioTime(65), '1:05');
  assert.equal(formatAudioTime(192.9), '3:12');
  assert.equal(formatAudioTime(-5), '0:00');
  assert.equal(formatAudioTime(Number.NaN), '0:00');
});

test('getNextReasonIndex wraps around totalReasons', () => {
  assert.equal(getNextReasonIndex(0, 8), 1);
  assert.equal(getNextReasonIndex(7, 8), 0);
  assert.equal(getNextReasonIndex(0, 1), 0);
});

test('getWrappedIndex wraps cleanly forward and backward across gallery photos', () => {
  assert.equal(getWrappedIndex(0, -1, 13), 12);
  assert.equal(getWrappedIndex(12, 1, 13), 0);
  assert.equal(getWrappedIndex(5, 2, 13), 7);
  assert.equal(getWrappedIndex(0, 1, 1), 0);
});

test('shouldAutostartFromSearch detects autostart=1 query param', () => {
  assert.equal(shouldAutostartFromSearch('?autostart=1'), true);
  assert.equal(shouldAutostartFromSearch('?foo=bar&autostart=1'), true);
  assert.equal(shouldAutostartFromSearch('?autostart=0'), false);
  assert.equal(shouldAutostartFromSearch(''), false);
});

test('DEFAULT_GIFT_CONFIG ships all 13 uploaded couple photos, keepsake highlights, anniversary video, Daniel Caesar Blessed track, and avoids My Love', () => {
  assert.equal(/my love/i.test(DEFAULT_GIFT_CONFIG.recipientName), false);
  assert.equal(DEFAULT_GIFT_CONFIG.recipientName, 'You');
  assert.equal(AUDIO_TRACK_SRC, './assets/aistudio/Daniel_Caesar_-_Blessed_67648d65.mp3');
  assert.equal(AUDIO_TRACK_TITLE, 'Blessed');
  assert.equal(AUDIO_TRACK_ARTIST, 'Daniel Caesar');
  assert.equal(DEFAULT_GIFT_CONFIG.memories.length, 13);
  for (const mem of DEFAULT_GIFT_CONFIG.memories) {
    assert.ok(mem.customImageUrl?.startsWith('./assets/aistudio/photo_'));
    assert.ok(mem.customImageUrl?.endsWith('.jpg'));
  }
  const keepsakes = getFeaturedKeepsakeMemories(DEFAULT_GIFT_CONFIG.memories);
  assert.equal(keepsakes.length, 3);
  assert.ok(ANNIVERSARY_VIDEO_SRC.startsWith('./assets/aistudio/'));
  assert.ok(ANNIVERSARY_VIDEO_SRC.endsWith('.mp4'));
});

test('normalizePublicAssetPath converts root-relative /assets/ paths to relative ./assets/ for subpath hosting', () => {
  assert.equal(
    normalizePublicAssetPath('/assets/aistudio/photo_1.jpg'),
    './assets/aistudio/photo_1.jpg'
  );
  assert.equal(
    normalizePublicAssetPath('./assets/aistudio/photo_1.jpg'),
    './assets/aistudio/photo_1.jpg'
  );
  assert.equal(normalizePublicAssetPath('blob:http://localhost:3000/123'), 'blob:http://localhost:3000/123');
});

test('sanitizeGiftConfig upgrades legacy My Love recipientName to You and preserves valid memories', () => {
  const sanitized = sanitizeGiftConfig({
    recipientName: 'My Love',
    senderName: 'Leo',
    letterTitle: '',
    letterBody: 'My custom love note.',
    memories: DEFAULT_GIFT_CONFIG.memories,
  });
  assert.equal(sanitized.recipientName, 'You');
  assert.equal(sanitized.senderName, 'Leo');
  assert.equal(sanitized.letterTitle, DEFAULT_GIFT_CONFIG.letterTitle);
  assert.equal(sanitized.letterBody, 'My custom love note.');
  assert.equal(sanitized.memories.length, 13);

  const blankRecipient = sanitizeGiftConfig({ recipientName: '   ' });
  assert.equal(blankRecipient.recipientName, 'You');
});

test('detectMediaTypeFromMimeOrName classifies videos and photos reliably', () => {
  assert.equal(detectMediaTypeFromMimeOrName('video/mp4', 'clip.mp4'), 'video');
  assert.equal(detectMediaTypeFromMimeOrName('', 'memory.MOV'), 'video');
  assert.equal(detectMediaTypeFromMimeOrName('', 'reel.webm'), 'video');
  assert.equal(detectMediaTypeFromMimeOrName('image/jpeg', 'pic.jpg'), 'image');
  assert.equal(detectMediaTypeFromMimeOrName('', 'snapshot.png'), 'image');
});

test('updateMemoryTextInList edits title, dateLabel, and caption while falling back cleanly on blanks', () => {
  const updated = updateMemoryTextInList(DEFAULT_GIFT_CONFIG.memories, 'mem-1', {
    title: 'Our Favorite Walk',
    dateLabel: 'Oct 14',
    caption: 'Walking under purple dusk.',
  });
  const target = updated.find((m) => m.id === 'mem-1');
  assert.equal(target?.title, 'Our Favorite Walk');
  assert.equal(target?.dateLabel, 'Oct 14');
  assert.equal(target?.caption, 'Walking under purple dusk.');

  const blankFallback = updateMemoryTextInList(updated, 'mem-1', {
    title: '   ',
    dateLabel: '',
    caption: 'Updated note only',
  });
  const targetAfterBlank = blankFallback.find((m) => m.id === 'mem-1');
  assert.equal(targetAfterBlank?.title, 'Our Favorite Walk');
  assert.equal(targetAfterBlank?.dateLabel, 'Oct 14');
  assert.equal(targetAfterBlank?.caption, 'Updated note only');
});

test('updateMemoryMediaInList switches frame cleanly between photo and video', () => {
  const asVideo = updateMemoryMediaInList(
    DEFAULT_GIFT_CONFIG.memories,
    'mem-2',
    'video',
    'blob:video-123',
    true
  );
  const vidItem = asVideo.find((m) => m.id === 'mem-2');
  assert.equal(vidItem?.mediaType, 'video');
  assert.equal(vidItem?.customVideoUrl, 'blob:video-123');
  assert.equal(vidItem?.customImageUrl, undefined);
  assert.equal(vidItem?.hasLocalBlob, true);

  const backToImage = updateMemoryMediaInList(asVideo, 'mem-2', 'image', 'blob:img-456', true);
  const imgItem = backToImage.find((m) => m.id === 'mem-2');
  assert.equal(imgItem?.mediaType, 'image');
  assert.equal(imgItem?.customImageUrl, 'blob:img-456');
  assert.equal(imgItem?.customVideoUrl, undefined);
  assert.equal(imgItem?.hasLocalBlob, true);
});

test('storage helpers save and load sanitized config, strip blob URLs, and upgrade legacy v1 entries', () => {
  const mem = new Map<string, string>();
  const mockStorage = {
    getItem: (k: string) => mem.get(k) ?? null,
    setItem: (k: string, v: string) => {
      mem.set(k, v);
    },
  };

  // Legacy v1 migration preserves custom names while upgrading memories to the 13 photos
  mem.set(
    LEGACY_STORAGE_KEY,
    JSON.stringify({ recipientName: 'Aly', senderName: 'Noah', memories: [] })
  );
  const migrated = loadGiftConfigFromStorage(mockStorage);
  assert.equal(migrated.recipientName, 'Aly');
  assert.equal(migrated.senderName, 'Noah');
  assert.equal(migrated.memories.length, 13);

  saveGiftConfigToStorage(
    {
      ...DEFAULT_GIFT_CONFIG,
      recipientName: 'Sofia',
      senderName: 'Marco',
      memories: [
        {
          id: 'vid-1',
          title: 'Sunset Clip',
          dateLabel: 'Today',
          caption: 'A moment on film.',
          scene: 'twilight-walk',
          mediaType: 'video',
          customVideoUrl: 'blob:http://localhost:3000/abc',
          hasLocalBlob: true,
        },
        ...DEFAULT_GIFT_CONFIG.memories,
      ],
    },
    mockStorage
  );

  const loaded = loadGiftConfigFromStorage(mockStorage);
  assert.equal(loaded.recipientName, 'Sofia');
  assert.equal(loaded.senderName, 'Marco');
  assert.equal(loaded.memories.length, 14);
  assert.equal(loaded.memories[0].customVideoUrl, undefined);
  assert.equal(loaded.memories[0].hasLocalBlob, true);
});

test('TRANSITION_TIMINGS_MS orders gate opening, garden reveal, and bloom completion cleanly', () => {
  assert.ok(TRANSITION_TIMINGS_MS.gateOpenToBloomDelay > 0);
  assert.ok(
    TRANSITION_TIMINGS_MS.bloomRevealGardenDelay < TRANSITION_TIMINGS_MS.bloomCompleteDelay
  );
});
