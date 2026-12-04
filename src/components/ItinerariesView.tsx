import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Check,
  Clock,
  Coffee,
  ExternalLink,
  Footprints,
  Headphones,
  Landmark,
  MapPin,
  Moon,
  Pause,
  Play,
  Route,
  Sun,
  Sunset,
  UtensilsCrossed,
} from 'lucide-react';
import {
  buildWalkingDirectionsUrl,
  ITINERARIES,
  ItineraryModeId,
  resolveDayStops,
  ResolvedItineraryStop,
  TimeSlot,
} from '../data/itineraries';
import { GuideItem } from '../types/guide';

interface ItinerariesViewProps {
  activeItem: GuideItem | null;
  isPlaying: boolean;
  isPaused: boolean;
  activeQueueId: string | null;
  queuePosition: number;
  queueLength: number;
  onPlayItem: (item: GuideItem) => void;
  onPlayQueue: (items: GuideItem[], queueId: string) => void;
  onOpenDetails: (item: GuideItem) => void;
  onViewOnMap: (item: GuideItem) => void;
}

const VISITED_STORAGE_KEY = 'partenope_sonora_visited_v1';

function readVisitedMap(): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(VISITED_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, boolean>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeVisitedMap(visited: Record<string, boolean>) {
  try {
    window.localStorage.setItem(VISITED_STORAGE_KEY, JSON.stringify(visited));
  } catch {
    // Ignore storage quota or private mode errors
  }
}

function getTimeSlotMeta(slot: TimeSlot) {
  switch (slot) {
    case 'Mattina':
      return {
        icon: Sun,
        accent: 'text-[#134B70]',
        ruleLabel: 'Mattina · Musei e Monumenti',
      };
    case 'Pausa Pranzo':
      return {
        icon: UtensilsCrossed,
        accent: 'text-[#B54B2B]',
        ruleLabel: 'Pausa Pranzo lungo il percorso',
      };
    case 'Pomeriggio':
      return {
        icon: Coffee,
        accent: 'text-[#134B70]',
        ruleLabel: 'Pomeriggio · Passeggiata e Cultura',
      };
    case 'Sera / Aperitivo e Cena':
      return {
        icon: Moon,
        accent: 'text-[#B54B2B]',
        ruleLabel: 'Sera · Merenda, Aperitivo e Cena',
      };
  }
}

export function ItinerariesView({
  activeItem,
  isPlaying,
  isPaused,
  activeQueueId,
  queuePosition,
  queueLength,
  onPlayItem,
  onPlayQueue,
  onOpenDetails,
  onViewOnMap,
}: ItinerariesViewProps) {
  const [modeId, setModeId] = useState<ItineraryModeId>('weekend');
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const [visitedById, setVisitedById] = useState<Record<string, boolean>>(() =>
    readVisitedMap()
  );

  const mode = ITINERARIES[modeId];
  const safeDayIndex = Math.min(selectedDayIndex, mode.days.length - 1);
  const currentDay = mode.days[safeDayIndex];

  useEffect(() => {
    setSelectedDayIndex(0);
  }, [modeId]);

  const resolvedStops = useMemo(
    () => resolveDayStops(currentDay),
    [currentDay]
  );

  const dayItems = useMemo(
    () => resolvedStops.map((s) => s.item),
    [resolvedStops]
  );

  const walkingDirectionsUrl = useMemo(
    () => buildWalkingDirectionsUrl(resolvedStops),
    [resolvedStops]
  );

  // Build day completion stats for tabs
  const dayStats = useMemo(() => {
    return mode.days.map((day) => {
      const stops = resolveDayStops(day);
      const completed = stops.filter((s) => visitedById[s.item.id]).length;
      return {
        dayId: day.id,
        total: stops.length,
        completed,
      };
    });
  }, [mode, visitedById]);

  const currentStats = dayStats[safeDayIndex] ?? {
    total: resolvedStops.length,
    completed: 0,
  };
  const progressPct =
    currentStats.total > 0
      ? Math.round((currentStats.completed / currentStats.total) * 100)
      : 0;

  const isQueueActiveForDay = activeQueueId === currentDay.id;
  const isQueuePlayingForDay = isQueueActiveForDay && isPlaying && !isPaused;

  const toggleVisited = (itemId: string) => {
    setVisitedById((prev) => {
      const next = { ...prev, [itemId]: !prev[itemId] };
      if (!next[itemId]) {
        delete next[itemId];
      }
      writeVisitedMap(next);
      return next;
    });
  };

  const resetDayChecklist = () => {
    setVisitedById((prev) => {
      const next = { ...prev };
      for (const stop of resolvedStops) {
        delete next[stop.item.id];
      }
      writeVisitedMap(next);
      return next;
    });
  };

  // Group contiguous stops by timeSlot while preserving overall stop index
  const groupedSlots = useMemo(() => {
    const groups: Array<{
      slot: TimeSlot;
      entries: Array<{ stop: ResolvedItineraryStop; stepNumber: number }>;
    }> = [];

    resolvedStops.forEach((stop, idx) => {
      const last = groups[groups.length - 1];
      if (!last || last.slot !== stop.timeSlot) {
        groups.push({
          slot: stop.timeSlot,
          entries: [{ stop, stepNumber: idx + 1 }],
        });
      } else {
        last.entries.push({ stop, stepNumber: idx + 1 });
      }
    });

    return groups;
  }, [resolvedStops]);

  return (
    <div className="space-y-6">
      {/* Mode Selector Header */}
      <div className="rounded-2xl border border-[#E4DDD0] bg-white p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B54B2B]">
              Percorsi Geografici Ottimizzati
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1B1917]">
              Itinerari Consigliati (2 e 3 Giorni)
            </h2>
            <p className="text-sm text-[#46413A] max-w-2xl">
              {mode.tagline}
            </p>
          </div>

          {/* 2 vs 3 Day Mode Selector */}
          <div
            role="tablist"
            aria-label="Modalità itinerario"
            className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={modeId === 'weekend'}
              onClick={() => setModeId('weekend')}
              className={`flex flex-col items-start rounded-xl border px-4 py-3 text-left transition-all ${
                modeId === 'weekend'
                  ? 'border-[#134B70] bg-[#134B70] text-white shadow-sm'
                  : 'border-[#E4DDD0] bg-[#F9F6F0] text-[#1B1917] hover:border-[#C8BFA8]'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                <Sunset className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Weekend Lampo (2 Giorni)</span>
              </span>
              <span
                className={`mt-0.5 text-xs ${
                  modeId === 'weekend' ? 'text-white/85' : 'text-[#5C564E]'
                }`}
              >
                Le tappe imperdibili del centro e mare
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={modeId === 'complete'}
              onClick={() => setModeId('complete')}
              className={`flex flex-col items-start rounded-xl border px-4 py-3 text-left transition-all ${
                modeId === 'complete'
                  ? 'border-[#134B70] bg-[#134B70] text-white shadow-sm'
                  : 'border-[#E4DDD0] bg-[#F9F6F0] text-[#1B1917] hover:border-[#C8BFA8]'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                <Route className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Esplorazione Completa (3 Giorni)</span>
              </span>
              <span
                className={`mt-0.5 text-xs ${
                  modeId === 'complete' ? 'text-white/85' : 'text-[#5C564E]'
                }`}
              >
                Tutti i monumenti e indirizzi gastronomici
              </span>
            </button>
          </div>
        </div>

        {/* Day Selector Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-t border-[#EFEAE0] pt-4">
          {mode.days.map((day, idx) => {
            const stats = dayStats[idx];
            const active = idx === safeDayIndex;
            return (
              <button
                key={day.id}
                type="button"
                onClick={() => setSelectedDayIndex(idx)}
                className={`inline-flex min-h-[44px] items-center gap-2.5 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-[#1B1917] text-white'
                    : 'border border-[#E4DDD0] bg-[#F9F6F0] text-[#46413A] hover:border-[#C8BFA8]'
                }`}
              >
                <span>Giorno {day.dayNumber}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[11px] tabular-nums ${
                    active
                      ? 'bg-white/20 text-white'
                      : 'bg-white text-[#5C564E] border border-[#E4DDD0]'
                  }`}
                >
                  {stats.completed}/{stats.total}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Day Control Banner */}
      <section
        aria-label={`Riepilogo Giorno ${currentDay.dayNumber}`}
        className="rounded-2xl border border-[#E4DDD0] bg-white p-5 sm:p-6 space-y-5"
      >
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-x-2 text-xs font-semibold text-[#134B70]">
              <span>GIORNO {currentDay.dayNumber}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#5C564E] font-medium">
                {currentDay.areaSummary}
              </span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1B1917]">
              {currentDay.title}
            </h3>
            <p className="text-sm text-[#46413A]">{currentDay.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onPlayQueue(dayItems, currentDay.id)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#134B70] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#0E3A57] transition-colors whitespace-nowrap"
            >
              {isQueuePlayingForDay ? (
                <>
                  <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
                  <span>
                    Pausa Tour ({queuePosition}/{queueLength})
                  </span>
                </>
              ) : (
                <>
                  <Headphones className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {isQueueActiveForDay
                      ? `Riprendi Tour (${queuePosition}/${queueLength})`
                      : 'Avvia Tour Giornaliero'}
                  </span>
                </>
              )}
            </button>

            <a
              href={walkingDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E4DDD0] bg-[#F9F6F0] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#1B1917] hover:bg-[#EFEAE0] transition-colors whitespace-nowrap"
            >
              <MapPin className="h-4 w-4 text-[#B54B2B]" aria-hidden="true" />
              <span>Apri percorso su Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#5C564E]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Checklist Progress Bar */}
        <div className="rounded-xl bg-[#F9F6F0] border border-[#E4DDD0] p-3.5 sm:p-4 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#1B1917] tabular-nums">
              {currentStats.completed} di {currentStats.total} tappe completate
            </span>
            <div className="flex items-center gap-3">
              <span className="font-semibold text-[#134B70] tabular-nums">
                {progressPct}%
              </span>
              {currentStats.completed > 0 && (
                <button
                  type="button"
                  onClick={resetDayChecklist}
                  className="text-xs font-medium text-[#5C564E] hover:text-[#B54B2B] hover:underline"
                >
                  Azzera giorno
                </button>
              )}
            </div>
          </div>
          <div
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Avanzamento giorno ${currentDay.dayNumber}`}
            className="h-2 w-full overflow-hidden rounded-full bg-[#E4DDD0]"
          >
            <div
              className="h-full rounded-full bg-[#134B70] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </section>

      {/* Vertical Timeline Grouped by Time Slot */}
      <div className="space-y-8">
        {groupedSlots.map((group) => {
          const meta = getTimeSlotMeta(group.slot);
          const SlotIcon = meta.icon;

          return (
            <section
              key={group.slot}
              aria-label={meta.ruleLabel}
              className="space-y-4"
            >
              {/* Time-slot section heading */}
              <div className="flex items-center gap-3">
                <div
                  className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${meta.accent}`}
                >
                  <SlotIcon className="h-4 w-4" aria-hidden="true" />
                  <span>{meta.ruleLabel}</span>
                </div>
                <div className="h-px flex-1 bg-[#DED6C6]" aria-hidden="true" />
              </div>

              {/* Vertical Timeline Rail */}
              <div className="relative pl-5 sm:pl-8 space-y-4 border-l-2 border-[#DED6C6] ml-2.5 sm:ml-3">
                {group.entries.map(({ stop, stepNumber }) => {
                  const { item } = stop;
                  const isMonument = item.kind === 'monument';
                  const isVisited = Boolean(visitedById[item.id]);
                  const isThisActive = activeItem?.id === item.id;
                  const isThisPlaying = isThisActive && isPlaying && !isPaused;

                  return (
                    <article
                      key={`${currentDay.id}-${item.id}`}
                      className={`relative rounded-2xl border bg-white p-4 sm:p-5 transition-all ${
                        isThisActive
                          ? isMonument
                            ? 'border-[#134B70] ring-2 ring-[#134B70]/30 shadow-md'
                            : 'border-[#B54B2B] ring-2 ring-[#B54B2B]/30 shadow-md'
                          : isVisited
                            ? 'border-[#C9D8CD] bg-[#FAFDFB]'
                            : 'border-[#E4DDD0] hover:border-[#C8BFA8]'
                      }`}
                    >
                      {/* Timeline Node Marker */}
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[29px] sm:-left-[43px] top-5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#F9F6F0] text-[11px] font-bold text-white shadow-sm ${
                          isVisited
                            ? 'bg-emerald-700'
                            : isMonument
                              ? 'bg-[#134B70]'
                              : 'bg-[#B54B2B]'
                        }`}
                      >
                        {isVisited ? (
                          <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                        ) : (
                          stepNumber
                        )}
                      </span>

                      {/* Walking transition & Visit duration strip */}
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#EFEAE0] text-xs text-[#5C564E]">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span className="inline-flex items-center gap-1.5 font-medium text-[#1B1917]">
                            <Footprints
                              className="h-3.5 w-3.5 text-[#B8862D]"
                              aria-hidden="true"
                            />
                            <span>{stop.walkFromPrevious}</span>
                          </span>
                          <span aria-hidden="true" className="text-[#C8BFA8]">
                            ·
                          </span>
                          <span className="inline-flex items-center gap-1 font-medium">
                            <Clock
                              className="h-3.5 w-3.5 text-[#134B70]"
                              aria-hidden="true"
                            />
                            <span>Visita: {stop.visitDuration}</span>
                          </span>
                        </div>

                        {/* Checklist Toggle */}
                        <button
                          type="button"
                          onClick={() => toggleVisited(item.id)}
                          aria-pressed={isVisited}
                          className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                            isVisited
                              ? 'bg-emerald-700 text-white'
                              : 'border border-[#DED6C6] bg-[#F9F6F0] text-[#46413A] hover:border-[#134B70] hover:text-[#134B70]'
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{isVisited ? 'Visitato' : 'Segna visitato'}</span>
                        </button>
                      </div>

                      {/* Card Body */}
                      <div className="flex flex-col sm:flex-row gap-4">
                        {/* Clickable Thumbnail to Play */}
                        <button
                          type="button"
                          onClick={() => onPlayItem(item)}
                          aria-label={`Ascolta ${item.name}`}
                          className="group relative h-40 sm:h-28 sm:w-36 shrink-0 overflow-hidden rounded-xl bg-[#EBE5D9] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#134B70]"
                        >
                          <img
                            src={item.imageUrl}
                            alt={item.name}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
                          />
                          <div className="absolute bottom-2 left-2 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#1B1917] shadow-sm">
                            {isThisPlaying ? (
                              <>
                                <span
                                  className="flex items-end gap-[2px] h-3"
                                  aria-hidden="true"
                                >
                                  <span className="audio-bar h-2.5 w-[2px] rounded-full bg-[#134B70]" />
                                  <span className="audio-bar h-2.5 w-[2px] rounded-full bg-[#134B70]" />
                                  <span className="audio-bar h-2.5 w-[2px] rounded-full bg-[#134B70]" />
                                </span>
                                <span>In corso</span>
                              </>
                            ) : (
                              <>
                                <Play
                                  className="h-3 w-3 fill-current"
                                  aria-hidden="true"
                                />
                                <span>Play</span>
                              </>
                            )}
                          </div>
                        </button>

                        {/* Details & Actions */}
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-[#5C564E]">
                              <span
                                className={`inline-flex items-center gap-1 font-semibold ${
                                  isMonument
                                    ? 'text-[#134B70]'
                                    : 'text-[#B54B2B]'
                                }`}
                              >
                                {isMonument ? (
                                  <Landmark
                                    className="h-3 w-3"
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <UtensilsCrossed
                                    className="h-3 w-3"
                                    aria-hidden="true"
                                  />
                                )}
                                <span>
                                  {isMonument
                                    ? 'Tappa Culturale'
                                    : item.category}
                                </span>
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{item.subZone}</span>
                              <span aria-hidden="true">·</span>
                              <span>
                                {isMonument
                                  ? item.estimatedMinutes
                                  : item.estimatedSeconds}{' '}
                                audio
                              </span>
                            </div>

                            <h4 className="mt-1 font-display text-lg font-semibold leading-snug text-[#1B1917]">
                              <button
                                type="button"
                                onClick={() => onOpenDetails(item)}
                                className="text-left hover:text-[#134B70] transition-colors"
                              >
                                {item.name}
                              </button>
                            </h4>

                            <p className="mt-1 text-sm text-[#46413A] line-clamp-2">
                              {isMonument
                                ? item.visualDescription
                                : `${item.signatureDish} — ${item.practicalTip}`}
                            </p>

                            {stop.routeNote && (
                              <p className="mt-1.5 text-xs font-medium text-[#B8862D]">
                                Nota itinerario: {stop.routeNote}
                              </p>
                            )}
                          </div>

                          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-1">
                            <span className="text-xs text-[#5C564E] truncate max-w-[240px]">
                              {item.address}
                            </span>

                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => onViewOnMap(item)}
                                aria-label={`Vedi ${item.name} sulla mappa`}
                                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E4DDD0] px-2.5 py-1.5 text-xs font-semibold text-[#5C564E] hover:bg-[#F5F1E8] hover:text-[#1B1917] transition-colors"
                              >
                                <MapPin
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                <span className="hidden sm:inline">Mappa</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => onOpenDetails(item)}
                                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E4DDD0] px-3 py-1.5 text-xs font-semibold text-[#134B70] hover:bg-[#134B70]/8 transition-colors whitespace-nowrap"
                              >
                                <BookOpen
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                <span>Scheda</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => onPlayItem(item)}
                                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-white transition-colors whitespace-nowrap ${
                                  isMonument
                                    ? 'bg-[#134B70] hover:bg-[#0E3A57]'
                                    : 'bg-[#B54B2B] hover:bg-[#963C21]'
                                }`}
                              >
                                {isThisPlaying ? (
                                  <>
                                    <Pause
                                      className="h-3.5 w-3.5 fill-current"
                                      aria-hidden="true"
                                    />
                                    <span>Pausa</span>
                                  </>
                                ) : (
                                  <>
                                    <Play
                                      className="h-3.5 w-3.5 fill-current"
                                      aria-hidden="true"
                                    />
                                    <span>Ascolta la tappa</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
