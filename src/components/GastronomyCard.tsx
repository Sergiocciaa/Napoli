import { BookOpen, MapPin, Pause, Play, UtensilsCrossed } from 'lucide-react';
import { GastronomyItem } from '../types/guide';
import { MediaFrame } from './MediaFrame';

interface GastronomyCardProps {
  spot: GastronomyItem;
  isActive: boolean;
  isPlaying: boolean;
  onPlay: (spot: GastronomyItem) => void;
  onOpenDetails: (spot: GastronomyItem) => void;
  onViewOnMap?: (spot: GastronomyItem) => void;
}

export function GastronomyCard({
  spot,
  isActive,
  isPlaying,
  onPlay,
  onOpenDetails,
  onViewOnMap,
}: GastronomyCardProps) {
  return (
    <article
      className={`flex flex-col overflow-hidden rounded-2xl bg-white transition-all duration-200 ${
        isActive
          ? 'ring-2 ring-[#B54B2B] border border-[#B54B2B] shadow-md'
          : 'border border-[#E4DDD0] hover:border-[#C8BFA8]'
      }`}
    >
      <MediaFrame
        imageUrl={spot.imageUrl}
        alt={spot.name}
        keyword={spot.imageKeyword}
        variant="gastronomy"
        isActive={isActive}
        isPlaying={isPlaying}
        durationLabel={spot.estimatedSeconds}
        onPlayClick={() => onPlay(spot)}
      />

      <div className="flex flex-1 flex-col p-5">
        {/* Clean unboxed metadata with typographic separators */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#5C564E]">
          <span className="text-[#B54B2B]">{spot.category}</span>
          <span aria-hidden="true">·</span>
          <span>{spot.priceRange}</span>
          <span aria-hidden="true">·</span>
          <span>{spot.subZone}</span>
        </div>

        <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-[#1B1917] text-balance">
          <button
            type="button"
            onClick={() => onOpenDetails(spot)}
            className="text-left hover:text-[#B54B2B] transition-colors focus:outline-none focus-visible:underline"
          >
            {spot.name}
          </button>
        </h3>

        <div className="mt-2.5 flex items-start gap-2 text-sm text-[#1B1917]">
          <UtensilsCrossed
            className="mt-0.5 h-4 w-4 shrink-0 text-[#B8862D]"
            aria-hidden="true"
          />
          <p className="font-medium leading-snug">{spot.signatureDish}</p>
        </div>

        <p className="mt-3 border-t border-[#EFEAE0] pt-3 text-xs leading-relaxed text-[#5C564E] line-clamp-2">
          <span className="font-semibold text-[#1B1917]">Consiglio: </span>
          {spot.practicalTip}
        </p>

        <div className="mt-auto pt-4 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onOpenDetails(spot)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-[#B54B2B] hover:bg-[#B54B2B]/8 transition-colors whitespace-nowrap shrink-0"
          >
            <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Leggi & Mappa</span>
          </button>

          <div className="flex items-center gap-1.5">
            {onViewOnMap ? (
              <button
                type="button"
                onClick={() => onViewOnMap(spot)}
                aria-label={`Mostra ${spot.name} sulla mappa`}
                title="Vedi sulla mappa"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#E4DDD0] text-[#5C564E] hover:bg-[#F5F1E8] hover:text-[#B54B2B] transition-colors"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  spot.mapsQuery
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Apri ${spot.name} su Google Maps`}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#E4DDD0] text-[#5C564E] hover:bg-[#F5F1E8] hover:text-[#1B1917] transition-colors"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </a>
            )}

            <button
              type="button"
              onClick={() => onPlay(spot)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[#B54B2B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#963C21] transition-colors whitespace-nowrap shrink-0"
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
