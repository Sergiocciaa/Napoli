import { GASTRONOMY_SPOTS } from './gastronomy';
import { MONUMENTS } from './monuments';
import { GuideItem } from '../types/guide';

export type ItineraryModeId = 'weekend' | 'complete';

export type TimeSlot =
  | 'Mattina'
  | 'Pausa Pranzo'
  | 'Pomeriggio'
  | 'Sera / Aperitivo e Cena';

export interface ItineraryStopConfig {
  itemId: string;
  timeSlot: TimeSlot;
  visitDuration: string;
  walkFromPrevious: string;
  routeNote?: string;
}

export interface ItineraryDayConfig {
  id: string;
  dayNumber: number;
  title: string;
  subtitle: string;
  areaSummary: string;
  stops: ItineraryStopConfig[];
}

export interface ItineraryModeConfig {
  id: ItineraryModeId;
  label: string;
  durationBadge: string;
  tagline: string;
  days: ItineraryDayConfig[];
}

export interface ResolvedItineraryStop extends ItineraryStopConfig {
  item: GuideItem;
}

export const TIME_SLOTS_ORDER: TimeSlot[] = [
  'Mattina',
  'Pausa Pranzo',
  'Pomeriggio',
  'Sera / Aperitivo e Cena',
];

const ITEMS_BY_ID: Record<string, GuideItem> = (() => {
  const map: Record<string, GuideItem> = {};
  for (const m of MONUMENTS) map[m.id] = m;
  for (const g of GASTRONOMY_SPOTS) map[g.id] = g;
  return map;
})();

export function resolveDayStops(
  day: ItineraryDayConfig
): ResolvedItineraryStop[] {
  return day.stops
    .map((stop) => {
      const item = ITEMS_BY_ID[stop.itemId];
      return item ? { ...stop, item } : null;
    })
    .filter((entry): entry is ResolvedItineraryStop => entry !== null);
}

/**
 * Generates a Google Maps multi-stop walking route URL for a given day.
 * Google Maps supports origin + destination + up to 9 intermediate waypoints.
 */
export function buildWalkingDirectionsUrl(
  stops: ResolvedItineraryStop[]
): string {
  if (stops.length === 0) {
    return 'https://www.google.com/maps/search/?api=1&query=Napoli';
  }

  const formatAddress = (item: GuideItem): string => {
    if (item.kind === 'gastronomy') {
      return `${item.name}, ${item.address}`;
    }
    return `${item.name}, ${item.address}`;
  };

  if (stops.length === 1) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      formatAddress(stops[0].item)
    )}`;
  }

  const origin = formatAddress(stops[0].item);
  const destination = formatAddress(stops[stops.length - 1].item);
  const middle = stops.slice(1, -1);

  // Cap intermediate waypoints to 9 evenly spaced anchor stops so Google Maps URL stays valid
  let selectedMiddle = middle;
  if (middle.length > 9) {
    selectedMiddle = [];
    const step = (middle.length - 1) / 8;
    for (let i = 0; i < 9; i++) {
      selectedMiddle.push(middle[Math.round(i * step)]);
    }
  }

  const params = new URLSearchParams({
    api: '1',
    origin,
    destination,
    travelmode: 'walking',
  });

  if (selectedMiddle.length > 0) {
    params.set(
      'waypoints',
      selectedMiddle.map((s) => formatAddress(s.item)).join('|')
    );
  }

  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

export const ITINERARIES: Record<ItineraryModeId, ItineraryModeConfig> = {
  weekend: {
    id: 'weekend',
    label: 'Weekend Lampo (2 Giorni)',
    durationBadge: '2 Giorni · Tappe Imperdibili',
    tagline:
      'Un percorso compatto e senza tempi morti tra Spaccanapoli, i tesori greco-romani, i Quartieri Spagnoli e il Lungomare.',
    days: [
      {
        id: 'weekend-day-1',
        dayNumber: 1,
        title: 'Centro Storico, Spaccanapoli e Napoli Sotterranea',
        subtitle: 'Dal decumano inferiore a Via dei Tribunali e al Duomo',
        areaSummary: 'Centro Antico · Piazza San Gaetano · Museo Archeologico',
        stops: [
          {
            itemId: 'spaccanapoli-gesu-nuovo',
            timeSlot: 'Mattina',
            visitDuration: '30 min',
            walkFromPrevious: 'Punto di partenza (Metro Dante / Toledo)',
          },
          {
            itemId: 'santa-chiara-chiostro',
            timeSlot: 'Mattina',
            visitDuration: '45 min',
            walkFromPrevious: '2 min a piedi',
          },
          {
            itemId: 'piazza-san-domenico-maggiore',
            timeSlot: 'Mattina',
            visitDuration: '20 min',
            walkFromPrevious: '3 min a piedi lungo Spaccanapoli',
          },
          {
            itemId: 'cappella-sansevero-cristo-velato',
            timeSlot: 'Mattina',
            visitDuration: '45 min',
            walkFromPrevious: '2 min a piedi',
            routeNote: 'Consigliata prenotazione oraria anticipata.',
          },
          {
            itemId: 'san-gregorio-armeno',
            timeSlot: 'Mattina',
            visitDuration: '25 min',
            walkFromPrevious: '4 min a piedi tra le botteghe dei presepi',
          },
          {
            itemId: 'napoli-sotterranea',
            timeSlot: 'Mattina',
            visitDuration: '60 min',
            walkFromPrevious: '2 min a piedi fino a Piazza San Gaetano',
          },
          {
            itemId: 'gino-sorbillo-tribunali',
            timeSlot: 'Pausa Pranzo',
            visitDuration: '45 min',
            walkFromPrevious: '2 min a piedi su Via dei Tribunali',
            routeNote: 'Alternativa veloce: Friggitoria Di Matteo a pochi metri.',
          },
          {
            itemId: 'friggitoria-di-matteo',
            timeSlot: 'Pausa Pranzo',
            visitDuration: '20 min',
            walkFromPrevious: '1 min a piedi per frittatina o pizza a portafoglio',
          },
          {
            itemId: 'duomo-tesoro-san-gennaro',
            timeSlot: 'Pomeriggio',
            visitDuration: '45 min',
            walkFromPrevious: '5 min a piedi su Via dei Tribunali e Via Duomo',
          },
          {
            itemId: 'museo-archeologico-nazionale',
            timeSlot: 'Pomeriggio',
            visitDuration: '90 min',
            walkFromPrevious: '12 min a piedi verso Piazza Museo',
          },
          {
            itemId: 'pasticceria-scaturchio',
            timeSlot: 'Sera / Aperitivo e Cena',
            visitDuration: '20 min',
            walkFromPrevious: '10 min a piedi tornando verso San Domenico',
            routeNote: 'Merenda con sfogliatella riccia o Ministeriale.',
          },
          {
            itemId: 'tandem-ragu-spaccanapoli',
            timeSlot: 'Sera / Aperitivo e Cena',
            visitDuration: '60 min',
            walkFromPrevious: '2 min a piedi (oppure Da Michele a Forcella)',
          },
        ],
      },
      {
        id: 'weekend-day-2',
        dayNumber: 2,
        title: 'Quartieri Spagnoli, Piazza del Plebiscito e Lungomare',
        subtitle: 'Da Via Toledo fino ai castelli sul mare e Chiaia',
        areaSummary: 'Toledo · San Ferdinando · Santa Lucia · Mergellina',
        stops: [
          {
            itemId: 'via-toledo-quartieri-spagnoli',
            timeSlot: 'Mattina',
            visitDuration: '45 min',
            walkFromPrevious: 'Punto di partenza (Metro Toledo, Linea 1)',
          },
          {
            itemId: 'galleria-umberto-san-carlo',
            timeSlot: 'Mattina',
            visitDuration: '35 min',
            walkFromPrevious: '6 min a piedi lungo Via Toledo',
          },
          {
            itemId: 'piazza-plebiscito-palazzo-reale',
            timeSlot: 'Mattina',
            visitDuration: '55 min',
            walkFromPrevious: '2 min a piedi',
          },
          {
            itemId: 'castel-nuovo-maschio-angioino',
            timeSlot: 'Mattina',
            visitDuration: '45 min',
            walkFromPrevious: '4 min a piedi verso Piazza Municipio',
          },
          {
            itemId: 'trattoria-da-nennella',
            timeSlot: 'Pausa Pranzo',
            visitDuration: '60 min',
            walkFromPrevious: '7 min a piedi risalendo verso i Quartieri Spagnoli',
            routeNote: 'Per street food rapido: Zia Esterina in Piazza Trieste e Trento.',
          },
          {
            itemId: 'zia-esterina-sorbillo-toledo',
            timeSlot: 'Pausa Pranzo',
            visitDuration: '20 min',
            walkFromPrevious: '5 min a piedi su Piazza Trieste e Trento',
          },
          {
            itemId: 'gran-caffe-gambrinus',
            timeSlot: 'Pomeriggio',
            visitDuration: '25 min',
            walkFromPrevious: '1 min a piedi per un caffè espresso napoletano',
          },
          {
            itemId: 'castel-dell-ovo-borgo-marinari',
            timeSlot: 'Pomeriggio',
            visitDuration: '50 min',
            walkFromPrevious: '14 min a piedi attraversando Santa Lucia',
          },
          {
            itemId: 'via-caracciolo-villa-comunale-acquario',
            timeSlot: 'Pomeriggio',
            visitDuration: '45 min',
            walkFromPrevious: '8 min a piedi lungo il Lungomare al tramonto',
          },
          {
            itemId: 'trattoria-borgo-marinari',
            timeSlot: 'Sera / Aperitivo e Cena',
            visitDuration: '70 min',
            walkFromPrevious: 'Ritorno vista mare al Borgo Marinari (o 50 Kalò a Mergellina)',
          },
        ],
      },
    ],
  },

  complete: {
    id: 'complete',
    label: 'Esplorazione Completa (3 Giorni)',
    durationBadge: '3 Giorni · 100% della Guida',
    tagline:
      'L’itinerario integrale che raccoglie tutti i monumenti e tutti i locali gastronomici della guida, raggruppati quartiere per quartiere.',
    days: [
      {
        id: 'complete-day-1',
        dayNumber: 1,
        title: 'I Decumani, Spaccanapoli, il Duomo e Porta Capuana',
        subtitle:
          'Immersione totale nel Centro Antico UNESCO tra arte, sottosuolo e pizza verace',
        areaSummary: 'Centro Antico & Spaccanapoli · Forcella · Via Duomo',
        stops: [
          {
            itemId: 'spaccanapoli-gesu-nuovo',
            timeSlot: 'Mattina',
            visitDuration: '35 min',
            walkFromPrevious: 'Punto di partenza nel cuore di Spaccanapoli',
          },
          {
            itemId: 'santa-chiara-chiostro',
            timeSlot: 'Mattina',
            visitDuration: '50 min',
            walkFromPrevious: '2 min a piedi',
          },
          {
            itemId: 'piazza-san-domenico-maggiore',
            timeSlot: 'Mattina',
            visitDuration: '25 min',
            walkFromPrevious: '3 min a piedi',
          },
          {
            itemId: 'cappella-sansevero-cristo-velato',
            timeSlot: 'Mattina',
            visitDuration: '45 min',
            walkFromPrevious: '2 min a piedi',
          },
          {
            itemId: 'statua-nilo-monte-pieta',
            timeSlot: 'Mattina',
            visitDuration: '20 min',
            walkFromPrevious: '2 min a piedi verso Piazzetta Nilo',
          },
          {
            itemId: 'san-gregorio-armeno',
            timeSlot: 'Mattina',
            visitDuration: '30 min',
            walkFromPrevious: '2 min a piedi',
          },
          {
            itemId: 'piazza-san-gaetano-lorenzo',
            timeSlot: 'Mattina',
            visitDuration: '35 min',
            walkFromPrevious: '2 min a piedi',
          },
          {
            itemId: 'napoli-sotterranea',
            timeSlot: 'Mattina',
            visitDuration: '60 min',
            walkFromPrevious: '1 min a piedi in Piazza San Gaetano',
          },
          {
            itemId: 'friggitoria-di-matteo',
            timeSlot: 'Pausa Pranzo',
            visitDuration: '25 min',
            walkFromPrevious: '2 min a piedi su Via dei Tribunali',
          },
          {
            itemId: 'gino-sorbillo-tribunali',
            timeSlot: 'Pausa Pranzo',
            visitDuration: '45 min',
            walkFromPrevious: '2 min a piedi',
          },
          {
            itemId: 'purgatorio-arco-bellini-girolamini',
            timeSlot: 'Pomeriggio',
            visitDuration: '40 min',
            walkFromPrevious: '3 min a piedi',
          },
          {
            itemId: 'duomo-tesoro-san-gennaro',
            timeSlot: 'Pomeriggio',
            visitDuration: '50 min',
            walkFromPrevious: '5 min a piedi su Via Duomo',
          },
          {
            itemId: 'madre-pio-monte-misericordia',
            timeSlot: 'Pomeriggio',
            visitDuration: '50 min',
            walkFromPrevious: '4 min a piedi tra Pio Monte e Via Settembrini',
          },
          {
            itemId: 'castel-capuano-carbonara-mercato',
            timeSlot: 'Pomeriggio',
            visitDuration: '45 min',
            walkFromPrevious: '8 min a piedi verso Porta Capuana',
          },
          {
            itemId: 'pasticceria-scaturchio',
            timeSlot: 'Sera / Aperitivo e Cena',
            visitDuration: '25 min',
            walkFromPrevious: '10 min a piedi tornando su San Domenico',
          },
          {
            itemId: 'tandem-ragu-spaccanapoli',
            timeSlot: 'Sera / Aperitivo e Cena',
            visitDuration: '60 min',
            walkFromPrevious: '2 min a piedi per il ragù napoletano',
          },
          {
            itemId: 'antica-pizzeria-da-michele',
            timeSlot: 'Sera / Aperitivo e Cena',
            visitDuration: '45 min',
            walkFromPrevious: '9 min a piedi verso Forcella (opzione pizza)',
          },
        ],
      },
      {
        id: 'complete-day-2',
        dayNumber: 2,
        title: 'MANN, Rione Sanità, Capodimonte e Belvedere del Vomero',
        subtitle:
          'Dai capolavori archeologici alle catacombe, fino al panorama dalla collina',
        areaSummary: 'Toledo Nord · Museo · Sanità · Capodimonte · Vomero',
        stops: [
          {
            itemId: 'via-toledo-quartieri-spagnoli',
            timeSlot: 'Mattina',
            visitDuration: '40 min',
            walkFromPrevious: 'Punto di partenza da Metro Toledo',
          },
          {
            itemId: 'piazza-dante-metro-arte',
            timeSlot: 'Mattina',
            visitDuration: '30 min',
            walkFromPrevious: '7 min a piedi verso Port’Alba',
          },
          {
            itemId: 'museo-archeologico-nazionale',
            timeSlot: 'Mattina',
            visitDuration: '90 min',
            walkFromPrevious: '6 min a piedi fino a Piazza Museo',
          },
          {
            itemId: 'rione-sanita-santa-maria-sanfelice',
            timeSlot: 'Mattina',
            visitDuration: '35 min',
            walkFromPrevious: '8 min a piedi lungo Via Vergini',
          },
          {
            itemId: 'cimitero-delle-fontanelle',
            timeSlot: 'Mattina',
            visitDuration: '45 min',
            walkFromPrevious: '12 min a piedi dentro il vallone delle Fontanelle',
          },
          {
            itemId: 'concettina-ai-tre-santi',
            timeSlot: 'Pausa Pranzo',
            visitDuration: '50 min',
            walkFromPrevious: '9 min a piedi in Via Arena della Sanità',
          },
          {
            itemId: 'pasticceria-poppella',
            timeSlot: 'Pausa Pranzo',
            visitDuration: '20 min',
            walkFromPrevious: '2 min a piedi per il Fiocco di Neve',
          },
          {
            itemId: 'catacombe-san-gennaro',
            timeSlot: 'Pomeriggio',
            visitDuration: '50 min',
            walkFromPrevious: '10 min a piedi salendo verso Capodimonte',
          },
          {
            itemId: 'reggia-museo-capodimonte',
            timeSlot: 'Pomeriggio',
            visitDuration: '75 min',
            walkFromPrevious: '12 min nel Bosco (o 5 min con bus verso Porta Piccola)',
          },
          {
            itemId: 'orto-botanico-albergo-poveri',
            timeSlot: 'Pomeriggio',
            visitDuration: '40 min',
            walkFromPrevious: '15 min scendendo verso Via Foria',
          },
          {
            itemId: 'pizzeria-starita-materdei',
            timeSlot: 'Pomeriggio',
            visitDuration: '40 min',
            walkFromPrevious: 'Sosta a Materdei (Metro Linea 1 verso il Vomero)',
          },
          {
            itemId: 'castel-sant-elmo-pedamentina',
            timeSlot: 'Sera / Aperitivo e Cena',
            visitDuration: '45 min',
            walkFromPrevious: '10 min da Metro Vanvitelli / Funicolare Montesanto',
          },
          {
            itemId: 'certosa-museo-san-martino',
            timeSlot: 'Sera / Aperitivo e Cena',
            visitDuration: '50 min',
            walkFromPrevious: '2 min a piedi accanto al castello',
          },
          {
            itemId: 'villa-floridiana-duca-martina',
            timeSlot: 'Sera / Aperitivo e Cena',
            visitDuration: '35 min',
            walkFromPrevious: '10 min a piedi lungo Via Scarlatti e Via Cimarosa',
          },
          {
            itemId: 'eremo-parco-camaldoli',
            timeSlot: 'Sera / Aperitivo e Cena',
            visitDuration: '40 min',
            walkFromPrevious: '15 min in taxi/bus per il belvedere più alto di Napoli',
          },
          {
            itemId: 'trattoria-canta-napoli-vomero',
            timeSlot: 'Sera / Aperitivo e Cena',
            visitDuration: '60 min',
            walkFromPrevious: '8 min a piedi nella zona di Antignano / Vomero',
          },
        ],
      },
      {
        id: 'complete-day-3',
        dayNumber: 3,
        title: 'Napoli Reale, Lungomare, Chiaia e Capo Posillipo',
        subtitle:
          'Dai palazzi del potere borbonico alle terrazze sul golfo tra Chiaia, Mergellina e Posillipo',
        areaSummary: 'Municipio · Plebiscito · Pignasecca · Chiaia · Posillipo',
        stops: [
          {
            itemId: 'castel-nuovo-maschio-angioino',
            timeSlot: 'Mattina',
            visitDuration: '45 min',
            walkFromPrevious: 'Punto di partenza in Piazza Municipio',
          },
          {
            itemId: 'galleria-umberto-san-carlo',
            timeSlot: 'Mattina',
            visitDuration: '40 min',
            walkFromPrevious: '3 min a piedi',
          },
          {
            itemId: 'piazza-plebiscito-palazzo-reale',
            timeSlot: 'Mattina',
            visitDuration: '55 min',
            walkFromPrevious: '2 min a piedi',
          },
          {
            itemId: 'gran-caffe-gambrinus',
            timeSlot: 'Mattina',
            visitDuration: '25 min',
            walkFromPrevious: '2 min a piedi in Piazza Trieste e Trento',
          },
          {
            itemId: 'zia-esterina-sorbillo-toledo',
            timeSlot: 'Pausa Pranzo',
            visitDuration: '20 min',
            walkFromPrevious: '1 min a piedi per la pizza fritta',
          },
          {
            itemId: 'friggitoria-fiorenzano-pignasecca',
            timeSlot: 'Pausa Pranzo',
            visitDuration: '25 min',
            walkFromPrevious: '10 min a piedi nel mercato della Pignasecca',
          },
          {
            itemId: 'trattoria-da-nennella',
            timeSlot: 'Pausa Pranzo',
            visitDuration: '60 min',
            walkFromPrevious: '4 min a piedi nei Quartieri Spagnoli',
          },
          {
            itemId: 'castel-dell-ovo-borgo-marinari',
            timeSlot: 'Pomeriggio',
            visitDuration: '45 min',
            walkFromPrevious: '15 min a piedi scendendo a Santa Lucia',
          },
          {
            itemId: 'via-caracciolo-villa-comunale-acquario',
            timeSlot: 'Pomeriggio',
            visitDuration: '40 min',
            walkFromPrevious: '8 min a piedi lungo Via Caracciolo',
          },
          {
            itemId: 'chiaia-villa-pignatelli-pan',
            timeSlot: 'Pomeriggio',
            visitDuration: '45 min',
            walkFromPrevious: '6 min a piedi sulla Riviera di Chiaia',
          },
          {
            itemId: 'mergellina-parco-vergiliano-piedigrotta',
            timeSlot: 'Pomeriggio',
            visitDuration: '35 min',
            walkFromPrevious: '14 min a piedi fino a Mergellina',
          },
          {
            itemId: 'palazzo-donn-anna-posillipo',
            timeSlot: 'Pomeriggio',
            visitDuration: '30 min',
            walkFromPrevious: '12 min passeggiando lungo Via Posillipo',
          },
          {
            itemId: 'pausilypon-parco-virgiliano-gaiola',
            timeSlot: 'Pomeriggio',
            visitDuration: '60 min',
            walkFromPrevious: '15 min (bus 140 / taxi verso Capo Posillipo)',
          },
          {
            itemId: 'chalet-ciro-mergellina',
            timeSlot: 'Sera / Aperitivo e Cena',
            visitDuration: '25 min',
            walkFromPrevious: 'Ritorno sul lungomare di Mergellina per la graffa calda',
          },
          {
            itemId: '50-kalo-mergellina',
            timeSlot: 'Sera / Aperitivo e Cena',
            visitDuration: '50 min',
            walkFromPrevious: '3 min a piedi in Piazza Sannazaro',
          },
          {
            itemId: 'trattoria-borgo-marinari',
            timeSlot: 'Sera / Aperitivo e Cena',
            visitDuration: '70 min',
            walkFromPrevious: 'Opzione cena vista mare al Borgo Marinari',
          },
          {
            itemId: 'mimi-alla-ferrovia',
            timeSlot: 'Sera / Aperitivo e Cena',
            visitDuration: '60 min',
            walkFromPrevious: 'Alternativa storica vicino alla Stazione Centrale prima della partenza',
          },
        ],
      },
    ],
  },
};
