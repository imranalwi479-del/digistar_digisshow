export type AppTab = 'explore' | 'lingua' | 'radar' | 'journal' | 'checklist';

export interface CityPhrase {
  id: string;
  meaningId: string;
  localText: string;
  phonetic: string;
  speechLang: string;
  context: string;
}

export interface CityData {
  id: string;
  countryId: string;
  countryName: string;
  name: string;
  nickname: string;
  coordinates: { lat: number; lng: number };
  heroImage?: string;
  summary: string;
  history: string;
  geographyAndArchitecture: string;
  funFacts: string[];
  culinary: Array<{ name: string; note: string }>;
  etiquette: string[];
  phrases: CityPhrase[];
  climate: {
    seasonNote: string;
    avgTempC: string;
    bestTime: string;
    humidityNote: string;
  };
  currency: {
    code: string;
    symbol: string;
    name: string;
    idrEstimate: string;
  };
  timeZone: string;
  checkpointMission: {
    title: string;
    landmark: string;
    radiusMeters: number;
    stampCode: string;
    badgeTitle: string;
    description: string;
  };
}

export interface CountryData {
  id: string;
  name: string;
  nativeName: string;
  region: string;
  isoCode: string;
  coordinates: { lat: number; lng: number };
  zoom: number;
  tagline: string;
  cities: CityData[];
}

export type LinguaLanguageCode = 'id' | 'en' | 'ja' | 'ar' | 'tr' | 'ko' | 'fr';

export type LinguaCategory =
  | 'Bandara & Imigrasi'
  | 'Transportasi'
  | 'Restoran & Makanan Halal'
  | 'Belanja & Tawar-menawar'
  | 'Darurat Medis';

export interface LinguaTranslation {
  text: string;
  phonetic: string;
}

export interface LinguaEntry {
  id: string;
  category: LinguaCategory;
  translations: Record<LinguaLanguageCode, LinguaTranslation>;
}

export interface PassportStamp {
  cityId: string;
  cityName: string;
  countryName: string;
  stampCode: string;
  badgeTitle: string;
  landmark: string;
  claimedAt: string;
  viaSimulation: boolean;
}

export type JournalCategory = 'Hidden Gem' | 'Tips Rute' | 'Kuliner Lokal' | 'Refleksi Budaya';

export interface JournalEntry {
  id: string;
  title: string;
  author: string;
  location: string;
  country: string;
  category: JournalCategory;
  costEstimate: string;
  story: string;
  routeTip: string;
  image?: string;
  createdAt: string;
  likes: number;
  likedByMe?: boolean;
  hashtags: string[];
}

export type ChecklistCategoryId = 'documents' | 'cabin' | 'health' | 'airport';

export interface ChecklistItem {
  id: string;
  categoryId: ChecklistCategoryId;
  title: string;
  detail: string;
  checked: boolean;
  isCustom?: boolean;
}
