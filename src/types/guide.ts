export type NeighborhoodZone =
  | 'Centro Antico & Spaccanapoli'
  | 'Centro Monumentale & Toledo'
  | 'Sanità, Foria & Capodimonte'
  | 'Lungomare, Chiaia & Posillipo'
  | 'Vomero & Camaldoli';

export type GastronomyCategory =
  | 'Pizzeria Storica'
  | 'Trattoria Verace'
  | 'Street Food & Friggitoria'
  | 'Pasticceria & Caffè';

export type PriceRange = '€' | '€€' | '€€€';

export interface CulturalInfo {
  eraAndStyle: string;
  artistsAndFigures: string;
  curiosity: string;
  visitingTip: string;
  travelerQuote?: {
    text: string;
    author: string;
  };
}

export interface MonumentItem {
  id: string;
  kind: 'monument';
  name: string;
  neighborhood: NeighborhoodZone;
  subZone: string;
  address: string;
  visualDescription: string;
  audioScript: string;
  estimatedMinutes: string;
  imageKeyword: string;
  imageUrl: string;
  culturalInfo: CulturalInfo;
}

export interface GastronomyItem {
  id: string;
  kind: 'gastronomy';
  name: string;
  category: GastronomyCategory;
  neighborhood: NeighborhoodZone;
  subZone: string;
  address: string;
  signatureDish: string;
  priceRange: PriceRange;
  practicalTip: string;
  audioScript: string;
  estimatedSeconds: string;
  imageKeyword: string;
  imageUrl: string;
  mapsQuery: string;
}

export type GuideItem = MonumentItem | GastronomyItem;
export type PlaybackSpeed = 0.8 | 1 | 1.2;
