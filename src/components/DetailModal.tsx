import { useEffect, useMemo } from 'react';
import {
  Clock,
  ExternalLink,
  Landmark,
  MapPin,
  Pause,
  Play,
  Sparkles,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { GASTRONOMY_SPOTS } from '../data/gastronomy';
import { GastronomyItem, GuideItem } from '../types/guide';

interface DetailModalProps {
  item: GuideItem | null;
  activeItem: GuideItem | null;
  isPlaying: boolean;
  activeSentenceIndex: number;
  onClose: () => void;
  onPlayItem: (item: GuideItem) => void;
  onViewOnMap?: (item: GuideItem) => void;
}

function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function DetailModal({
  item,
  activeItem,
  isPlaying,
  activeSentenceIndex,
  onClose,
  onPlayItem,
  onViewOnMap,
}: DetailModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  const nearbySpots: GastronomyItem[] = useMemo(() => {
    if (!item || item.kind !== 'monument') return [];
    const sameNeighborhood = GASTRONOMY_SPOTS.filter(
      (g) => g.neighborhood === item.neighborhood
    );
    // Prioritize matching subZone if possible, return 2
    const sorted = [...sameNeighborhood].sort((a, b) => {
      const aMatch = item.subZone
        .toLowerCase()
        .includes(a.subZone.toLowerCase().split(' ')[0])
        ? -1
        : 0;
      const bMatch = item.subZone
        .toLowerCase()
        .includes(b.subZone.toLowerCase().split(' ')[0])
        ? -1
        : 0;
      return aMatch - bMatch;
    });
    return sorted.slice(0, 2);
  }, [item]);

  const sentences = useMemo(() => {
    if (!item) return [];
    return splitSentences(item.audioScript);
  }, [item]);

  if (!item) return null;

  const isThisActive = activeItem?.id === item.id;
  const isThisPlaying = isThisActive && isPlaying;
  const isMonument = item.kind === 'monument';
  const accentBtn = isMonument
    ? 'bg-[#134B70] hover:bg-[#0E3A57]'
    : 'bg-[#B54B2B] hover:bg-[#963C21]';

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    isMonument ? `${item.name} ${item.address}` : item.mapsQuery
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-sm sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl sm:rounded-2xl bg-[#F9F6F0] shadow-2xl border border-[#E4DDD0]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile grab handle */}
        <div className="sm:hidden flex justify-center pt-3 pb-1 bg-white">
          <span className="h-1.5 w-10 rounded-full bg-[#D6CEBE]" />
        </div>

        {/* Sticky top modal header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E4DDD0] bg-white px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-[#5C564E]">
              <span className={isMonument ? 'text-[#134B70]' : 'text-[#B54B2B]'}>
                {isMonument ? item.neighborhood : item.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>{item.subZone}</span>
              {!isMonument && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{item.priceRange}</span>
                </>
              )}
            </div>
            <h2
              id="modal-title"
              className="mt-1 font-display text-xl sm:text-2xl font-semibold leading-tight text-[#1B1917] text-balance"
            >
              {item.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi scheda"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#5C564E] hover:bg-[#EFEAE0] hover:text-[#1B1917] transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto px-5 py-5 sm:px-6 space-y-6 pb-8">
          {/* Quick Media & Audio Bar */}
          <div className="overflow-hidden rounded-2xl border border-[#E4DDD0] bg-white">
            <div className="relative aspect-[16/9] w-full bg-[#EBE5D9]">
              <img
                src={item.imageUrl}
                alt={item.name}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
              />
              <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-medium text-white/95">
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate max-w-[230px] sm:max-w-xs">{item.address}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  {onViewOnMap && (
                    <button
                      type="button"
                      onClick={() => {
                        onViewOnMap(item);
                        onClose();
                      }}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#134B70] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0E3A57] transition-colors whitespace-nowrap shrink-0"
                    >
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Vedi su Mappa</span>
                    </button>
                  )}
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#1B1917] hover:bg-white transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div className="flex items-center gap-2 text-xs text-[#5C564E]">
                <Clock className="h-4 w-4 text-[#B8862D]" aria-hidden="true" />
                <span>
                  Durata ascolto:{' '}
                  <strong className="text-[#1B1917]">
                    {isMonument ? item.estimatedMinutes : item.estimatedSeconds}
                  </strong>
                </span>
              </div>

              <button
                type="button"
                onClick={() => onPlayItem(item)}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 ${accentBtn}`}
              >
                {isThisPlaying ? (
                  <>
                    <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
                    <span>Metti in pausa</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                    <span>
                      {isThisActive ? 'Riprendi audioguida' : 'Ascolta audioguida'}
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Cultural Dossier (Monument) OR Culinary Dossier (Gastronomy) */}
          {isMonument ? (
            <section aria-label="Approfondimento culturale" className="space-y-4">
              <div className="flex items-center gap-2">
                <Landmark className="h-4 w-4 text-[#134B70]" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold text-[#1B1917]">
                  Scheda Culturale & Storica
                </h3>
              </div>

              <dl className="divide-y divide-[#E4DDD0] rounded-2xl border border-[#E4DDD0] bg-white px-5">
                <div className="py-3.5">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C564E]">
                    Epoca e Stile
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#1B1917]">
                    {item.culturalInfo.eraAndStyle}
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C564E]">
                    Artisti e Protagonisti
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#1B1917]">
                    {item.culturalInfo.artistsAndFigures}
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C564E]">
                    Curiosità e Leggende
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#1B1917]">
                    {item.culturalInfo.curiosity}
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C564E]">
                    Consiglio di Visita
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#1B1917]">
                    {item.culturalInfo.visitingTip}
                  </dd>
                </div>
              </dl>

              {item.culturalInfo.travelerQuote && (
                <figure className="border-y border-[#D6CEBE] py-4 px-2 text-center">
                  <blockquote className="font-display text-base sm:text-lg italic leading-relaxed text-[#1B1917]">
                    «{item.culturalInfo.travelerQuote.text}»
                  </blockquote>
                  <figcaption className="mt-2 text-xs font-medium text-[#5C564E]">
                    Viaggiatori illustri · {item.culturalInfo.travelerQuote.author}
                  </figcaption>
                </figure>
              )}
            </section>
          ) : (
            <section aria-label="Dettagli gastronomici" className="space-y-4">
              <div className="flex items-center gap-2">
                <UtensilsCrossed className="h-4 w-4 text-[#B54B2B]" aria-hidden="true" />
                <h3 className="font-display text-lg font-semibold text-[#1B1917]">
                  Consigli del Buongustaio
                </h3>
              </div>

              <dl className="divide-y divide-[#E4DDD0] rounded-2xl border border-[#E4DDD0] bg-white px-5">
                <div className="py-3.5">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C564E]">
                    Piatto Simbolo da Non Perdere
                  </dt>
                  <dd className="mt-1 text-sm font-medium leading-relaxed text-[#1B1917]">
                    {item.signatureDish}
                  </dd>
                </div>
                <div className="py-3.5">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C564E]">
                    Consiglio Pratico
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#1B1917]">
                    {item.practicalTip}
                  </dd>
                </div>
                <div className="py-3.5 flex items-center justify-between gap-4">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C564E]">
                      Indirizzo e Zona
                    </dt>
                    <dd className="mt-1 text-sm text-[#1B1917]">{item.address}</dd>
                  </div>
                  <div className="text-right">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C564E]">
                      Fascia
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[#B54B2B]">
                      {item.priceRange}
                    </dd>
                  </div>
                </div>
              </dl>
            </section>
          )}

          {/* Synchronized Readable Transcript */}
          <section aria-label="Trascrizione completa dell'audioguida" className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-lg font-semibold text-[#1B1917]">
                Testo dell’Audioguida
              </h3>
              {isThisActive && (
                <span className="text-xs font-medium text-[#134B70]">
                  Sincronizzazione attiva
                </span>
              )}
            </div>

            <div className="rounded-2xl border border-[#E4DDD0] bg-white p-5 leading-relaxed text-[15px] text-[#2D2926]">
              <p className="space-x-1">
                {sentences.map((sentence, idx) => {
                  const isSentenceActive =
                    isThisActive && idx === activeSentenceIndex;
                  return (
                    <span
                      key={idx}
                      className={`transition-colors duration-200 rounded px-0.5 ${
                        isSentenceActive
                          ? isMonument
                            ? 'bg-[#134B70]/15 text-[#134B70] font-medium'
                            : 'bg-[#B54B2B]/15 text-[#963C21] font-medium'
                          : ''
                      }`}
                    >
                      {sentence}
                    </span>
                  );
                })}
              </p>
            </div>
          </section>

          {/* Intelligent Neighborhood Link: Pausa golosa nelle vicinanze */}
          {isMonument && nearbySpots.length > 0 && (
            <section
              aria-label="Pausa golosa nelle vicinanze"
              className="rounded-2xl border border-[#E4DDD0] bg-[#F3EDE2] p-5 space-y-4"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#B54B2B]" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#1B1917]">
                    Pausa golosa nelle vicinanze
                  </h3>
                  <p className="text-xs text-[#5C564E]">
                    Consigli gastronomici nel quartiere {item.neighborhood}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {nearbySpots.map((spot) => {
                  const spotActive = activeItem?.id === spot.id;
                  const spotPlaying = spotActive && isPlaying;
                  const spotMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    spot.mapsQuery
                  )}`;

                  return (
                    <div
                      key={spot.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-white p-4 border border-[#E4DDD0]"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 text-xs font-medium text-[#5C564E]">
                          <span className="text-[#B54B2B]">{spot.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{spot.priceRange}</span>
                          <span aria-hidden="true">·</span>
                          <span>{spot.subZone}</span>
                        </div>
                        <h4 className="mt-1 font-display text-base font-semibold text-[#1B1917]">
                          {spot.name}
                        </h4>
                        <p className="mt-0.5 text-xs text-[#46413A]">
                          Da provare: <span className="font-medium">{spot.signatureDish}</span>
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={spotMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#E4DDD0] px-3 py-2 text-xs font-semibold text-[#1B1917] hover:bg-[#F5F1E8] transition-colors whitespace-nowrap"
                        >
                          <MapPin className="h-3.5 w-3.5 text-[#B54B2B]" aria-hidden="true" />
                          <span>Mappa</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => onPlayItem(spot)}
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[#B54B2B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#963C21] transition-colors whitespace-nowrap"
                        >
                          {spotPlaying ? (
                            <>
                              <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                              <span>Pausa</span>
                            </>
                          ) : (
                            <>
                              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                              <span>Ascolta</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
