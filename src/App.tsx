import { useEffect, useMemo, useState } from 'react';
import {
  Compass,
  Headphones,
  Landmark,
  MapPin,
  Route,
  Search,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { DetailModal } from './components/DetailModal';
import { GastronomyCard } from './components/GastronomyCard';
import { ItinerariesView } from './components/ItinerariesView';
import { MonumentCard } from './components/MonumentCard';
import { NaplesMapView } from './components/NaplesMapView';
import { StickyAudioPlayer } from './components/StickyAudioPlayer';
import { GASTRONOMY_CATEGORIES, GASTRONOMY_SPOTS } from './data/gastronomy';
import { MONUMENTS, NEIGHBORHOOD_ZONES } from './data/monuments';
import { useSpeechGuide } from './hooks/useSpeechGuide';
import {
  GastronomyCategory,
  GuideItem,
  NeighborhoodZone,
} from './types/guide';

type ActiveSection = 'monuments' | 'gastronomy' | 'itineraries' | 'map';

export default function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('monuments');
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<
    NeighborhoodZone | 'all'
  >('all');
  const [selectedFoodCategory, setSelectedFoodCategory] = useState<
    GastronomyCategory | 'all'
  >('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [modalItem, setModalItem] = useState<GuideItem | null>(null);
  const [focusedMapItem, setFocusedMapItem] = useState<GuideItem | null>(null);
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  const speech = useSpeechGuide();

  useEffect(() => {
    const handleQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  const filteredMonuments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MONUMENTS.filter((m) => {
      if (
        selectedNeighborhood !== 'all' &&
        m.neighborhood !== selectedNeighborhood
      ) {
        return false;
      }
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.neighborhood.toLowerCase().includes(q) ||
        m.subZone.toLowerCase().includes(q) ||
        m.visualDescription.toLowerCase().includes(q) ||
        m.culturalInfo.artistsAndFigures.toLowerCase().includes(q) ||
        m.culturalInfo.curiosity.toLowerCase().includes(q)
      );
    });
  }, [selectedNeighborhood, searchQuery]);

  const filteredGastronomy = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GASTRONOMY_SPOTS.filter((g) => {
      if (
        selectedNeighborhood !== 'all' &&
        g.neighborhood !== selectedNeighborhood
      ) {
        return false;
      }
      if (
        selectedFoodCategory !== 'all' &&
        g.category !== selectedFoodCategory
      ) {
        return false;
      }
      if (!q) return true;
      return (
        g.name.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        g.neighborhood.toLowerCase().includes(q) ||
        g.subZone.toLowerCase().includes(q) ||
        g.signatureDish.toLowerCase().includes(q) ||
        g.practicalTip.toLowerCase().includes(q)
      );
    });
  }, [selectedNeighborhood, selectedFoodCategory, searchQuery]);

  const handleResetFilters = () => {
    setSelectedNeighborhood('all');
    setSelectedFoodCategory('all');
    setSearchQuery('');
  };

  const handleStartAudioTour = () => {
    if (speech.activeItem) {
      speech.togglePlayPause();
      return;
    }
    const first =
      activeSection === 'monuments'
        ? filteredMonuments[0] ?? MONUMENTS[0]
        : filteredGastronomy[0] ?? GASTRONOMY_SPOTS[0];
    if (first) {
      speech.playItem(first);
    }
  };

  const handleViewOnMap = (item: GuideItem) => {
    setSelectedNeighborhood('all');
    setSearchQuery('');
    setFocusedMapItem(item);
    setActiveSection('map');
    window.setTimeout(() => {
      document
        .getElementById('map-section')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  return (
    <div
      className={`min-h-screen bg-[#F9F6F0] text-[#1B1917] ${
        speech.activeItem ? 'pb-28' : 'pb-12'
      }`}
    >
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Top Bar: 3-zone editorial navigation */}
      <header className="border-b border-[#E4DDD0] bg-[#F9F6F0]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 sm:gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveSection('monuments');
              handleResetFilters();
            }}
            className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#134B70] whitespace-nowrap shrink-0"
          >
            Partenope Sonora
          </a>

          <nav
            aria-label="Sezioni principali"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            <button
              type="button"
              onClick={() => setActiveSection('monuments')}
              className={`min-h-[44px] border-b-2 px-1 transition-colors whitespace-nowrap shrink-0 ${
                activeSection === 'monuments'
                  ? 'border-[#134B70] text-[#134B70] font-semibold'
                  : 'border-transparent text-[#5C564E] hover:text-[#1B1917]'
              }`}
            >
              Monumenti & Tappe
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('gastronomy')}
              className={`min-h-[44px] border-b-2 px-1 transition-colors whitespace-nowrap shrink-0 ${
                activeSection === 'gastronomy'
                  ? 'border-[#B54B2B] text-[#B54B2B] font-semibold'
                  : 'border-transparent text-[#5C564E] hover:text-[#1B1917]'
              }`}
            >
              Dove Mangiare
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('itineraries')}
              className={`inline-flex items-center gap-1.5 min-h-[44px] border-b-2 px-1 transition-colors whitespace-nowrap shrink-0 ${
                activeSection === 'itineraries'
                  ? 'border-[#134B70] text-[#134B70] font-semibold'
                  : 'border-transparent text-[#5C564E] hover:text-[#1B1917]'
              }`}
            >
              <Route className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Itinerari</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('map')}
              className={`inline-flex items-center gap-1.5 min-h-[44px] border-b-2 px-1 transition-colors whitespace-nowrap shrink-0 ${
                activeSection === 'map'
                  ? 'border-[#134B70] text-[#134B70] font-semibold'
                  : 'border-transparent text-[#5C564E] hover:text-[#1B1917]'
              }`}
            >
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Mappa di Napoli</span>
            </button>
          </nav>

          <button
            type="button"
            onClick={handleStartAudioTour}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#134B70] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0E3A57] transition-colors whitespace-nowrap shrink-0"
          >
            <Headphones className="h-4 w-4" aria-hidden="true" />
            <span>
              {speech.activeItem
                ? speech.isPlaying && !speech.isPaused
                  ? 'Pausa Audio'
                  : 'Riprendi Audio'
                : 'Inizia Ascolto'}
            </span>
          </button>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {/* Editorial Hero Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch border-b border-[#E4DDD0] pb-8">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B54B2B]">
              Audioguida Multimediale di Napoli · Italiano
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.15] text-[#1B1917] text-balance">
              Napoli da ascoltare, tra vicoli greco-romani, mare e sapori veraci.
            </h1>
            <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[#46413A]">
              Esplora {MONUMENTS.length} tappe monumentali e culturali estratte dalla guida
              ufficiale di Napoli insieme a {GASTRONOMY_SPOTS.length} indirizzi storici per
              mangiare bene in ogni quartiere. Tocca qualsiasi fotografia per avviare subito la
              voce narrante.
            </p>

            {/* Primary Mobile + Desktop Tab Switcher */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Scegli percorso"
                className="flex flex-wrap sm:inline-flex w-full sm:w-auto gap-1 rounded-xl bg-[#EFEAE0] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeSection === 'monuments'}
                  onClick={() => setActiveSection('monuments')}
                  className={`flex-1 sm:flex-initial inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    activeSection === 'monuments'
                      ? 'bg-white text-[#134B70] shadow-sm'
                      : 'text-[#5C564E] hover:text-[#1B1917]'
                  }`}
                >
                  <Landmark className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Monumenti ({MONUMENTS.length})</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeSection === 'gastronomy'}
                  onClick={() => setActiveSection('gastronomy')}
                  className={`flex-1 sm:flex-initial inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    activeSection === 'gastronomy'
                      ? 'bg-white text-[#B54B2B] shadow-sm'
                      : 'text-[#5C564E] hover:text-[#1B1917]'
                  }`}
                >
                  <UtensilsCrossed className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Dove Mangiare ({GASTRONOMY_SPOTS.length})</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeSection === 'itineraries'}
                  onClick={() => setActiveSection('itineraries')}
                  className={`flex-1 sm:flex-initial inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    activeSection === 'itineraries'
                      ? 'bg-white text-[#134B70] shadow-sm'
                      : 'text-[#5C564E] hover:text-[#1B1917]'
                  }`}
                >
                  <Route className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Itinerari</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeSection === 'map'}
                  onClick={() => setActiveSection('map')}
                  className={`flex-1 sm:flex-initial inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    activeSection === 'map'
                      ? 'bg-white text-[#134B70] shadow-sm'
                      : 'text-[#5C564E] hover:text-[#1B1917]'
                  }`}
                >
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Mappa</span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-56 sm:h-72 lg:h-full min-h-[220px] overflow-hidden rounded-2xl border border-[#E4DDD0] bg-[#EBE5D9]">
              <img
                src="./images/napoli/img_48.jpg"
                alt="Panorama sul Golfo di Napoli e sul Vesuvio"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"
              />
              <div className="absolute bottom-3.5 left-4 right-4 text-white">
                <p className="font-display text-sm sm:text-base italic leading-snug">
                  «Non c’è nessuno che non abbia sognato di vedere Napoli.»
                </p>
                <p className="mt-0.5 text-[11px] text-white/85">
                  Paul Edme de Musset, 1885 · Golfo di Napoli e Vesuvio
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Search & Neighborhood / Category Filters (hidden in Itinerari where day selector takes focus) */}
        {activeSection !== 'itineraries' && (
        <section aria-label="Ricerca e filtri" className="py-6 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center gap-3">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C564E]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  activeSection === 'monuments'
                    ? 'Cerca un monumento, un artista, una leggenda o una strada...'
                    : 'Cerca una pizzeria, una trattoria, un dolce o un piatto tipico...'
                }
                aria-label="Cerca nella guida di Napoli"
                className="h-12 w-full rounded-xl border border-[#DED6C6] bg-white pl-10 pr-10 text-sm text-[#1B1917] placeholder:text-[#787166] focus:border-[#134B70] focus:outline-none focus:ring-2 focus:ring-[#134B70]/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Cancella ricerca"
                  className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#5C564E] hover:bg-[#EFEAE0]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex items-center justify-between md:justify-end gap-3 text-xs text-[#5C564E] tabular-nums">
              <span>
                {activeSection === 'monuments'
                  ? `${filteredMonuments.length} ${
                      filteredMonuments.length === 1 ? 'tappa' : 'tappe'
                    }`
                  : activeSection === 'gastronomy'
                    ? `${filteredGastronomy.length} ${
                        filteredGastronomy.length === 1 ? 'locale' : 'locali'
                      }`
                    : `${filteredMonuments.length + filteredGastronomy.length} punti`}
              </span>
              {(selectedNeighborhood !== 'all' ||
                selectedFoodCategory !== 'all' ||
                searchQuery) && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="min-h-[36px] px-2.5 text-xs font-semibold text-[#134B70] hover:underline whitespace-nowrap"
                >
                  Ripristina filtri
                </button>
              )}
            </div>
          </div>

          {/* Neighborhood Filter Rail */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              <span className="flex items-center gap-1 text-xs font-semibold text-[#5C564E] shrink-0 pr-1">
                <Compass className="h-3.5 w-3.5 text-[#134B70]" aria-hidden="true" />
                <span>Zona:</span>
              </span>
              <button
                type="button"
                onClick={() => setSelectedNeighborhood('all')}
                className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  selectedNeighborhood === 'all'
                    ? 'bg-[#134B70] text-white'
                    : 'bg-white border border-[#E4DDD0] text-[#46413A] hover:border-[#C8BFA8]'
                }`}
              >
                Tutte le zone
              </button>
              {NEIGHBORHOOD_ZONES.map((zone) => (
                <button
                  key={zone}
                  type="button"
                  onClick={() => setSelectedNeighborhood(zone)}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    selectedNeighborhood === zone
                      ? 'bg-[#134B70] text-white'
                      : 'bg-white border border-[#E4DDD0] text-[#46413A] hover:border-[#C8BFA8]'
                  }`}
                >
                  {zone}
                </button>
              ))}
            </div>

            {/* Gastronomy Category Filter Rail (only shown in Dove Mangiare) */}
            {activeSection === 'gastronomy' && (
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                <span className="flex items-center gap-1 text-xs font-semibold text-[#5C564E] shrink-0 pr-1">
                  <UtensilsCrossed className="h-3.5 w-3.5 text-[#B54B2B]" aria-hidden="true" />
                  <span>Categoria:</span>
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedFoodCategory('all')}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    selectedFoodCategory === 'all'
                      ? 'bg-[#B54B2B] text-white'
                      : 'bg-white border border-[#E4DDD0] text-[#46413A] hover:border-[#C8BFA8]'
                  }`}
                >
                  Tutte le categorie
                </button>
                {GASTRONOMY_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedFoodCategory(category)}
                    className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      selectedFoodCategory === category
                        ? 'bg-[#B54B2B] text-white'
                        : 'bg-white border border-[#E4DDD0] text-[#46413A] hover:border-[#C8BFA8]'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>
        )}

        {/* Cards Grid OR Itineraries OR Interactive Naples Map */}
        {activeSection === 'itineraries' ? (
          <section
            aria-label="Itinerari consigliati di 2 e 3 giorni a Napoli"
            className="pt-6"
          >
            <ItinerariesView
              activeItem={speech.activeItem}
              isPlaying={speech.isPlaying}
              isPaused={speech.isPaused}
              activeQueueId={speech.activeQueueId}
              queuePosition={speech.queuePosition}
              queueLength={speech.queueLength}
              onPlayItem={speech.playItem}
              onPlayQueue={speech.playQueue}
              onOpenDetails={(item) => setModalItem(item)}
              onViewOnMap={handleViewOnMap}
            />
          </section>
        ) : activeSection === 'map' ? (
          <section id="map-section" aria-label="Mappa interattiva di Napoli">
            <NaplesMapView
              monuments={filteredMonuments}
              gastronomy={filteredGastronomy}
              activeItem={speech.activeItem}
              isPlaying={speech.isPlaying}
              isPaused={speech.isPaused}
              focusedItem={focusedMapItem}
              onPlayItem={speech.playItem}
              onOpenDetails={(item) => setModalItem(item)}
              onClearFocus={() => setFocusedMapItem(null)}
            />
          </section>
        ) : activeSection === 'monuments' ? (
          filteredMonuments.length > 0 ? (
            <section
              aria-label="Elenco monumenti e tappe culturali"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredMonuments.map((monument) => {
                const isActive = speech.activeItem?.id === monument.id;
                const isPlaying =
                  isActive && speech.isPlaying && !speech.isPaused;
                return (
                  <MonumentCard
                    key={monument.id}
                    monument={monument}
                    isActive={isActive}
                    isPlaying={isPlaying}
                    onPlay={speech.playItem}
                    onOpenDetails={(item) => setModalItem(item)}
                    onViewOnMap={handleViewOnMap}
                  />
                );
              })}
            </section>
          ) : (
            <EmptyResults onReset={handleResetFilters} />
          )
        ) : filteredGastronomy.length > 0 ? (
          <section
            aria-label="Elenco indirizzi gastronomici di Napoli"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredGastronomy.map((spot) => {
              const isActive = speech.activeItem?.id === spot.id;
              const isPlaying =
                isActive && speech.isPlaying && !speech.isPaused;
              return (
                <GastronomyCard
                  key={spot.id}
                  spot={spot}
                  isActive={isActive}
                  isPlaying={isPlaying}
                  onPlay={speech.playItem}
                  onOpenDetails={(item) => setModalItem(item)}
                  onViewOnMap={handleViewOnMap}
                />
              );
            })}
          </section>
        ) : (
          <EmptyResults onReset={handleResetFilters} />
        )}

        {/* Quiet Editorial Footer */}
        <footer className="mt-14 border-t border-[#E4DDD0] pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#5C564E]">
          <p>
            <strong className="font-display font-semibold text-[#1B1917]">
              Partenope Sonora
            </strong>{' '}
            · Guida multimediale di Napoli e itinerari gastronomici.
          </p>
          <a
            href="./assets/aistudio/napoli_36e92c15.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#134B70] hover:underline"
          >
            Consulta la guida PDF originale di Napoli
          </a>
        </footer>
      </main>

      {/* Detail & Transcript Modal */}
      <DetailModal
        item={modalItem}
        activeItem={speech.activeItem}
        isPlaying={speech.isPlaying && !speech.isPaused}
        activeSentenceIndex={speech.activeSentenceIndex}
        onClose={() => setModalItem(null)}
        onPlayItem={speech.playItem}
        onViewOnMap={handleViewOnMap}
      />

      {/* Persistent Sticky Bottom Audio Player */}
      <StickyAudioPlayer
        activeItem={speech.activeItem}
        isPlaying={speech.isPlaying}
        isPaused={speech.isPaused}
        speed={speech.speed}
        activeSentenceIndex={speech.activeSentenceIndex}
        totalSentences={speech.sentences.length}
        speechSupported={speech.speechSupported}
        onTogglePlayPause={speech.togglePlayPause}
        onStop={speech.stop}
        onChangeSpeed={speech.changeSpeed}
        onOpenTranscript={(item) => setModalItem(item)}
      />
    </div>
  );
}

function EmptyResults({ onReset }: { onReset: () => void }) {
  return (
    <div className="rounded-2xl border border-[#E4DDD0] bg-white p-10 text-center">
      <p className="font-display text-lg font-semibold text-[#1B1917]">
        Nessun risultato trovato per questi filtri
      </p>
      <p className="mt-1 text-sm text-[#5C564E]">
        Prova a cercare un’altra parola chiave oppure ripristina i filtri di quartiere.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#134B70] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0E3A57] transition-colors"
      >
        Mostra tutte le tappe
      </button>
    </div>
  );
}
