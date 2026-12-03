import { useState } from 'react';
import { Landmark, Pause, Play, UtensilsCrossed, Volume2 } from 'lucide-react';

interface MediaFrameProps {
  imageUrl: string;
  alt: string;
  keyword: string;
  variant: 'monument' | 'gastronomy';
  isActive: boolean;
  isPlaying: boolean;
  durationLabel: string;
  onPlayClick: () => void;
}

export function MediaFrame({
  imageUrl,
  alt,
  keyword,
  variant,
  isActive,
  isPlaying,
  durationLabel,
  onPlayClick,
}: MediaFrameProps) {
  const [imgError, setImgError] = useState(false);

  const accentBg = variant === 'monument' ? 'bg-[#134B70]' : 'bg-[#B54B2B]';
  const accentHover =
    variant === 'monument' ? 'hover:bg-[#0E3A57]' : 'hover:bg-[#963C21]';

  return (
    <button
      type="button"
      onClick={onPlayClick}
      aria-label={
        isPlaying
          ? `Metti in pausa l'audioguida di ${alt}`
          : `Ascolta l'audioguida di ${alt}`
      }
      className="group relative block w-full aspect-[16/10] overflow-hidden bg-[#EBE5D9] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#134B70]"
    >
      {!imgError ? (
        <img
          src={imageUrl}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div
          className={`flex h-full w-full flex-col items-center justify-center p-4 text-center ${
            variant === 'monument'
              ? 'bg-gradient-to-br from-[#134B70]/15 via-[#E8E0D2] to-[#B8862D]/20'
              : 'bg-gradient-to-br from-[#B54B2B]/15 via-[#EFE7DA] to-[#B8862D]/20'
          }`}
        >
          {variant === 'monument' ? (
            <Landmark className="h-9 w-9 text-[#134B70]/70 mb-2" strokeWidth={1.5} />
          ) : (
            <UtensilsCrossed className="h-9 w-9 text-[#B54B2B]/70 mb-2" strokeWidth={1.5} />
          )}
          <span className="font-display text-sm font-medium text-[#1B1917] line-clamp-2 max-w-[220px]">
            {alt}
          </span>
          <span className="mt-1 text-[11px] text-[#5C564E]">{keyword}</span>
        </div>
      )}

      {/* Measured contrast scrim for legible media overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10"
      />

      {/* Active audio wave equalizer indicator */}
      {isActive && (
        <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2 rounded-lg bg-black/70 px-2.5 py-1.5 text-white backdrop-blur-sm">
          <div className="flex h-3.5 items-end gap-0.5" aria-hidden="true">
            <span
              className={`w-0.5 rounded-full bg-[#E5B869] ${
                isPlaying ? 'audio-bar h-3.5' : 'h-1.5'
              }`}
            />
            <span
              className={`w-0.5 rounded-full bg-[#E5B869] ${
                isPlaying ? 'audio-bar audio-bar-delay-1 h-3.5' : 'h-2.5'
              }`}
            />
            <span
              className={`w-0.5 rounded-full bg-[#E5B869] ${
                isPlaying ? 'audio-bar audio-bar-delay-2 h-3.5' : 'h-1.5'
              }`}
            />
            <span
              className={`w-0.5 rounded-full bg-[#E5B869] ${
                isPlaying ? 'audio-bar audio-bar-delay-3 h-3.5' : 'h-2'
              }`}
            />
          </div>
          <span className="text-xs font-medium tracking-wide">
            {isPlaying ? 'In ascolto' : 'In pausa'}
          </span>
        </div>
      )}

      {/* Duration label top-right */}
      <div className="pointer-events-none absolute top-3 right-3 flex items-center gap-1 rounded-lg bg-black/55 px-2 py-1 text-[11px] font-medium text-white/95 backdrop-blur-sm tabular-nums">
        <Volume2 className="h-3 w-3" aria-hidden="true" />
        <span>{durationLabel}</span>
      </div>

      {/* Prominent Play / Pause action overlay on photo */}
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3">
        <span className="text-xs font-medium text-white/90 drop-shadow-sm">
          {isPlaying ? 'Tocca la foto per mettere in pausa' : 'Tocca per ascoltare'}
        </span>
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white shadow-md transition-transform duration-150 group-hover:scale-105 group-active:scale-95 ${accentBg} ${accentHover}`}
        >
          {isPlaying ? (
            <Pause className="h-5 w-5 fill-current" aria-hidden="true" />
          ) : (
            <Play className="h-5 w-5 translate-x-0.5 fill-current" aria-hidden="true" />
          )}
        </span>
      </div>
    </button>
  );
}
