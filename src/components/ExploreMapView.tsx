import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  ArrowLeft,
  Award,
  Compass,
  MapPin,
  Navigation,
} from 'lucide-react';
import { ALL_CITIES, COUNTRIES_DATA } from '../data/destinations';
import type { CityData, CountryData, PassportStamp } from '../types/navora';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

interface ExploreMapViewProps {
  stamps: PassportStamp[];
  selectedCountry: CountryData | null;
  selectedCity: CityData | null;
  onSelectCountry: (country: CountryData | null) => void;
  onSelectCity: (city: CityData) => void;
}

const WORLD_CENTER = { lat: 23, lng: 63 };
const WORLD_ZOOM = 2.5;
const CITY_ZOOM = 10;

const OSM_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors';

const mapToggleClass = (active: boolean) =>
  `rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 ${
    active ? 'bg-[#263F35] text-[#F3EFE5]' : 'text-[#263F35]/75 hover:text-[#263F35]'
  }`;

interface AtlasCanvasProps {
  selectedCountry: CountryData | null;
  selectedCity: CityData | null;
  stampedCityIds: Set<string>;
  onSelectCountry: (country: CountryData) => void;
  onSelectCity: (city: CityData) => void;
}

const PIN_HEIGHT = 46;
// The chip width grows with the label. The wrapper needs a real box, because
// Leaflet uses the icon box as the click target.
const pinWidth = (label: string, extra: number) => Math.round(44 + label.length * 7.4 + extra);

const pinIcon = (
  label: string,
  variant: 'country' | 'city',
  options: { meta?: string; selected?: boolean } = {}
) => {
  const extra = variant === 'country' ? 26 : options.meta ? 60 : 14;
  const width = pinWidth(label, extra);
  const classes = ['navora-pin', `navora-pin--${variant}`, options.selected ? 'navora-pin--selected' : '']
    .filter(Boolean)
    .join(' ');

  return L.divIcon({
    className: 'navora-pin-wrapper',
    iconSize: [width, PIN_HEIGHT],
    iconAnchor: [width / 2, PIN_HEIGHT],
    html: `<div class="${classes}">
        <span class="navora-pin__chip">
          <span class="navora-pin__dot" aria-hidden="true"></span>
          <span class="navora-pin__name">${label}</span>
          ${options.meta ? `<span class="navora-pin__meta">${options.meta}</span>` : ''}
        </span>
        <span class="navora-pin__stem"></span>
      </div>`,
  });
};

/**
 * Online map. Leaflet with OpenStreetMap tiles: no API key, no billing.
 */
const OnlineAtlasMap: React.FC<AtlasCanvasProps> = ({
  selectedCountry,
  selectedCity,
  stampedCityIds,
  onSelectCountry,
  onSelectCity,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.LayerGroup | null>(null);
  const handlersRef = useRef({ onSelectCountry, onSelectCity });

  useEffect(() => {
    handlersRef.current = { onSelectCountry, onSelectCity };
  }, [onSelectCountry, onSelectCity]);

  // Create the map once.
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [WORLD_CENTER.lat, WORLD_CENTER.lng],
      zoom: WORLD_ZOOM,
      zoomSnap: 0.5,
      minZoom: 2,
      maxZoom: 18,
      worldCopyJump: true,
      scrollWheelZoom: true,
      zoomControl: false,
    });

    L.control.zoom({ position: 'topright' }).addTo(map);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: OSM_ATTRIBUTION,
    }).addTo(map);

    markersRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    const resizeObserver = new ResizeObserver(() => map.invalidateSize());
    resizeObserver.observe(containerRef.current);

    return () => {
      resizeObserver.disconnect();
      map.remove();
      mapRef.current = null;
      markersRef.current = null;
    };
  }, []);

  // Zoom and pan when the selection changes.
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const center: [number, number] = selectedCity
      ? [selectedCity.coordinates.lat, selectedCity.coordinates.lng]
      : selectedCountry
        ? [selectedCountry.coordinates.lat, selectedCountry.coordinates.lng]
        : [WORLD_CENTER.lat, WORLD_CENTER.lng];
    const zoom = selectedCity ? CITY_ZOOM : selectedCountry ? selectedCountry.zoom : WORLD_ZOOM;
    map.flyTo(center, zoom, { duration: 0.8 });
  }, [selectedCountry, selectedCity]);

  // Draw the country pins, or the city pins of the selected country.
  useEffect(() => {
    const layer = markersRef.current;
    if (!layer) return;
    layer.clearLayers();

    if (!selectedCountry) {
      COUNTRIES_DATA.forEach((country) => {
        L.marker([country.coordinates.lat, country.coordinates.lng], {
          icon: pinIcon(country.name, 'country', { meta: String(country.cities.length) }),
          title: `${country.name} (${country.cities.length} kota)`,
          riseOnHover: true,
        })
          .addTo(layer)
          .on('click', () => handlersRef.current.onSelectCountry(country));
      });
      return;
    }

    selectedCountry.cities.forEach((city) => {
      L.marker([city.coordinates.lat, city.coordinates.lng], {
        icon: pinIcon(city.name, 'city', {
          meta: stampedCityIds.has(city.id) ? 'stempel' : undefined,
          selected: selectedCity?.id === city.id,
        }),
        title: `${city.name} — ${city.nickname}`,
        riseOnHover: true,
      })
        .addTo(layer)
        .on('click', () => handlersRef.current.onSelectCity(city));
    });
  }, [selectedCountry, selectedCity, stampedCityIds]);

  return (
    <div
      ref={containerRef}
      className="h-full w-full"
      data-testid="leaflet-osm-map"
      aria-label="Peta interaktif OpenStreetMap"
    />
  );
};

/**
 * Interactive offline cartographic atlas rendered when Airplane Mode is active
 * or if the user toggles offline atlas mode.
 */
const OfflineAtlasCanvas: React.FC<AtlasCanvasProps> = ({
  selectedCountry,
  selectedCity,
  stampedCityIds,
  onSelectCountry,
  onSelectCity,
}) => {
  const projectPoint = (lat: number, lng: number) => {
    if (!selectedCountry) {
      // Equirectangular projection framed across Atlantic -> East Asia & Australia (-20..155 lng, -18..62 lat)
      const x = ((lng - -20) / (155 - -20)) * 100;
      const y = ((62 - lat) / (62 - -18)) * 100;
      return {
        x: Math.min(92, Math.max(8, x)),
        y: Math.min(90, Math.max(10, y)),
      };
    }

    const lats = selectedCountry.cities.map((c) => c.coordinates.lat);
    const lngs = selectedCountry.cities.map((c) => c.coordinates.lng);
    const minLat = Math.min(...lats) - 3.5;
    const maxLat = Math.max(...lats) + 3.5;
    const minLng = Math.min(...lngs) - 4.5;
    const maxLng = Math.max(...lngs) + 4.5;

    const x = ((lng - minLng) / Math.max(1, maxLng - minLng)) * 100;
    const y = ((maxLat - lat) / Math.max(1, maxLat - minLat)) * 100;
    return {
      x: Math.min(86, Math.max(14, x)),
      y: Math.min(84, Math.max(16, y)),
    };
  };

  return (
    <div
      className="relative h-full w-full overflow-hidden bg-[#263F35] text-[#F3EFE5]"
      data-testid="offline-atlas-canvas"
    >
      {/* Subtle cartographic latitude/longitude graticule */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        viewBox="0 0 1000 600"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {[100, 200, 300, 400, 500].map((y) => (
          <line key={`h-${y}`} x1="0" y1={y} x2="1000" y2={y} stroke="#D7DDCE" strokeWidth="0.7" strokeDasharray="4 6" />
        ))}
        {[125, 250, 375, 500, 625, 750, 875].map((x) => (
          <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="600" stroke="#D7DDCE" strokeWidth="0.7" strokeDasharray="4 6" />
        ))}
        {/* Abstract landmasses silhouette for warm editorial atlas atmosphere */}
        {!selectedCountry && (
          <g fill="#68765A" fillOpacity="0.32" stroke="#B49A67" strokeOpacity="0.28" strokeWidth="1">
            <path d="M90,120 Q165,85 240,125 L265,180 Q215,210 155,190 L110,165 Z" />
            <path d="M125,215 Q205,210 275,260 L255,410 Q180,435 135,345 Z" />
            <path d="M285,115 Q470,70 675,120 L765,195 Q710,275 565,280 L380,255 L295,195 Z" />
            <path d="M625,355 Q720,335 815,375 L790,425 Q700,435 615,395 Z" />
            <path d="M845,170 Q885,155 905,205 L880,255 Q845,235 845,170 Z" />
          </g>
        )}
      </svg>

      {/* Bottom left atlas caption */}
      <div className="pointer-events-none absolute left-5 bottom-4 z-10">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[#B49A67]">
          {selectedCountry ? `Atlas Wilayah · ${selectedCountry.name}` : 'Atlas Eksplorasi Offline · Dunia'}
        </p>
        <p className="mt-1 text-xs text-[#D7DDCE]/85">
          {selectedCountry
            ? 'Pilih titik kota untuk membuka panduan budaya, audio bahasa, dan zona waktu.'
            : 'Pilih negara untuk zoom-in dan melihat daftar kota ikonik.'}
        </p>
      </div>

      {/* Pins */}
      {!selectedCountry
        ? COUNTRIES_DATA.map((country) => {
            const pt = projectPoint(country.coordinates.lat, country.coordinates.lng);
            return (
              <button
                key={country.id}
                type="button"
                onClick={() => onSelectCountry(country)}
                style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer focus-visible:outline-none"
                aria-label={`Jelajahi negara ${country.name}`}
              >
                <span className="flex items-center gap-1.5 rounded-lg border border-[#B49A67] bg-[#F3EFE5] px-2.5 py-1.5 text-xs font-semibold text-[#263F35] shadow-md transition-transform group-hover:scale-105 group-focus-visible:ring-2 group-focus-visible:ring-[#B49A67] whitespace-nowrap">
                  <MapPin className="h-3.5 w-3.5 text-[#68765A]" aria-hidden="true" />
                  {country.name}
                  <span className="font-mono text-[10px] text-[#68765A]">{country.cities.length}</span>
                </span>
                <span className="mt-1 h-2.5 w-2.5 rounded-full border-2 border-[#F3EFE5] bg-[#B49A67]" />
              </button>
            );
          })
        : selectedCountry.cities.map((city) => {
            const pt = projectPoint(city.coordinates.lat, city.coordinates.lng);
            const isStamped = stampedCityIds.has(city.id);
            const isSelected = selectedCity?.id === city.id;
            return (
              <button
                key={city.id}
                type="button"
                onClick={() => onSelectCity(city)}
                style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer focus-visible:outline-none"
                aria-label={`Buka panduan kota ${city.name}`}
              >
                <span
                  className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold shadow-lg transition-transform group-hover:scale-105 whitespace-nowrap ${
                    isSelected
                      ? 'border-[#F3EFE5] bg-[#B49A67] text-[#1B2E26]'
                      : 'border-[#B49A67] bg-[#F3EFE5] text-[#263F35]'
                  }`}
                >
                  {isStamped ? (
                    <Award className="h-3.5 w-3.5 text-[#947B4B]" aria-hidden="true" />
                  ) : (
                    <Compass className="h-3.5 w-3.5 text-[#68765A]" aria-hidden="true" />
                  )}
                  {city.name}
                </span>
                <span className="mt-1.5 font-mono text-[10px] text-[#D7DDCE] bg-[#1B2E26]/80 px-1.5 py-0.5 rounded">
                  {city.coordinates.lat.toFixed(2)}, {city.coordinates.lng.toFixed(2)}
                </span>
              </button>
            );
          })}
    </div>
  );
};

export const ExploreMapView: React.FC<ExploreMapViewProps> = ({
  stamps,
  selectedCountry,
  selectedCity,
  onSelectCountry,
  onSelectCity,
}) => {
  const isOnline = useOnlineStatus();
  const [preferOfflineAtlas, setPreferOfflineAtlas] = useState(false);

  const stampedCityIds = useMemo(
    () => new Set(stamps.map((s) => s.cityId)),
    [stamps]
  );

  const canRenderOnlineMap = isOnline && !preferOfflineAtlas;

  return (
    <section aria-labelledby="explore-heading" className="space-y-6">
      {/* Editorial Section Header */}
      <div className="flex flex-col gap-4 border-b border-[#D7DDCE] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#68765A]">
            Peta Eksplorasi Bertingkat · {COUNTRIES_DATA.length} Negara · {ALL_CITIES.length} Kota Ikonik
          </p>
          <h1
            id="explore-heading"
            className="mt-1.5 font-editorial text-3xl font-semibold tracking-tight text-[#263F35] sm:text-4xl text-balance"
          >
            {selectedCountry
              ? `Menjelajahi ${selectedCountry.name}`
              : 'Atlas Budaya & Kota Dunia'}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#263F35]/80">
            {selectedCountry
              ? selectedCountry.tagline
              : 'Klik pin negara pada peta atau direktori di samping untuk zoom-in ke kota tujuan, mendengarkan kosakata lokal, dan memeriksa zona waktu terkini.'}
          </p>
        </div>

        {/* Map Engine Toggle & Breadcrumb Control */}
        <div className="flex flex-wrap items-center gap-3">
          {selectedCountry && (
            <button
              type="button"
              onClick={() => onSelectCountry(null)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#263F35]/20 bg-[#FAF8F3] px-3.5 py-2 text-xs font-semibold text-[#263F35] hover:bg-[#D7DDCE]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Kembali ke Peta Dunia
            </button>
          )}

          <div
            className="inline-flex items-center rounded-lg border border-[#D7DDCE] bg-[#E6EAE0] p-1"
            role="group"
            aria-label="Mode tampilan peta"
          >
            <button
              type="button"
              onClick={() => setPreferOfflineAtlas(false)}
              disabled={!isOnline}
              className={mapToggleClass(canRenderOnlineMap)}
            >
              Peta Online
            </button>
            <button
              type="button"
              onClick={() => setPreferOfflineAtlas(true)}
              className={mapToggleClass(!canRenderOnlineMap)}
            >
              Atlas Offline
            </button>
          </div>
        </div>
      </div>

      {/* Main 2-Column Editorial Split: Interactive Map (Dominant Anchor) + Directory Rail */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
        {/* Map Canvas — Explicit height for CF2 compliance */}
        <div className="lg:col-span-8 flex flex-col">
          <div className="relative h-[430px] sm:h-[520px] lg:h-[580px] w-full overflow-hidden rounded-2xl border border-[#D7DDCE] bg-[#263F35]">
            {canRenderOnlineMap ? (
              <OnlineAtlasMap
                selectedCountry={selectedCountry}
                selectedCity={selectedCity}
                stampedCityIds={stampedCityIds}
                onSelectCountry={onSelectCountry}
                onSelectCity={onSelectCity}
              />
            ) : (
              <OfflineAtlasCanvas
                selectedCountry={selectedCountry}
                selectedCity={selectedCity}
                stampedCityIds={stampedCityIds}
                onSelectCountry={onSelectCountry}
                onSelectCity={onSelectCity}
              />
            )}

            {/* Quiet top-left map overlay breadcrumb */}
            <div className="pointer-events-none absolute top-3 left-3 z-10 rounded-lg border border-[#D7DDCE]/80 bg-[#F3EFE5]/95 px-3 py-1.5 text-xs text-[#263F35] shadow-xs">
              <span className="font-medium">Level: </span>
              <span>{selectedCountry ? `Dunia / ${selectedCountry.name}` : 'Dunia (Pilih Negara)'}</span>
            </div>
          </div>
        </div>

        {/* Right Editorial Directory Rail */}
        <aside
          aria-label="Direktori negara dan kota"
          className="lg:col-span-4 flex flex-col rounded-2xl border border-[#D7DDCE] bg-[#FAF8F3] p-5"
        >
          {!selectedCountry ? (
            <>
              <div className="flex items-center justify-between border-b border-[#D7DDCE] pb-3.5">
                <div>
                  <h2 className="font-editorial text-xl font-semibold text-[#263F35]">
                    Destinasi Pilihan
                  </h2>
                  <p className="text-xs text-[#68765A]">
                    Pilih negara untuk masuk ke level kota
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-[#68765A]">
                  {COUNTRIES_DATA.length} negara
                </span>
              </div>

              <div className="mt-4 flex-1 space-y-2.5 overflow-y-auto pr-1 max-h-[470px]">
                {COUNTRIES_DATA.map((country) => {
                  const stampedCount = country.cities.filter((c) =>
                    stampedCityIds.has(c.id)
                  ).length;
                  return (
                    <button
                      key={country.id}
                      type="button"
                      onClick={() => onSelectCountry(country)}
                      className="w-full rounded-xl border border-[#D7DDCE] bg-[#F3EFE5]/70 p-3.5 text-left transition-colors hover:border-[#68765A] hover:bg-[#E6EAE0]/70 cursor-pointer"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-editorial text-lg font-semibold text-[#263F35]">
                          {country.name}
                        </span>
                        <span className="font-mono text-[11px] text-[#68765A] tabular-nums">
                          {country.isoCode} · {country.cities.length} kota
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#263F35]/75 line-clamp-2">
                        {country.cities.map((c) => c.name).join(', ')}
                      </p>
                      <div className="mt-2 flex items-center justify-between text-[11px] text-[#68765A]">
                        <span>{country.region}</span>
                        {stampedCount > 0 && (
                          <span className="font-medium text-[#947B4B]">
                            {stampedCount}/{country.cities.length} stempel paspor
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <div className="border-b border-[#D7DDCE] pb-3.5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-[#68765A]">
                    {selectedCountry.region} · {selectedCountry.nativeName}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectCountry(null)}
                    className="text-xs font-semibold text-[#68765A] underline underline-offset-4 hover:text-[#263F35] cursor-pointer"
                  >
                    Semua Negara
                  </button>
                </div>
                <h2 className="mt-1 font-editorial text-2xl font-semibold text-[#263F35]">
                  Kota di {selectedCountry.name}
                </h2>
              </div>

              <div className="mt-4 flex-1 space-y-3 overflow-y-auto pr-1">
                {selectedCountry.cities.map((city) => {
                  const isStamped = stampedCityIds.has(city.id);
                  const isSelected = selectedCity?.id === city.id;
                  return (
                    <button
                      key={city.id}
                      type="button"
                      onClick={() => onSelectCity(city)}
                      className={`w-full rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[#263F35] bg-[#263F35] text-[#F3EFE5]'
                          : 'border-[#D7DDCE] bg-[#F3EFE5]/80 text-[#263F35] hover:border-[#68765A] hover:bg-[#E6EAE0]/70'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-editorial text-lg font-semibold">
                            {city.name}
                          </h3>
                          <p
                            className={`text-xs mt-0.5 ${
                              isSelected ? 'text-[#D7DDCE]' : 'text-[#68765A]'
                            }`}
                          >
                            {city.nickname}
                          </p>
                        </div>
                        {isStamped ? (
                          <span
                            className={`inline-flex items-center gap-1 text-[11px] font-semibold shrink-0 ${
                              isSelected ? 'text-[#B49A67]' : 'text-[#947B4B]'
                            }`}
                          >
                            <Award className="h-3.5 w-3.5" aria-hidden="true" />
                            Terklaim
                          </span>
                        ) : (
                          <Navigation
                            className={`h-4 w-4 shrink-0 ${
                              isSelected ? 'text-[#B49A67]' : 'text-[#68765A]'
                            }`}
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <p
                        className={`mt-2.5 text-xs leading-relaxed ${
                          isSelected ? 'text-[#F3EFE5]/85' : 'text-[#263F35]/75'
                        }`}
                      >
                        {city.summary}
                      </p>
                      <div
                        className={`mt-3 flex items-center gap-2 text-[11px] font-mono tabular-nums ${
                          isSelected ? 'text-[#B49A67]' : 'text-[#68765A]'
                        }`}
                      >
                        <span>{city.currency.code}</span>
                        <span aria-hidden="true">·</span>
                        <span>{city.phrases.length} frasa audio</span>
                        <span aria-hidden="true">·</span>
                        <span>Buka panduan →</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </aside>
      </div>
    </section>
  );
};
