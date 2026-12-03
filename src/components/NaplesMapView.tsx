import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AdvancedMarker,
  AdvancedMarkerAnchorPoint,
  APILoadingStatus,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
} from '@vis.gl/react-google-maps';
import {
  BookOpen,
  Landmark,
  Loader2,
  LocateFixed,
  MapPin,
  Navigation,
  Pause,
  Play,
  UtensilsCrossed,
} from 'lucide-react';
import {
  ResolvedCoordinate,
  useNaplesPlaceCoordinates,
} from '../hooks/useNaplesPlaceCoordinates';
import { GuideItem } from '../types/guide';

export type MapLayerFilter = 'all' | 'monuments' | 'gastronomy';

interface NaplesMapViewProps {
  monuments: GuideItem[];
  gastronomy: GuideItem[];
  activeItem: GuideItem | null;
  isPlaying: boolean;
  isPaused: boolean;
  focusedItem: GuideItem | null;
  initialLayer?: MapLayerFilter;
  onPlayItem: (item: GuideItem) => void;
  onOpenDetails: (item: GuideItem) => void;
  onClearFocus: () => void;
}

const NAPLES_DEFAULT_CENTER = { lat: 40.8467, lng: 14.2535 };

function formatDistanceMeters(meters: number): string {
  if (meters < 1000) {
    return `${Math.round(meters / 10) * 10} m`;
  }
  return `${(meters / 1000).toFixed(1)} km`;
}

function haversineDistanceMeters(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number }
): number {
  const R = 6371000;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;
  const sinDLat = Math.sin(dLat / 2);
  const sinDLng = Math.sin(dLng / 2);
  const h =
    sinDLat * sinDLat + Math.cos(lat1) * Math.cos(lat2) * sinDLng * sinDLng;
  return 2 * R * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

interface NaplesMarkerProps {
  item: GuideItem;
  position: { lat: number; lng: number };
  isSelected: boolean;
  isThisPlaying: boolean;
  zIndex: number;
  registerMarker: (
    id: string,
    marker: google.maps.marker.AdvancedMarkerElement | null
  ) => void;
  onSelect: (
    item: GuideItem,
    marker: google.maps.marker.AdvancedMarkerElement | null
  ) => void;
}

function NaplesMarker({
  item,
  position,
  isSelected,
  isThisPlaying,
  zIndex,
  registerMarker,
  onSelect,
}: NaplesMarkerProps) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const isMonument = item.kind === 'monument';

  useEffect(() => {
    registerMarker(item.id, marker);
    return () => registerMarker(item.id, null);
  }, [item.id, marker, registerMarker]);

  const bgClass = isMonument ? 'bg-[#134B70]' : 'bg-[#B54B2B]';
  const ringClass = isThisPlaying
    ? 'ring-4 ring-[#B8862D]/55 border-[#B8862D] scale-115'
    : isSelected
      ? 'ring-4 ring-white/80 border-white scale-115'
      : 'border-white hover:scale-110';

  return (
    <AdvancedMarker
      ref={markerRef}
      position={position}
      zIndex={zIndex}
      title={item.name}
      anchorPoint={AdvancedMarkerAnchorPoint.BOTTOM}
      onClick={() => onSelect(item, marker)}
    >
      <div className="flex flex-col items-center cursor-pointer select-none">
        <div
          className={`flex h-9 w-9 items-center justify-center rounded-full border-2 text-white shadow-md transition-transform duration-150 ${bgClass} ${ringClass}`}
        >
          {isThisPlaying ? (
            <span className="flex items-end gap-[2px] h-3.5" aria-hidden="true">
              <span className="audio-bar h-3 w-[2.5px] rounded-full bg-white" />
              <span className="audio-bar h-3 w-[2.5px] rounded-full bg-white" />
              <span className="audio-bar h-3 w-[2.5px] rounded-full bg-white" />
            </span>
          ) : isMonument ? (
            <Landmark className="h-4 w-4" aria-hidden="true" />
          ) : (
            <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
          )}
        </div>
        <div
          className={`-mt-1 h-2.5 w-2.5 rotate-45 border-r border-b border-white/80 ${bgClass}`}
        />
      </div>
    </AdvancedMarker>
  );
}

interface NaplesMapInnerProps {
  items: GuideItem[];
  activeItem: GuideItem | null;
  isPlaying: boolean;
  isPaused: boolean;
  focusedItem: GuideItem | null;
  layerFilter: MapLayerFilter;
  onChangeLayer: (layer: MapLayerFilter) => void;
  onPlayItem: (item: GuideItem) => void;
  onOpenDetails: (item: GuideItem) => void;
  onClearFocus: () => void;
}

function NaplesMapInner({
  items,
  activeItem,
  isPlaying,
  isPaused,
  focusedItem,
  layerFilter,
  onChangeLayer,
  onPlayItem,
  onOpenDetails,
  onClearFocus,
}: NaplesMapInnerProps) {
  const map = useMap();
  const apiStatus = useApiLoadingStatus();

  const { coordsById, isResolving, errorMessage, isPlacesReady } =
    useNaplesPlaceCoordinates(items, focusedItem?.id);

  const [selectedItemId, setSelectedItemId] = useState<string | null>(
    focusedItem?.id ?? null
  );
  const [selectedMarker, setSelectedMarker] =
    useState<google.maps.marker.AdvancedMarkerElement | null>(null);
  const markerInstancesRef = useRef<
    Record<string, google.maps.marker.AdvancedMarkerElement | null>
  >({});

  const [userLocation, setUserLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);

  const hasAutoFittedRef = useRef<string>('');

  const registerMarker = useCallback(
    (
      id: string,
      marker: google.maps.marker.AdvancedMarkerElement | null
    ) => {
      markerInstancesRef.current[id] = marker;
    },
    []
  );

  const selectAndPlayItem = useCallback(
    (
      item: GuideItem,
      marker?: google.maps.marker.AdvancedMarkerElement | null,
      triggerAudio = true
    ) => {
      setSelectedItemId(item.id);
      const resolvedMarker =
        marker ?? markerInstancesRef.current[item.id] ?? null;
      setSelectedMarker(resolvedMarker);

      const coord = coordsById[item.id];
      if (map && coord) {
        map.panTo({ lat: coord.lat, lng: coord.lng });
        const currentZoom = map.getZoom() ?? 13;
        if (currentZoom < 15) {
          map.setZoom(15);
        }
      }

      if (triggerAudio) {
        const alreadyActive =
          activeItem?.id === item.id && (isPlaying || isPaused);
        if (!alreadyActive) {
          onPlayItem(item);
        } else if (isPaused) {
          // Resume if it was paused on this item
          onPlayItem(item);
        }
      }
    },
    [coordsById, map, activeItem, isPlaying, isPaused, onPlayItem]
  );

  // Sync focusedItem passed from cards or modal
  useEffect(() => {
    if (!focusedItem) return;
    const coord = coordsById[focusedItem.id];
    const marker = markerInstancesRef.current[focusedItem.id];
    if (coord && map) {
      setSelectedItemId(focusedItem.id);
      if (marker) {
        setSelectedMarker(marker);
      }
      map.panTo({ lat: coord.lat, lng: coord.lng });
      map.setZoom(16);
      onClearFocus();
    }
  }, [focusedItem, coordsById, map, onClearFocus]);

  // Fit bounds smoothly once initial batch of visible markers resolves
  const visibleMarkers = useMemo(() => {
    return items
      .map((item) => {
        const coord = coordsById[item.id];
        return coord ? { item, coord } : null;
      })
      .filter(
        (entry): entry is { item: GuideItem; coord: ResolvedCoordinate } =>
          entry !== null
      )
      .sort((a, b) => b.coord.lat - a.coord.lat);
  }, [items, coordsById]);

  useEffect(() => {
    if (!map || focusedItem || visibleMarkers.length === 0) return;
    const batchKey = `${layerFilter}:${items.length}`;
    if (
      hasAutoFittedRef.current === batchKey &&
      visibleMarkers.length < items.length
    ) {
      return;
    }
    if (hasAutoFittedRef.current === batchKey) return;

    if (visibleMarkers.length >= Math.min(3, items.length)) {
      const bounds = new google.maps.LatLngBounds();
      for (const entry of visibleMarkers) {
        bounds.extend({ lat: entry.coord.lat, lng: entry.coord.lng });
      }
      map.fitBounds(bounds, { top: 48, right: 36, bottom: 48, left: 36 });
      hasAutoFittedRef.current = batchKey;
    }
  }, [map, visibleMarkers, items.length, layerFilter, focusedItem]);

  // Keep selectedMarker synced once marker instance mounts
  useEffect(() => {
    if (!selectedItemId) return;
    const m = markerInstancesRef.current[selectedItemId];
    if (m && m !== selectedMarker) {
      setSelectedMarker(m);
    }
  }, [selectedItemId, visibleMarkers, selectedMarker]);

  const handleRequestUserLocation = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGeoError('Geolocalizzazione non supportata da questo browser.');
      return;
    }
    setGeoLoading(true);
    setGeoError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const loc = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        };
        setUserLocation(loc);
        setGeoLoading(false);
        if (map) {
          map.panTo(loc);
          map.setZoom(15);
        }
      },
      (err) => {
        setGeoLoading(false);
        if (err.code === err.PERMISSION_DENIED) {
          setGeoError(
            'Permesso posizione negato. Attiva il GPS per vedere le tappe più vicine.'
          );
        } else {
          setGeoError('Impossibile rilevare la posizione attuale.');
        }
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  // Sort side list by distance if user GPS location is available
  const sortedSideItems = useMemo(() => {
    if (!userLocation) return items;
    return [...items].sort((a, b) => {
      const ca = coordsById[a.id];
      const cb = coordsById[b.id];
      if (!ca && !cb) return 0;
      if (!ca) return 1;
      if (!cb) return -1;
      return (
        haversineDistanceMeters(userLocation, ca) -
        haversineDistanceMeters(userLocation, cb)
      );
    });
  }, [items, userLocation, coordsById]);

  const selectedItem = useMemo(
    () => items.find((i) => i.id === selectedItemId) ?? null,
    [items, selectedItemId]
  );

  const isFailed =
    apiStatus === APILoadingStatus.FAILED ||
    apiStatus === APILoadingStatus.AUTH_FAILURE;

  return (
    <div className="space-y-4">
      {/* Map Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 rounded-2xl border border-[#E4DDD0] bg-white p-3.5 sm:px-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onChangeLayer('all')}
            className={`min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              layerFilter === 'all'
                ? 'bg-[#1B1917] text-white'
                : 'bg-[#F5F1E8] text-[#46413A] hover:bg-[#EAE3D4]'
            }`}
          >
            Tutti i punti
          </button>
          <button
            type="button"
            onClick={() => onChangeLayer('monuments')}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              layerFilter === 'monuments'
                ? 'bg-[#134B70] text-white'
                : 'bg-[#F5F1E8] text-[#134B70] hover:bg-[#EAE3D4]'
            }`}
          >
            <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Monumenti</span>
          </button>
          <button
            type="button"
            onClick={() => onChangeLayer('gastronomy')}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              layerFilter === 'gastronomy'
                ? 'bg-[#B54B2B] text-white'
                : 'bg-[#F5F1E8] text-[#B54B2B] hover:bg-[#EAE3D4]'
            }`}
          >
            <UtensilsCrossed className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Dove Mangiare</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {isResolving && (
            <span className="inline-flex items-center gap-1.5 text-xs text-[#5C564E]">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-[#134B70]" />
              <span>
                Posizionamento punti ({visibleMarkers.length}/{items.length})
              </span>
            </span>
          )}
          <button
            type="button"
            onClick={handleRequestUserLocation}
            disabled={geoLoading}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#134B70]/25 bg-[#134B70]/8 px-3.5 py-1.5 text-xs font-semibold text-[#134B70] hover:bg-[#134B70]/15 transition-colors whitespace-nowrap"
          >
            {geoLoading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <LocateFixed className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>
              {userLocation ? 'Aggiorna posizione' : 'Vicino a me (GPS)'}
            </span>
          </button>
        </div>
      </div>

      {(geoError || errorMessage) && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
          {geoError || errorMessage}
        </div>
      )}

      {/* Map + Synchronized Stops List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Interactive Google Map */}
        <div className="lg:col-span-8 relative overflow-hidden rounded-2xl border border-[#E4DDD0] bg-[#EBE5D9] h-[440px] sm:h-[540px] lg:h-[620px]">
          {isFailed ? (
            <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
              <MapPin className="h-8 w-8 text-[#B54B2B]" aria-hidden="true" />
              <p className="mt-2 font-display text-lg font-semibold text-[#1B1917]">
                Mappa temporaneamente non disponibile
              </p>
              <p className="mt-1 max-w-md text-xs text-[#5C564E]">
                Verifica la connessione o la quota API di Google Maps. Puoi comunque
                selezionare qualsiasi tappa dall’elenco accanto per avviare l’audioguida.
              </p>
            </div>
          ) : (
            <GoogleMap
              mapId="DEMO_MAP_ID"
              defaultCenter={NAPLES_DEFAULT_CENTER}
              defaultZoom={13}
              gestureHandling="greedy"
              mapTypeControl={false}
              streetViewControl={false}
              fullscreenControl={true}
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              style={{ width: '100%', height: '100%' }}
              onClick={() => {
                setSelectedItemId(null);
                setSelectedMarker(null);
              }}
            >
              {userLocation && (
                <AdvancedMarker
                  position={userLocation}
                  title="La tua posizione attuale"
                  zIndex={1200}
                  anchorPoint={AdvancedMarkerAnchorPoint.CENTER}
                >
                  <div className="relative flex h-6 w-6 items-center justify-center">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B8862D]/55" />
                    <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-white bg-[#B8862D] shadow-md" />
                  </div>
                </AdvancedMarker>
              )}

              {visibleMarkers.map(({ item, coord }, idx) => {
                const isSelected = selectedItemId === item.id;
                const isThisPlaying =
                  activeItem?.id === item.id && isPlaying && !isPaused;
                const zIndex = isSelected || isThisPlaying ? 1000 : idx + 1;

                return (
                  <NaplesMarker
                    key={item.id}
                    item={item}
                    position={{ lat: coord.lat, lng: coord.lng }}
                    isSelected={isSelected}
                    isThisPlaying={isThisPlaying}
                    zIndex={zIndex}
                    registerMarker={registerMarker}
                    onSelect={(clickedItem, marker) =>
                      selectAndPlayItem(clickedItem, marker, true)
                    }
                  />
                );
              })}

              {selectedItem && selectedMarker && (
                <InfoWindow
                  anchor={selectedMarker}
                  maxWidth={290}
                  pixelOffset={[0, -6]}
                  onCloseClick={() => {
                    setSelectedItemId(null);
                    setSelectedMarker(null);
                  }}
                >
                  <div className="w-[248px] text-[#1B1917] font-sans">
                    <div className="relative h-28 w-full overflow-hidden rounded-lg bg-[#EBE5D9]">
                      <img
                        src={selectedItem.imageUrl}
                        alt={selectedItem.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <p
                      className={`mt-2 text-[11px] font-semibold ${
                        selectedItem.kind === 'monument'
                          ? 'text-[#134B70]'
                          : 'text-[#B54B2B]'
                      }`}
                    >
                      {selectedItem.kind === 'monument'
                        ? selectedItem.neighborhood
                        : selectedItem.category}
                      {' · '}
                      {selectedItem.subZone}
                    </p>
                    <h4 className="mt-0.5 font-display text-sm font-semibold leading-snug text-[#1B1917]">
                      {selectedItem.name}
                    </h4>
                    <p className="mt-0.5 text-[11px] text-[#5C564E]">
                      {selectedItem.address}
                    </p>

                    <div className="mt-2.5 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onPlayItem(selectedItem)}
                        className={`flex-1 inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-white transition-colors ${
                          selectedItem.kind === 'monument'
                            ? 'bg-[#134B70] hover:bg-[#0E3A57]'
                            : 'bg-[#B54B2B] hover:bg-[#963C21]'
                        }`}
                      >
                        {activeItem?.id === selectedItem.id &&
                        isPlaying &&
                        !isPaused ? (
                          <>
                            <Pause className="h-3.5 w-3.5 fill-current" />
                            <span>Pausa</span>
                          </>
                        ) : (
                          <>
                            <Play className="h-3.5 w-3.5 fill-current" />
                            <span>Ascolta</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenDetails(selectedItem)}
                        className="inline-flex min-h-[36px] items-center justify-center gap-1 rounded-lg border border-[#E4DDD0] bg-[#F9F6F0] px-2.5 py-1.5 text-xs font-semibold text-[#1B1917] hover:bg-[#EFEAE0] transition-colors"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>Scheda</span>
                      </button>
                    </div>
                  </div>
                </InfoWindow>
              )}
            </GoogleMap>
          )}

          {/* Legend overlay */}
          <div className="pointer-events-none absolute bottom-3 left-3 flex flex-wrap items-center gap-2 rounded-xl bg-white/95 px-3 py-1.5 text-[11px] font-medium text-[#1B1917] shadow-sm border border-[#E4DDD0]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#134B70]" />
              <span>Monumenti</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#B54B2B]" />
              <span>Gastronomia</span>
            </span>
            <span className="text-[#5C564E] hidden sm:inline">
              · Tocca un segnaposto per avviare l’audioguida
            </span>
          </div>
        </div>

        {/* Synchronized Side List */}
        <aside
          aria-label="Elenco tappe sulla mappa"
          className="lg:col-span-4 flex flex-col rounded-2xl border border-[#E4DDD0] bg-white overflow-hidden h-[420px] lg:h-[620px]"
        >
          <div className="border-b border-[#E4DDD0] bg-[#F9F6F0] px-4 py-3 flex items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-sm font-semibold text-[#1B1917]">
                {userLocation
                  ? 'Tappe ordinate per vicinanza'
                  : 'Punti di interesse a Napoli'}
              </h3>
              <p className="text-[11px] text-[#5C564E]">
                {sortedSideItems.length}{' '}
                {sortedSideItems.length === 1 ? 'tappa' : 'tappe'} · clicca per
                ascoltare
              </p>
            </div>
            {!isPlacesReady && !isFailed && (
              <Loader2 className="h-4 w-4 animate-spin text-[#134B70]" />
            )}
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-[#EFEAE0]">
            {sortedSideItems.map((item) => {
              const coord = coordsById[item.id];
              const isSelected = selectedItemId === item.id;
              const isThisActive = activeItem?.id === item.id;
              const isThisPlaying = isThisActive && isPlaying && !isPaused;
              const isMonument = item.kind === 'monument';
              const distMeters =
                userLocation && coord
                  ? haversineDistanceMeters(userLocation, coord)
                  : null;

              return (
                <div
                  key={item.id}
                  className={`p-3.5 transition-colors ${
                    isThisPlaying
                      ? 'bg-[#134B70]/6'
                      : isSelected
                        ? 'bg-[#F5F1E8]'
                        : 'hover:bg-[#FAF7F2]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => selectAndPlayItem(item, null, true)}
                      className="flex-1 min-w-0 text-left focus:outline-none"
                    >
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-medium text-[#5C564E]">
                        <span
                          className={
                            isMonument ? 'text-[#134B70]' : 'text-[#B54B2B]'
                          }
                        >
                          {isMonument ? 'Monumento' : item.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.subZone}</span>
                        {distMeters !== null && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-0.5 font-semibold text-[#B8862D]">
                              <Navigation className="h-2.5 w-2.5" />
                              {formatDistanceMeters(distMeters)}
                            </span>
                          </>
                        )}
                      </div>
                      <p className="mt-0.5 font-display text-sm font-semibold leading-snug text-[#1B1917]">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#5C564E] truncate">
                        {item.address}
                      </p>
                    </button>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => onOpenDetails(item)}
                        aria-label={`Apri scheda di ${item.name}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4DDD0] text-[#5C564E] hover:bg-white hover:text-[#1B1917] transition-colors"
                      >
                        <BookOpen className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => selectAndPlayItem(item, null, true)}
                        aria-label={`Ascolta ${item.name}`}
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-lg text-white transition-colors ${
                          isMonument
                            ? 'bg-[#134B70] hover:bg-[#0E3A57]'
                            : 'bg-[#B54B2B] hover:bg-[#963C21]'
                        }`}
                      >
                        {isThisPlaying ? (
                          <Pause className="h-3.5 w-3.5 fill-current" />
                        ) : (
                          <Play className="h-3.5 w-3.5 fill-current" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}

export function NaplesMapView(props: NaplesMapViewProps) {
  const apiKey = (
    import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined
  )?.trim();
  const [layerFilter, setLayerFilter] = useState<MapLayerFilter>(
    props.initialLayer ?? 'monuments'
  );

  useEffect(() => {
    if (props.focusedItem) {
      setLayerFilter((prev) => {
        if (prev === 'all') return 'all';
        return props.focusedItem?.kind === 'monument'
          ? 'monuments'
          : 'gastronomy';
      });
    }
  }, [props.focusedItem]);

  const combinedItems = useMemo(() => {
    if (layerFilter === 'monuments') return props.monuments;
    if (layerFilter === 'gastronomy') return props.gastronomy;
    return [...props.monuments, ...props.gastronomy];
  }, [layerFilter, props.monuments, props.gastronomy]);

  if (!apiKey) {
    const isGitHubPages =
      typeof window !== 'undefined' &&
      window.location.hostname.endsWith('github.io');

    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-[#E4DDD0] bg-white p-6 space-y-3">
          <div className="flex items-start gap-3">
            <MapPin
              className="mt-0.5 h-6 w-6 shrink-0 text-[#134B70]"
              aria-hidden="true"
            />
            <div className="space-y-1.5">
              <h3 className="font-display text-lg font-semibold text-[#1B1917]">
                Attivazione della mappa Google Maps
              </h3>
              {isGitHubPages ? (
                <p className="text-sm text-[#46413A] leading-relaxed">
                  Su GitHub Pages devi aggiungere la chiave{' '}
                  <code className="rounded bg-[#F5F1E8] px-1.5 py-0.5 text-xs font-semibold">
                    VITE_GOOGLE_MAPS_API_KEY
                  </code>{' '}
                  (copiandola dal pannello <strong>Secrets</strong> di AI
                  Studio) in{' '}
                  <strong>
                    Settings → Secrets and variables → Actions → New repository
                    secret
                  </strong>{' '}
                  su GitHub, poi rilanciare il workflow{' '}
                  <strong>Deploy to GitHub Pages</strong>.
                </p>
              ) : (
                <p className="text-sm text-[#46413A] leading-relaxed">
                  La chiave{' '}
                  <code className="rounded bg-[#F5F1E8] px-1.5 py-0.5 text-xs font-semibold">
                    VITE_GOOGLE_MAPS_API_KEY
                  </code>{' '}
                  non è ancora caricata in questa sessione: ricarica la pagina
                  principale di AI Studio (o verifica il pannello{' '}
                  <strong>Secrets</strong> nella barra laterale) per rendere
                  attiva la variabile d’ambiente.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E4DDD0] bg-white overflow-hidden">
          <div className="border-b border-[#E4DDD0] bg-[#F9F6F0] px-4 py-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="font-display text-sm font-semibold text-[#1B1917]">
                Tappe disponibili per l’ascolto ({combinedItems.length})
              </h4>
              <p className="text-[11px] text-[#5C564E]">
                Puoi ascoltare ogni tappa o aprire la posizione su Google Maps
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setLayerFilter('all')}
                className={`min-h-[34px] rounded-lg px-2.5 text-xs font-semibold ${
                  layerFilter === 'all'
                    ? 'bg-[#1B1917] text-white'
                    : 'bg-white border border-[#E4DDD0] text-[#46413A]'
                }`}
              >
                Tutti
              </button>
              <button
                type="button"
                onClick={() => setLayerFilter('monuments')}
                className={`min-h-[34px] rounded-lg px-2.5 text-xs font-semibold ${
                  layerFilter === 'monuments'
                    ? 'bg-[#134B70] text-white'
                    : 'bg-white border border-[#E4DDD0] text-[#134B70]'
                }`}
              >
                Monumenti
              </button>
              <button
                type="button"
                onClick={() => setLayerFilter('gastronomy')}
                className={`min-h-[34px] rounded-lg px-2.5 text-xs font-semibold ${
                  layerFilter === 'gastronomy'
                    ? 'bg-[#B54B2B] text-white'
                    : 'bg-white border border-[#E4DDD0] text-[#B54B2B]'
                }`}
              >
                Dove Mangiare
              </button>
            </div>
          </div>

          <div className="max-h-[420px] overflow-y-auto divide-y divide-[#EFEAE0]">
            {combinedItems.map((item) => {
              const isMonument = item.kind === 'monument';
              const isThisPlaying =
                props.activeItem?.id === item.id &&
                props.isPlaying &&
                !props.isPaused;
              return (
                <div
                  key={item.id}
                  className="p-3.5 flex items-center justify-between gap-3 hover:bg-[#FAF7F2]"
                >
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-[#5C564E]">
                      <span
                        className={
                          isMonument ? 'text-[#134B70]' : 'text-[#B54B2B]'
                        }
                      >
                        {isMonument ? item.neighborhood : item.category}
                      </span>
                      {' · '}
                      {item.subZone}
                    </p>
                    <p className="font-display text-sm font-semibold text-[#1B1917] truncate">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-[#5C564E] truncate">
                      {item.address}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        isMonument
                          ? `${item.name} ${item.address}`
                          : item.mapsQuery
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Apri ${item.name} su Google Maps`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4DDD0] text-[#5C564E] hover:bg-white hover:text-[#1B1917]"
                    >
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => props.onOpenDetails(item)}
                      aria-label={`Apri scheda di ${item.name}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4DDD0] text-[#5C564E] hover:bg-white hover:text-[#1B1917]"
                    >
                      <BookOpen className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => props.onPlayItem(item)}
                      aria-label={`Ascolta ${item.name}`}
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-lg text-white ${
                        isMonument
                          ? 'bg-[#134B70] hover:bg-[#0E3A57]'
                          : 'bg-[#B54B2B] hover:bg-[#963C21]'
                      }`}
                    >
                      {isThisPlaying ? (
                        <Pause className="h-3.5 w-3.5 fill-current" />
                      ) : (
                        <Play className="h-3.5 w-3.5 fill-current" />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={apiKey}
      libraries={['places', 'marker']}
      language="it"
      region="IT"
    >
      <NaplesMapInner
        items={combinedItems}
        activeItem={props.activeItem}
        isPlaying={props.isPlaying}
        isPaused={props.isPaused}
        focusedItem={props.focusedItem}
        layerFilter={layerFilter}
        onChangeLayer={setLayerFilter}
        onPlayItem={props.onPlayItem}
        onOpenDetails={props.onOpenDetails}
        onClearFocus={props.onClearFocus}
      />
    </APIProvider>
  );
}
