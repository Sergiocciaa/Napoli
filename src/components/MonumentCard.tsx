import { BookOpen, MapPin, Pause, Play } from 'lucide-react';
import { MonumentItem } from '../types/guide';
import { MediaFrame } from './MediaFrame';

interface MonumentCardProps {
  monument: MonumentItem;
  isActive: boolean;
  isPlaying: boolean;
  onPlay: (monument: MonumentItem) => void;
  onOpenDetails: (monument: MonumentItem) => void;
  onViewOnMap?: (monument: MonumentItem) => void;
}

export function MonumentCard({
  monument,
  isActive,
  isPlaying,
  onPlay,
  onOpenDetails,
  onViewOnMap,
}: MonumentCardProps) {
  return (
    <article
      className={`flex flex-col overflow-hidden rounded-2xl bg-white transition-all duration-200 ${
        isActive
          ? 'ring-2 ring-[#134B70] border border-[#134B70] shadow-md'
          : 'border border-[#E4DDD0] hover:border-[#C8BFA8]'
      }`}
    >
      <MediaFrame
        imageUrl={monument.imageUrl}
        alt={monument.name}
        keyword={monument.imageKeyword}
        variant="monument"
        isActive={isActive}
        isPlaying={isPlaying}
        durationLabel={monument.estimatedMinutes}
        onPlayClick={() => onPlay(monument)}
      />

      <div className="flex flex-1 flex-col p-5">
        {/* Clean unboxed metadata with typographic separator */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#5C564E]">
          <span className="text-[#134B70]">{monument.neighborhood}</span>
          <span aria-hidden="true">·</span>
          <span>{monument.subZone}</span>
        </div>

        <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-[#1B1917] text-balance">
          <button
            type="button"
            onClick={() => onOpenDetails(monument)}
            className="text-left hover:text-[#134B70] transition-colors focus:outline-none focus-visible:underline"
          >
            {monument.name}
          </button>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#46413A] line-clamp-2">
          {monument.visualDescription}
        </p>

        {/* Rich cultural highlight teaser */}
        <div className="mt-4 border-t border-[#EFEAE0] pt-3 text-xs leading-relaxed text-[#5C564E]">
          <p className="line-clamp-2">
            <span className="font-semibold text-[#1B1917]">Cultura & Epoca: </span>
            {monument.culturalInfo.eraAndStyle}
          </p>
        </div>

        <div className="mt-auto pt-4 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onOpenDetails(monument)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-[#134B70] hover:bg-[#134B70]/8 transition-colors whitespace-nowrap shrink-0"
          >
            <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Cultura & Testo</span>
          </button>

          <div className="flex items-center gap-1.5">
            {onViewOnMap ? (
              <button
                type="button"
                onClick={() => onViewOnMap(monument)}
                aria-label={`Mostra ${monument.name} sulla mappa`}
                title="Vedi sulla mappa"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#E4DDD0] text-[#5C564E] hover:bg-[#F5F1E8] hover:text-[#134B70] transition-colors"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  `${monument.name} ${monument.address}`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Apri ${monument.name} su Google Maps`}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#E4DDD0] text-[#5C564E] hover:bg-[#F5F1E8] hover:text-[#1B1917] transition-colors"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </a>
            )}

            <button
              type="button"
              onClick={() => onPlay(monument)}
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 ${
                isPlaying
                  ? 'bg-[#0E3A57]'
                  : 'bg-[#134B70] hover:bg-[#0E3A57]'
              }`}
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>Pausa</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>{isActive ? 'Riprendi' : 'Ascolta'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
