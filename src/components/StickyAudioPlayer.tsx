import { FileText, Pause, Play, Square } from 'lucide-react';
import { GuideItem, PlaybackSpeed } from '../types/guide';

interface StickyAudioPlayerProps {
  activeItem: GuideItem | null;
  isPlaying: boolean;
  isPaused: boolean;
  speed: PlaybackSpeed;
  activeSentenceIndex: number;
  totalSentences: number;
  speechSupported: boolean;
  onTogglePlayPause: () => void;
  onStop: () => void;
  onChangeSpeed: (speed: PlaybackSpeed) => void;
  onOpenTranscript: (item: GuideItem) => void;
}

const SPEEDS: PlaybackSpeed[] = [0.8, 1, 1.2];

export function StickyAudioPlayer({
  activeItem,
  isPlaying,
  isPaused,
  speed,
  activeSentenceIndex,
  totalSentences,
  speechSupported,
  onTogglePlayPause,
  onStop,
  onChangeSpeed,
  onOpenTranscript,
}: StickyAudioPlayerProps) {
  if (!activeItem) return null;

  const isMonument = activeItem.kind === 'monument';
  const progressPct =
    totalSentences > 0
      ? Math.min(100, Math.round(((activeSentenceIndex + 1) / totalSentences) * 100))
      : 0;

  return (
    <aside
      aria-label="Lettore audioguida"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#DED6C6] bg-white/95 backdrop-blur-md shadow-[0_-8px_30px_rgba(27,25,23,0.08)]"
    >
      {/* Thin top progress indicator */}
      <div className="h-0.5 w-full bg-[#EFEAE0]">
        <div
          className={`h-full transition-all duration-300 ${
            isMonument ? 'bg-[#134B70]' : 'bg-[#B54B2B]'
          }`}
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-3 py-2 sm:px-6 sm:py-2.5">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Track identity + live state */}
          <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
            <div
              className={`hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                isMonument
                  ? 'bg-[#134B70]/10 text-[#134B70]'
                  : 'bg-[#B54B2B]/10 text-[#B54B2B]'
              }`}
              aria-hidden="true"
            >
              <div className="flex h-4 items-end gap-0.5">
                <span
                  className={`w-0.5 rounded-full bg-current ${
                    isPlaying && !isPaused ? 'audio-bar h-4' : 'h-1.5'
                  }`}
                />
                <span
                  className={`w-0.5 rounded-full bg-current ${
                    isPlaying && !isPaused ? 'audio-bar audio-bar-delay-1 h-4' : 'h-3'
                  }`}
                />
                <span
                  className={`w-0.5 rounded-full bg-current ${
                    isPlaying && !isPaused ? 'audio-bar audio-bar-delay-2 h-4' : 'h-2'
                  }`}
                />
              </div>
            </div>

            <div className="min-w-0">
              <p className="truncate font-display text-sm sm:text-base font-semibold text-[#1B1917]">
                {activeItem.name}
              </p>
              <p className="truncate text-[11px] sm:text-xs text-[#5C564E] tabular-nums">
                {!speechSupported
                  ? 'Sintesi vocale non disponibile: usa Leggi il testo'
                  : isPaused
                  ? `In pausa · ${activeSentenceIndex + 1}/${totalSentences}`
                  : `In ascolto · ${activeSentenceIndex + 1}/${totalSentences} · ${activeItem.neighborhood}`}
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            {/* Speed selector (compact segmented buttons) */}
            <div
              role="group"
              aria-label="Velocità di riproduzione"
              className="hidden md:flex items-center rounded-lg bg-[#F1ECE1] p-0.5"
            >
              {SPEEDS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => onChangeSpeed(s)}
                  className={`min-h-[36px] rounded-md px-2.5 text-xs font-semibold tabular-nums transition-colors ${
                    speed === s
                      ? 'bg-white text-[#1B1917] shadow-sm'
                      : 'text-[#5C564E] hover:text-[#1B1917]'
                  }`}
                >
                  {s}x
                </button>
              ))}
            </div>

            {/* Mobile cycle speed button */}
            <button
              type="button"
              onClick={() => {
                const next =
                  SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length];
                onChangeSpeed(next);
              }}
              aria-label={`Velocità attuale ${speed}x. Tocca per cambiare`}
              className="md:hidden inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg bg-[#F1ECE1] px-2 text-xs font-semibold text-[#1B1917] tabular-nums"
            >
              {speed}x
            </button>

            {/* Read Transcript Button */}
            <button
              type="button"
              onClick={() => onOpenTranscript(activeItem)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#E4DDD0] bg-white px-2.5 sm:px-3.5 py-2 text-xs font-semibold text-[#1B1917] hover:bg-[#F5F1E8] transition-colors whitespace-nowrap shrink-0"
            >
              <FileText className="h-4 w-4 text-[#134B70]" aria-hidden="true" />
              <span className="hidden sm:inline">Leggi il testo</span>
              <span className="sm:hidden">Testo</span>
            </button>

            {/* Play / Pause Button */}
            <button
              type="button"
              onClick={onTogglePlayPause}
              aria-label={isPlaying && !isPaused ? 'Pausa' : 'Riprendi'}
              className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-white transition-colors ${
                isMonument
                  ? 'bg-[#134B70] hover:bg-[#0E3A57]'
                  : 'bg-[#B54B2B] hover:bg-[#963C21]'
              }`}
            >
              {isPlaying && !isPaused ? (
                <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
              ) : (
                <Play className="h-4 w-4 translate-x-0.5 fill-current" aria-hidden="true" />
              )}
            </button>

            {/* Stop Button */}
            <button
              type="button"
              onClick={onStop}
              aria-label="Ferma riproduzione"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#E4DDD0] text-[#5C564E] hover:bg-[#F5F1E8] hover:text-[#1B1917] transition-colors"
            >
              <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
