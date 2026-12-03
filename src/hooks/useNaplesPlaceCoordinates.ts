import { useEffect, useMemo, useRef, useState } from 'react';
import { useMapsLibrary } from '@vis.gl/react-google-maps';
import { GuideItem } from '../types/guide';

export interface ResolvedCoordinate {
  lat: number;
  lng: number;
  placeId?: string;
  resolvedAt: number;
}

const STORAGE_KEY = 'partenope_sonora_place_coords_v1';
const CACHE_TTL_MS = 14 * 24 * 60 * 60 * 1000; // 14 days (<= 30-day ToS limit)
const NAPLES_CENTER = { lat: 40.8518, lng: 14.2681 };

function readCachedCoords(): Record<string, ResolvedCoordinate> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, ResolvedCoordinate>;
    if (!parsed || typeof parsed !== 'object') return {};

    const now = Date.now();
    const valid: Record<string, ResolvedCoordinate> = {};
    for (const [key, entry] of Object.entries(parsed)) {
      if (
        entry &&
        typeof entry.lat === 'number' &&
        typeof entry.lng === 'number' &&
        typeof entry.resolvedAt === 'number' &&
        now - entry.resolvedAt < CACHE_TTL_MS
      ) {
        valid[key] = entry;
      }
    }
    return valid;
  } catch {
    return {};
  }
}

function writeCachedCoords(coords: Record<string, ResolvedCoordinate>) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(coords));
  } catch {
    // Ignore storage quota or private mode failures
  }
}

function isQuotaError(err: unknown): boolean {
  const msg =
    err instanceof Error
      ? `${err.name} ${err.message}`
      : typeof err === 'string'
        ? err
        : JSON.stringify(err ?? '');
  const upper = msg.toUpperCase();
  return (
    upper.includes('429') ||
    upper.includes('RESOURCE_EXHAUSTED') ||
    upper.includes('OVER_QUERY_LIMIT') ||
    upper.includes('QUOTA')
  );
}

function buildSearchQuery(item: GuideItem): string {
  if (item.kind === 'gastronomy') {
    return `${item.mapsQuery}, Italia`;
  }
  return `${item.name}, ${item.address}`;
}

export function useNaplesPlaceCoordinates(
  items: GuideItem[],
  priorityItemId?: string | null
) {
  const placesLib = useMapsLibrary('places');
  const [coordsById, setCoordsById] = useState<Record<string, ResolvedCoordinate>>(
    () => readCachedCoords()
  );
  const [isResolving, setIsResolving] = useState(false);
  const [resolvedCount, setResolvedCount] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const coordsRef = useRef<Record<string, ResolvedCoordinate>>(coordsById);
  coordsRef.current = coordsById;

  const attemptedRef = useRef<Record<string, boolean>>({});
  const quotaHaltedRef = useRef(false);

  const requestSignature = useMemo(
    () => `${priorityItemId ?? ''}|${items.map((item) => item.id).join(',')}`,
    [items, priorityItemId]
  );

  const itemsRef = useRef<GuideItem[]>(items);
  itemsRef.current = items;

  useEffect(() => {
    if (!placesLib || quotaHaltedRef.current) return;

    const currentItems = itemsRef.current;
    const uncached = currentItems.filter(
      (item) => !coordsRef.current[item.id] && !attemptedRef.current[item.id]
    );

    if (uncached.length === 0) {
      setIsResolving(false);
      return;
    }

    // Prioritize focused item first if present
    const ordered = [...uncached];
    if (priorityItemId) {
      const idx = ordered.findIndex((i) => i.id === priorityItemId);
      if (idx > 0) {
        const [focused] = ordered.splice(idx, 1);
        ordered.unshift(focused);
      }
    }

    let cancelled = false;
    setIsResolving(true);
    setErrorMessage(null);

    const resolveBatch = async () => {
      const BATCH_SIZE = 4;
      for (let i = 0; i < ordered.length; i += BATCH_SIZE) {
        if (cancelled || quotaHaltedRef.current) break;
        const slice = ordered.slice(i, i + BATCH_SIZE);

        const results = await Promise.allSettled(
          slice.map(async (item) => {
            attemptedRef.current[item.id] = true;
            const request: google.maps.places.SearchByTextRequest = {
              textQuery: buildSearchQuery(item),
              fields: ['id', 'location'],
              locationBias: {
                center: NAPLES_CENTER,
                radius: 15000,
              },
              maxResultCount: 1,
              language: 'it',
              region: 'it',
              internalUsageAttributionIds: ['gmp_mcp_codeassist_v1_aistudio'],
            };

            const { places } = await placesLib.Place.searchByText(request);
            const first = places?.[0];
            if (!first?.location) {
              return null;
            }
            const lat =
              typeof first.location.lat === 'function'
                ? first.location.lat()
                : Number(first.location.lat);
            const lng =
              typeof first.location.lng === 'function'
                ? first.location.lng()
                : Number(first.location.lng);

            if (Number.isNaN(lat) || Number.isNaN(lng)) return null;

            return {
              id: item.id,
              coord: {
                lat,
                lng,
                placeId: first.id,
                resolvedAt: Date.now(),
              } satisfies ResolvedCoordinate,
            };
          })
        );

        if (cancelled) break;

        let hitQuota = false;
        const updates: Record<string, ResolvedCoordinate> = {};

        for (const res of results) {
          if (res.status === 'fulfilled' && res.value) {
            updates[res.value.id] = res.value.coord;
          } else if (res.status === 'rejected') {
            if (isQuotaError(res.reason)) {
              hitQuota = true;
            }
          }
        }

        if (Object.keys(updates).length > 0) {
          const merged = { ...coordsRef.current, ...updates };
          coordsRef.current = merged;
          setCoordsById(merged);
          writeCachedCoords(merged);
          setResolvedCount((c) => c + Object.keys(updates).length);
        }

        if (hitQuota) {
          quotaHaltedRef.current = true;
          setErrorMessage(
            'Quota temporaneamente esaurita per la ricerca dei punti su Google Maps.'
          );
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          break;
        }
      }

      if (!cancelled) {
        setIsResolving(false);
      }
    };

    void resolveBatch();

    return () => {
      cancelled = true;
    };
  }, [placesLib, requestSignature, priorityItemId]);

  return {
    coordsById,
    isResolving,
    resolvedCount,
    errorMessage,
    isPlacesReady: Boolean(placesLib),
  };
}
