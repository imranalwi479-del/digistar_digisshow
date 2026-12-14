export interface Coordinates {
  lat: number;
  lng: number;
}

const EARTH_RADIUS_METERS = 6371000;

function toRadians(deg: number): number {
  return (deg * Math.PI) / 180;
}

function toDegrees(rad: number): number {
  return (rad * 180) / Math.PI;
}

/**
 * Calculates great-circle distance in meters using the Haversine formula.
 */
export function calculateDistanceMeters(from: Coordinates, to: Coordinates): number {
  const dLat = toRadians(to.lat - from.lat);
  const dLng = toRadians(to.lng - from.lng);
  const lat1 = toRadians(from.lat);
  const lat2 = toRadians(to.lat);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(EARTH_RADIUS_METERS * c);
}

/**
 * Calculates initial compass bearing (0-359 degrees) from `from` to `to`.
 */
export function calculateBearingDegrees(from: Coordinates, to: Coordinates): number {
  const lat1 = toRadians(from.lat);
  const lat2 = toRadians(to.lat);
  const dLng = toRadians(to.lng - from.lng);

  const y = Math.sin(dLng) * Math.cos(lat2);
  const x =
    Math.cos(lat1) * Math.sin(lat2) -
    Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);

  const rawDeg = toDegrees(Math.atan2(y, x));
  return Math.round((rawDeg + 360) % 360);
}

const COMPASS_LABELS = [
  'Utara (N)',
  'Timur Laut (NE)',
  'Timur (E)',
  'Tenggara (SE)',
  'Selatan (S)',
  'Barat Daya (SW)',
  'Barat (W)',
  'Barat Laut (NW)',
] as const;

export function bearingToCardinal(bearingDeg: number): string {
  const normalized = ((bearingDeg % 360) + 360) % 360;
  const index = Math.round(normalized / 45) % 8;
  return COMPASS_LABELS[index];
}

export function formatDistance(meters: number): string {
  if (meters < 1000) {
    return `${meters} m`;
  }
  if (meters < 10000) {
    return `${(meters / 1000).toFixed(2)} km`;
  }
  return `${Math.round(meters / 1000).toLocaleString('id-ID')} km`;
}

export function canClaimCheckpoint(distanceMeters: number, radiusMeters: number): boolean {
  return distanceMeters <= radiusMeters;
}

export function formatCityLocalTime(timeZone: string, date: Date = new Date()): {
  time: string;
  dateLabel: string;
} {
  try {
    const time = new Intl.DateTimeFormat('id-ID', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(date);

    const dateLabel = new Intl.DateTimeFormat('id-ID', {
      timeZone,
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    }).format(date);

    return { time, dateLabel };
  } catch {
    return {
      time: date.toTimeString().slice(0, 8),
      dateLabel: date.toDateString(),
    };
  }
}
