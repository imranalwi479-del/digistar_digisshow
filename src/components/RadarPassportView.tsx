import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Compass,
  LocateFixed,
  Lock,
  MapPin,
  Navigation,
  Sparkles,
  X,
} from 'lucide-react';
import { ALL_CITIES } from '../data/destinations';
import type { CityData, PassportStamp } from '../types/navora';
import {
  bearingToCardinal,
  calculateBearingDegrees,
  calculateDistanceMeters,
  canClaimCheckpoint,
  formatDistance,
  type Coordinates,
} from '../utils/geo';

interface RadarPassportViewProps {
  stamps: PassportStamp[];
  focusedCityId: string | null;
  onClaimStamp: (city: CityData, viaSimulation: boolean) => PassportStamp;
}

const DEFAULT_FALLBACK_COORDS: Coordinates = { lat: -5.1477, lng: 119.4327 }; // Makassar center baseline

export const RadarPassportView: React.FC<RadarPassportViewProps> = ({
  stamps,
  focusedCityId,
  onClaimStamp,
}) => {
  const [subView, setSubView] = useState<'radar' | 'passport'>('radar');
  const [selectedMissionId, setSelectedMissionId] = useState<string>(
    focusedCityId ?? ALL_CITIES[0].id
  );
  const [userCoords, setUserCoords] = useState<Coordinates>(DEFAULT_FALLBACK_COORDS);
  const [gpsActive, setGpsActive] = useState(false);
  const [gpsNotice, setGpsNotice] = useState<string>(
    'GPS offline siap diaktifkan atau gunakan mode Simulasi Tiba di Lokasi.'
  );
  const [simulatedCityId, setSimulatedCityId] = useState<string | null>(null);
  const [celebrationStamp, setCelebrationStamp] = useState<PassportStamp | null>(null);
  const watchIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (focusedCityId) {
      setSelectedMissionId(focusedCityId);
      setSubView('radar');
    }
  }, [focusedCityId]);

  useEffect(() => {
    return () => {
      if (watchIdRef.current !== null && 'geolocation' in navigator) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, []);

  const stampedMap = useMemo(() => {
    const record: Record<string, PassportStamp> = {};
    for (const stamp of stamps) {
      record[stamp.cityId] = stamp;
    }
    return record;
  }, [stamps]);

  const activeMissionCity = useMemo(
    () => ALL_CITIES.find((c) => c.id === selectedMissionId) ?? ALL_CITIES[0],
    [selectedMissionId]
  );

  const effectiveCoords = useMemo<Coordinates>(() => {
    if (simulatedCityId === activeMissionCity.id) {
      // Simulated arrival right inside the checkpoint radius
      return activeMissionCity.coordinates;
    }
    return userCoords;
  }, [simulatedCityId, activeMissionCity, userCoords]);

  const distanceMeters = useMemo(
    () => calculateDistanceMeters(effectiveCoords, activeMissionCity.coordinates),
    [effectiveCoords, activeMissionCity.coordinates]
  );

  const bearingDeg = useMemo(
    () => calculateBearingDegrees(effectiveCoords, activeMissionCity.coordinates),
    [effectiveCoords, activeMissionCity.coordinates]
  );

  const cardinalLabel = useMemo(() => bearingToCardinal(bearingDeg), [bearingDeg]);

  const isAlreadyClaimed = Boolean(stampedMap[activeMissionCity.id]);
  const isWithinRadius = canClaimCheckpoint(
    distanceMeters,
    activeMissionCity.checkpointMission.radiusMeters
  );
  const canClaimNow = isWithinRadius && !isAlreadyClaimed;

  const handleEnableGps = () => {
    if (!('geolocation' in navigator)) {
      setGpsNotice('Perangkat ini tidak mendukung Geolocation API. Gunakan Simulasi Tiba di Lokasi.');
      return;
    }
    setSimulatedCityId(null);
    setGpsNotice('Meminta izin koordinat satelit GPS (bekerja tanpa paket data)...');

    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
    }

    watchIdRef.current = navigator.geolocation.watchPosition(
      (pos) => {
        setUserCoords({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setGpsActive(true);
        setGpsNotice(
          `Sinyal GPS aktif · Akurasi ±${Math.round(pos.coords.accuracy)} m (Offline GPS)`
        );
      },
      () => {
        setGpsActive(false);
        setGpsNotice(
          'Akses GPS tidak diizinkan atau tidak tersedia di browser ini. Anda tetap dapat menguji penuh dengan tombol Simulasi Tiba di Lokasi.'
        );
      },
      { enableHighAccuracy: true, maximumAge: 10000, timeout: 10000 }
    );
  };

  const handleSimulateArrival = () => {
    setSimulatedCityId(activeMissionCity.id);
    setGpsNotice(
      `Simulasi demo aktif: koordinat perangkat berada di ${activeMissionCity.checkpointMission.landmark}.`
    );
  };

  const handleClaimCheckpoint = () => {
    if (!canClaimNow) return;
    const isSimulated = simulatedCityId === activeMissionCity.id;
    const newStamp = onClaimStamp(activeMissionCity, isSimulated);
    setCelebrationStamp(newStamp);
  };

  return (
    <section aria-labelledby="radar-heading" className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-[#D7DDCE] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#68765A]">
            Radar GPS Offline &amp; Paspor Digital · {stamps.length} / {ALL_CITIES.length} Stempel Terklaim
          </p>
          <h1
            id="radar-heading"
            className="mt-1.5 font-editorial text-3xl font-semibold tracking-tight text-[#263F35] sm:text-4xl text-balance"
          >
            {subView === 'radar' ? 'Radar Destinasi & Checkpoint' : 'Paspor Navora Saya'}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#263F35]/80">
            {subView === 'radar'
              ? 'Lacak arah kompas dan jarak menuju landmark budaya dunia secara offline, lalu klaim stempel emas saat tiba dalam radius destinasi.'
              : 'Arsip stempel petualangan digital Anda yang tersimpan otomatis secara lokal di perangkat.'}
          </p>
        </div>

        <div
          className="inline-flex items-center rounded-xl border border-[#D7DDCE] bg-[#E6EAE0] p-1 self-start lg:self-auto"
          role="tablist"
          aria-label="Tampilan Radar atau Paspor"
        >
          <button
            type="button"
            role="tab"
            aria-selected={subView === 'radar'}
            onClick={() => setSubView('radar')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subView === 'radar'
                ? 'bg-[#263F35] text-[#F3EFE5]'
                : 'text-[#263F35]/80 hover:text-[#263F35]'
            }`}
          >
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            Radar Checkpoint
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={subView === 'passport'}
            onClick={() => setSubView('passport')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              subView === 'passport'
                ? 'bg-[#263F35] text-[#F3EFE5]'
                : 'text-[#263F35]/80 hover:text-[#263F35]'
            }`}
          >
            <Award className="h-3.5 w-3.5" aria-hidden="true" />
            Paspor Navora ({stamps.length})
          </button>
        </div>
      </div>

      {subView === 'radar' ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          {/* Left: Compass Radar Instrument */}
          <div className="lg:col-span-6 rounded-2xl bg-[#263F35] p-6 sm:p-8 text-[#F3EFE5] border border-[#1B2E26]">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#D7DDCE]">
              <span className="font-mono uppercase tracking-wider text-[#B49A67]">
                {activeMissionCity.checkpointMission.stampCode}
              </span>
              <span className="font-mono tabular-nums">
                Radius klaim: {activeMissionCity.checkpointMission.radiusMeters} m
              </span>
            </div>

            <h2 className="mt-2 font-editorial text-2xl font-semibold text-[#F3EFE5]">
              {activeMissionCity.checkpointMission.landmark}
            </h2>
            <p className="mt-1 text-xs text-[#D7DDCE]/85">
              {activeMissionCity.name}, {activeMissionCity.countryName}
            </p>

            {/* Editorial Compass SVG */}
            <div className="my-7 flex justify-center">
              <div className="relative h-64 w-64 sm:h-72 sm:w-72">
                <svg
                  viewBox="0 0 260 260"
                  className="h-full w-full"
                  role="img"
                  aria-label={`Radar kompas menunjuk arah ${cardinalLabel} sejauh ${formatDistance(distanceMeters)}`}
                >
                  {/* Outer brass ring */}
                  <circle cx="130" cy="130" r="122" fill="#1B2E26" stroke="#B49A67" strokeWidth="2.2" />
                  <circle cx="130" cy="130" r="92" fill="none" stroke="#68765A" strokeWidth="1" strokeDasharray="3 5" />
                  <circle cx="130" cy="130" r="58" fill="none" stroke="#68765A" strokeWidth="1" strokeOpacity="0.65" />
                  <circle cx="130" cy="130" r="26" fill={isWithinRadius ? '#B49A67' : 'none'} fillOpacity={isWithinRadius ? '0.25' : '0'} stroke="#B49A67" strokeWidth="1.2" />

                  {/* Crosshair axes */}
                  <line x1="130" y1="22" x2="130" y2="238" stroke="#68765A" strokeWidth="0.7" strokeOpacity="0.5" />
                  <line x1="22" y1="130" x2="238" y2="130" stroke="#68765A" strokeWidth="0.7" strokeOpacity="0.5" />

                  {/* Cardinal labels */}
                  <text x="130" y="34" textAnchor="middle" fill="#B49A67" fontSize="12" fontWeight="600" fontFamily="IBM Plex Mono, monospace">U</text>
                  <text x="228" y="134" textAnchor="middle" fill="#D7DDCE" fontSize="11" fontFamily="IBM Plex Mono, monospace">T</text>
                  <text x="130" y="234" textAnchor="middle" fill="#D7DDCE" fontSize="11" fontFamily="IBM Plex Mono, monospace">S</text>
                  <text x="32" y="134" textAnchor="middle" fill="#D7DDCE" fontSize="11" fontFamily="IBM Plex Mono, monospace">B</text>

                  {/* Rotating Muted Gold Needle */}
                  <g
                    style={{
                      transform: `rotate(${isWithinRadius ? 0 : bearingDeg}deg)`,
                      transformOrigin: '130px 130px',
                      transition: 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    <polygon points="130,36 138,130 130,146 122,130" fill="#B49A67" />
                    <polygon points="130,210 135,130 130,146 125,130" fill="#68765A" />
                    <circle cx="130" cy="48" r="4" fill="#F3EFE5" />
                  </g>

                  {/* Center pin */}
                  <circle cx="130" cy="130" r="8" fill="#F3EFE5" stroke="#263F35" strokeWidth="3" />
                </svg>
              </div>
            </div>

            {/* Live Coordinate & Distance Telemetry Grid */}
            <dl className="grid grid-cols-3 gap-3 border-t border-[#D7DDCE]/20 pt-5 text-center">
              <div>
                <dt className="text-[11px] text-[#D7DDCE]/75">Jarak ke Target</dt>
                <dd
                  className="mt-1 font-mono text-lg font-semibold text-[#B49A67] tabular-nums"
                  data-testid="radar-distance"
                >
                  {formatDistance(distanceMeters)}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-[#D7DDCE]/75">Arah Mata Angin</dt>
                <dd className="mt-1 text-xs sm:text-sm font-semibold text-[#F3EFE5]">
                  {isWithinRadius ? 'Tiba di Titik' : cardinalLabel}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-[#D7DDCE]/75">Koordinat Anda</dt>
                <dd className="mt-1 font-mono text-[11px] text-[#D7DDCE] tabular-nums">
                  {effectiveCoords.lat.toFixed(3)}, {effectiveCoords.lng.toFixed(3)}
                </dd>
              </div>
            </dl>

            <p className="mt-4 text-xs text-[#D7DDCE]/80 leading-relaxed">
              {gpsNotice}
            </p>

            {/* Primary & Secondary Radar Controls */}
            <div className="mt-5 flex flex-col gap-3">
              <button
                type="button"
                disabled={!canClaimNow}
                onClick={handleClaimCheckpoint}
                data-testid="claim-checkpoint-btn"
                className={`w-full inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed ${
                  isAlreadyClaimed
                    ? 'bg-[#68765A]/40 text-[#D7DDCE] border border-[#68765A]'
                    : canClaimNow
                    ? 'bg-[#B49A67] text-[#1B2E26] hover:bg-[#C3AA78]'
                    : 'bg-[#1B2E26] text-[#D7DDCE]/50 border border-[#D7DDCE]/15'
                }`}
              >
                {isAlreadyClaimed ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-[#B49A67]" aria-hidden="true" />
                    Checkpoint Sudah Diklaim di Paspor
                  </>
                ) : canClaimNow ? (
                  <>
                    <Award className="h-4 w-4" aria-hidden="true" />
                    Klaim Checkpoint — {activeMissionCity.checkpointMission.badgeTitle}
                  </>
                ) : (
                  <>
                    <Lock className="h-4 w-4" aria-hidden="true" />
                    Dekati Radius {activeMissionCity.checkpointMission.radiusMeters} m untuk Klaim
                  </>
                )}
              </button>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={handleEnableGps}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D7DDCE]/30 bg-[#1B2E26]/60 px-4 py-2.5 text-xs font-semibold text-[#F3EFE5] hover:bg-[#1B2E26] transition-colors cursor-pointer"
                >
                  <LocateFixed className="h-3.5 w-3.5 text-[#B49A67]" aria-hidden="true" />
                  {gpsActive ? 'Perbarui GPS Offline' : 'Aktifkan GPS Offline'}
                </button>

                <button
                  type="button"
                  onClick={handleSimulateArrival}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#B49A67]/60 bg-[#B49A67]/15 px-4 py-2.5 text-xs font-semibold text-[#F3EFE5] hover:bg-[#B49A67]/25 transition-colors cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#B49A67]" aria-hidden="true" />
                  Simulasi Tiba di Lokasi (Demo Presentasi)
                </button>
              </div>
            </div>
          </div>

          {/* Right: Mission Directory List */}
          <div className="lg:col-span-6 rounded-2xl border border-[#D7DDCE] bg-[#FAF8F3] p-5 sm:p-6">
            <div className="flex items-baseline justify-between border-b border-[#D7DDCE] pb-4">
              <div>
                <h2 className="font-editorial text-xl font-semibold text-[#263F35]">
                  Daftar Misi Destinasi
                </h2>
                <p className="text-xs text-[#68765A]">
                  Pilih target destinasi untuk dikunci pada jarum radar
                </p>
              </div>
              <span className="font-mono text-xs tabular-nums text-[#947B4B] font-semibold">
                {stamps.length}/{ALL_CITIES.length} terbuka
              </span>
            </div>

            <div className="mt-4 space-y-2.5 max-h-[560px] overflow-y-auto pr-1">
              {ALL_CITIES.map((city) => {
                const stamp = stampedMap[city.id];
                const isSelected = city.id === activeMissionCity.id;
                const dist = calculateDistanceMeters(
                  simulatedCityId === city.id ? city.coordinates : userCoords,
                  city.coordinates
                );
                return (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => setSelectedMissionId(city.id)}
                    className={`w-full rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#263F35] bg-[#E6EAE0]'
                        : 'border-[#D7DDCE] bg-[#F3EFE5]/60 hover:border-[#68765A]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs text-[#68765A]">
                          {city.countryName} · {city.checkpointMission.stampCode}
                        </p>
                        <h3 className="mt-0.5 font-editorial text-base font-semibold text-[#263F35]">
                          {city.checkpointMission.title} — {city.name}
                        </h3>
                        <p className="mt-1 text-xs text-[#263F35]/75">
                          {city.checkpointMission.landmark}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        {stamp ? (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#947B4B]">
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Terbuka
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs text-[#68765A]">
                            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                            Terkunci
                          </span>
                        )}
                        <p className="mt-1 font-mono text-[11px] text-[#68765A] tabular-nums">
                          {formatDistance(dist)}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* Paspor Navora Saya */
        <div className="space-y-6" data-testid="passport-book">
          <div className="rounded-2xl bg-[#263F35] p-6 sm:p-8 text-[#F3EFE5] border border-[#B49A67]/40">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono text-xs tracking-widest uppercase text-[#B49A67]">
                  PASPOR PETUALANGAN DIGITAL · #TEMANTERBANGMU
                </p>
                <h2 className="mt-1.5 font-editorial text-2xl sm:text-3xl font-semibold">
                  Buku Stempel Navora
                </h2>
                <p className="mt-1 text-xs text-[#D7DDCE]">
                  Disimpan otomatis di perangkat Anda · Tersedia penuh tanpa koneksi internet
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="font-mono text-3xl font-semibold text-[#B49A67] tabular-nums">
                  {stamps.length} / {ALL_CITIES.length}
                </p>
                <p className="text-xs text-[#D7DDCE]">Lencana Kota Terkumpul</p>
              </div>
            </div>
          </div>

          {stamps.length === 0 ? (
            <div className="rounded-2xl border border-[#D7DDCE] bg-[#FAF8F3] p-10 text-center">
              <Award className="mx-auto h-10 w-10 text-[#B49A67]" aria-hidden="true" />
              <h3 className="mt-3 font-editorial text-xl font-semibold text-[#263F35]">
                Belum Ada Stempel Paspor
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#68765A]">
                Buka tab Radar Checkpoint, pilih kota tujuan, lalu klaim stempel saat tiba di lokasi atau melalui Simulasi Tiba di Lokasi.
              </p>
              <button
                type="button"
                onClick={() => setSubView('radar')}
                className="mt-5 rounded-xl bg-[#263F35] px-5 py-2.5 text-xs font-semibold text-[#F3EFE5] hover:bg-[#1B2E26] transition-colors cursor-pointer"
              >
                Buka Radar Checkpoint
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {stamps.map((stamp) => (
                <article
                  key={stamp.cityId}
                  className="relative overflow-hidden rounded-2xl border border-[#B49A67]/60 bg-[#FAF8F3] p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-[11px] font-semibold tracking-wider text-[#947B4B]">
                        {stamp.stampCode}
                      </p>
                      <h3 className="mt-1 font-editorial text-xl font-semibold text-[#263F35]">
                        {stamp.cityName}
                      </h3>
                      <p className="text-xs text-[#68765A]">{stamp.countryName}</p>
                    </div>
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-[#B49A67] text-[#947B4B]">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  <p className="mt-4 text-sm font-semibold text-[#263F35]">
                    {stamp.badgeTitle}
                  </p>
                  <p className="mt-1 text-xs text-[#263F35]/75 flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#68765A] shrink-0" aria-hidden="true" />
                    <span>{stamp.landmark}</span>
                  </p>

                  <div className="mt-4 border-t border-[#D7DDCE] pt-3 flex items-center justify-between text-[11px] text-[#68765A]">
                    <span>Diklaim {stamp.claimedAt}</span>
                    <span>{stamp.viaSimulation ? 'Mode Simulasi' : 'GPS Langsung'}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Passport Stamp Celebration Modal */}
      {celebrationStamp && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B2E26]/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="stamp-modal-title"
          data-testid="stamp-celebration-modal"
        >
          <div className="relative w-full max-w-md rounded-2xl border border-[#B49A67] bg-[#F3EFE5] p-7 text-center text-[#263F35] shadow-2xl">
            <button
              type="button"
              onClick={() => setCelebrationStamp(null)}
              aria-label="Tutup ucapan stempel paspor"
              className="absolute right-4 top-4 rounded-lg p-1.5 text-[#68765A] hover:bg-[#D7DDCE] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="mx-auto flex h-36 w-36 items-center justify-center rounded-full border-4 border-double border-[#B49A67] bg-[#263F35] text-[#F3EFE5] shadow-lg animate-stamp">
              <div className="px-2 text-center">
                <p className="font-mono text-[10px] tracking-widest text-[#B49A67]">
                  {celebrationStamp.stampCode}
                </p>
                <p className="mt-1 font-editorial text-lg font-bold leading-tight">
                  {celebrationStamp.cityName}
                </p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-widest text-[#D7DDCE]">
                  NAVORA VERIFIED
                </p>
              </div>
            </div>

            <h3
              id="stamp-modal-title"
              className="mt-6 font-editorial text-2xl font-semibold text-[#263F35]"
            >
              Stempel Paspor Terbuka!
            </h3>
            <p className="mt-1.5 text-sm font-semibold text-[#947B4B]">
              {celebrationStamp.badgeTitle}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#263F35]/80">
              Lencana untuk <strong>{celebrationStamp.landmark}</strong> telah dicap dan disimpan otomatis ke Paspor Navora Saya.
            </p>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  setCelebrationStamp(null);
                  setSubView('passport');
                }}
                className="flex-1 rounded-xl bg-[#263F35] py-2.5 text-xs font-semibold text-[#F3EFE5] hover:bg-[#1B2E26] transition-colors cursor-pointer"
              >
                Lihat Paspor Navora Saya
              </button>
              <button
                type="button"
                onClick={() => setCelebrationStamp(null)}
                className="flex-1 rounded-xl border border-[#D7DDCE] bg-[#FAF8F3] py-2.5 text-xs font-semibold text-[#263F35] hover:bg-[#D7DDCE]/60 transition-colors cursor-pointer"
              >
                Lanjut Eksplorasi
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
