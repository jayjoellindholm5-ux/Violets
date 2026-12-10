import React from 'react';
import { Pause, Play, Volume2 } from 'lucide-react';
import {
  AUDIO_TRACK_ARTIST,
  AUDIO_TRACK_TITLE,
  formatAudioTime,
} from '../utils/gardenLogic';

interface CassettePlayerProps {
  recipientName: string;
  senderName: string;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  onTogglePlay: () => void;
  onSeek: (time: number) => void;
}

export const CassettePlayer: React.FC<CassettePlayerProps> = ({
  recipientName,
  senderName,
  isPlaying,
  currentTime,
  duration,
  onTogglePlay,
  onSeek,
}) => {
  const safeDuration = duration > 0 ? duration : 1;
  const progressPct = Math.min(100, Math.max(0, (currentTime / safeDuration) * 100));

  return (
    <div
      data-testid="cassette-player"
      className="mx-auto mt-6 w-full max-w-2xl rounded-2xl border border-[#d6c6eb] bg-[#f9f5fd]/95 p-4 shadow-[0_14px_38px_rgba(74,42,115,0.08)] sm:p-5"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        {/* Vintage Lavender & Cream Cassette Graphic (inspired by 00:07 of video) */}
        <div className="relative mx-auto w-full max-w-[248px] shrink-0 rounded-xl border border-[#cbb7e6] bg-[#ede4f7] p-3 shadow-inner sm:mx-0">
          {/* Cassette Label Strip */}
          <div className="rounded-md border border-[#d8c7ee] bg-[#fbf8fe] px-2.5 py-1.5 text-center">
            <p className="truncate text-[10px] font-medium tracking-[0.12em] text-[#7b5fa3] uppercase">
              For {recipientName} · {senderName}
            </p>
            <p className="font-display mt-0.5 text-base font-semibold text-[#2d1b46]">
              Songs for you
            </p>
          </div>

          {/* Tape Window & Two Spinning Reels */}
          <div className="mt-2.5 flex items-center justify-between rounded-lg bg-[#2e1d47] px-4 py-2.5">
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#d8c7ee] bg-[#f5eefc] ${
                isPlaying ? 'animate-cassette-spin' : ''
              }`}
              aria-hidden="true"
            >
              <div className="h-2.5 w-2.5 rounded-full bg-[#4a2b73]" />
              <div className="absolute h-6 w-0.5 bg-[#7e4eac]/40" />
              <div className="absolute h-0.5 w-6 bg-[#7e4eac]/40" />
            </div>

            <div className="mx-2 h-4 flex-1 overflow-hidden rounded border border-violet-300/25 bg-[#1e1230]">
              <div
                className="h-full bg-gradient-to-r from-[#8b5cf6]/50 via-[#c4a7e7]/70 to-[#8b5cf6]/50 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div
              className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#d8c7ee] bg-[#f5eefc] ${
                isPlaying ? 'animate-cassette-spin' : ''
              }`}
              aria-hidden="true"
            >
              <div className="h-2.5 w-2.5 rounded-full bg-[#4a2b73]" />
              <div className="absolute h-6 w-0.5 bg-[#7e4eac]/40" />
              <div className="absolute h-0.5 w-6 bg-[#7e4eac]/40" />
            </div>
          </div>

          {/* Bottom Trapezoid Detail */}
          <div className="mx-auto mt-2 h-2 w-28 rounded-t border-x border-t border-[#c4b0e0] bg-[#dfd0f2]" />
        </div>

        {/* Track Info & Interactive Audio Controls */}
        <div className="flex flex-1 flex-col justify-between">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-[#6f5891]">Now Playing</p>
              <h3 className="font-display text-2xl font-semibold text-[#231438]">
                {AUDIO_TRACK_TITLE}
              </h3>
              <p className="text-xs text-[#5f4a7d]">{AUDIO_TRACK_ARTIST}</p>
            </div>

            {/* Subtle animated equalizer when playing */}
            <div className="flex h-6 items-end gap-1 pt-1" aria-hidden="true">
              {[0, 0.2, 0.4, 0.15].map((delay, i) => (
                <span
                  key={i}
                  className={`w-1 rounded-full bg-[#7e4eac] transition-all ${
                    isPlaying ? 'animate-eq-bar h-5' : 'h-1.5 opacity-40'
                  }`}
                  style={{ animationDelay: `${delay}s` }}
                />
              ))}
            </div>
          </div>

          {/* Progress Scrubber */}
          <div className="mt-4">
            <label htmlFor="garden-audio-scrubber" className="sr-only">
              Song playback position
            </label>
            <input
              id="garden-audio-scrubber"
              type="range"
              min={0}
              max={safeDuration}
              step={0.5}
              value={Math.min(currentTime, safeDuration)}
              onChange={(e) => onSeek(Number(e.target.value))}
              className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#e2d4f4] accent-[#6d38a8]"
            />
            <div className="mt-1.5 flex items-center justify-between text-xs font-medium tabular-nums text-[#675089]">
              <span>{formatAudioTime(currentTime)}</span>
              <span>{duration > 0 ? formatAudioTime(duration) : '--:--'}</span>
            </div>
          </div>

          {/* Play / Pause Button */}
          <div className="mt-3 flex items-center justify-between">
            <button
              type="button"
              onClick={onTogglePlay}
              className="inline-flex items-center gap-2 rounded-full bg-[#5a2d8c] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#4b2378] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5a2d8c] whitespace-nowrap"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span>Pause Song</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  <span>Play Song</span>
                </>
              )}
            </button>

            <span className="inline-flex items-center gap-1.5 text-xs text-[#6e5890]">
              <Volume2 className="h-3.5 w-3.5" />
              <span>Ambient soundtrack</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
