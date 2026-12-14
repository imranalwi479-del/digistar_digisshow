import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Clock,
  CloudSun,
  Compass,
  Coins,
  Utensils,
  Volume2,
  X,
} from 'lucide-react';
import type { CityData } from '../types/navora';
import { formatCityLocalTime } from '../utils/geo';
import { speakText } from '../utils/speech';

interface CityExplorationDrawerProps {
  city: CityData | null;
  isStamped: boolean;
  onClose: () => void;
  onOpenRadarForCity: (city: CityData) => void;
}

type CityTabId = 'facts' | 'culture' | 'conditions';

export const CityExplorationDrawer: React.FC<CityExplorationDrawerProps> = ({
  city,
  isStamped,
  onClose,
  onOpenRadarForCity,
}) => {
  const [activeTab, setActiveTab] = useState<CityTabId>('facts');
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [now, setNow] = useState<Date>(() => new Date());
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setActiveTab('facts');
    setImgFailed(false);
    setSpeakingId(null);
  }, [city?.id]);

  useEffect(() => {
    if (!city) return;
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, [city]);

  useEffect(() => {
    if (!city) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [city, onClose]);

  if (!city) return null;

  const localTime = formatCityLocalTime(city.timeZone, now);

  const handleSpeak = (phraseId: string, text: string, lang: string) => {
    setSpeakingId(phraseId);
    speakText(text, lang, () => {
      setSpeakingId((current) => (current === phraseId ? null : current));
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1B2E26]/65"
      role="dialog"
      aria-modal="true"
      aria-labelledby="city-drawer-title"
      onClick={onClose}
    >
      <div
        className="relative flex h-full w-full max-w-2xl flex-col bg-[#F3EFE5] text-[#263F35] shadow-2xl border-l border-[#D7DDCE]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Editorial Hero Header */}
        <div className="relative h-48 sm:h-56 w-full shrink-0 overflow-hidden bg-[#263F35]">
          {city.heroImage && !imgFailed ? (
            <img
              src={city.heroImage}
              alt={`Pemandangan editorial ${city.name}, ${city.countryName}`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#263F35] via-[#345044] to-[#68765A] p-6">
              <Compass className="h-20 w-20 text-[#B49A67]/30" aria-hidden="true" />
            </div>
          )}

          {/* Measured contrast scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1B2E26]/90 via-[#1B2E26]/40 to-transparent" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel eksplorasi kota"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#1B2E26]/75 text-[#F3EFE5] hover:bg-[#1B2E26] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="absolute bottom-4 left-6 right-6 text-[#F3EFE5]">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#D7DDCE]">
              <span>{city.countryName}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {city.coordinates.lat.toFixed(3)}, {city.coordinates.lng.toFixed(3)}
              </span>
              {isStamped && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#B49A67]">Stempel Paspor Terklaim</span>
                </>
              )}
            </div>
            <h2
              id="city-drawer-title"
              className="mt-1 font-editorial text-2xl sm:text-3xl font-semibold tracking-tight"
            >
              {city.name}
            </h2>
            <p className="text-xs sm:text-sm text-[#F3EFE5]/85 italic font-editorial">
              {city.nickname}
            </p>
          </div>
        </div>

        {/* 3 Structured Tabs */}
        <div
          role="tablist"
          aria-label="Informasi kota"
          className="grid grid-cols-3 border-b border-[#D7DDCE] bg-[#FAF8F3] px-4 pt-2 shrink-0"
        >
          {(
            [
              { id: 'facts', label: 'Fakta Menarik' },
              { id: 'culture', label: 'Budaya & Audio' },
              { id: 'conditions', label: 'Kondisi Terkini' },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`border-b-2 px-2 py-3 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'border-[#263F35] text-[#263F35]'
                    : 'border-transparent text-[#68765A] hover:text-[#263F35]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Scrollable Tab Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {activeTab === 'facts' && (
            <div role="tabpanel" className="space-y-6">
              <p className="text-base leading-relaxed text-[#263F35] font-medium">
                {city.summary}
              </p>

              <div className="space-y-2 border-t border-[#D7DDCE] pt-5">
                <h3 className="flex items-center gap-2 font-editorial text-lg font-semibold text-[#263F35]">
                  <BookOpen className="h-4 w-4 text-[#68765A]" aria-hidden="true" />
                  Sejarah Singkat
                </h3>
                <p className="text-sm leading-relaxed text-[#263F35]/85">
                  {city.history}
                </p>
              </div>

              <div className="space-y-2 border-t border-[#D7DDCE] pt-5">
                <h3 className="font-editorial text-lg font-semibold text-[#263F35]">
                  Geografi &amp; Arsitektur Khas
                </h3>
                <p className="text-sm leading-relaxed text-[#263F35]/85">
                  {city.geographyAndArchitecture}
                </p>
              </div>

              <div className="space-y-3 border-t border-[#D7DDCE] pt-5">
                <h3 className="font-editorial text-lg font-semibold text-[#263F35]">
                  Catatan Penting Traveler
                </h3>
                <ul className="space-y-2.5">
                  {city.funFacts.map((fact, idx) => (
                    <li
                      key={idx}
                      className="flex gap-3 text-sm leading-relaxed text-[#263F35]/85"
                    >
                      <span className="font-mono text-xs font-semibold text-[#B49A67] pt-0.5 tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'culture' && (
            <div role="tabpanel" className="space-y-7">
              {/* Kuliner Ikonik */}
              <div>
                <h3 className="flex items-center gap-2 font-editorial text-lg font-semibold text-[#263F35]">
                  <Utensils className="h-4 w-4 text-[#68765A]" aria-hidden="true" />
                  Kuliner Ikonik Wajib Coba
                </h3>
                <div className="mt-3 divide-y divide-[#D7DDCE] rounded-xl border border-[#D7DDCE] bg-[#FAF8F3]">
                  {city.culinary.map((item) => (
                    <div key={item.name} className="p-4">
                      <p className="text-sm font-semibold text-[#263F35]">{item.name}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#263F35]/80">
                        {item.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Etika & Tradisi */}
              <div className="border-t border-[#D7DDCE] pt-5">
                <h3 className="font-editorial text-lg font-semibold text-[#263F35]">
                  Etika &amp; Tradisi Lokal
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {city.etiquette.map((rule, idx) => (
                    <li
                      key={idx}
                      className="flex gap-3 text-sm leading-relaxed text-[#263F35]/85"
                    >
                      <span className="font-mono text-xs text-[#68765A] pt-0.5">•</span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Kosakata Audio Web Speech API */}
              <div className="border-t border-[#D7DDCE] pt-5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-editorial text-lg font-semibold text-[#263F35]">
                    Kosakata Dasar &amp; Audio Pelafalan
                  </h3>
                  <span className="text-xs text-[#68765A]">
                    {city.phrases.length} frasa offline
                  </span>
                </div>
                <div className="mt-3 space-y-2.5">
                  {city.phrases.map((phrase) => {
                    const isPlaying = speakingId === phrase.id;
                    return (
                      <div
                        key={phrase.id}
                        className="flex items-center justify-between gap-4 rounded-xl border border-[#D7DDCE] bg-[#FAF8F3] p-4"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-[#68765A]">
                            {phrase.meaningId} · {phrase.context}
                          </p>
                          <p className="mt-1 font-editorial text-lg font-semibold text-[#263F35]">
                            {phrase.localText}
                          </p>
                          <p className="mt-0.5 font-mono text-xs text-[#947B4B]">
                            /{phrase.phonetic}/
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleSpeak(phrase.id, phrase.localText, phrase.speechLang)
                          }
                          aria-label={`Putar pengucapan ${phrase.meaningId}`}
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors cursor-pointer ${
                            isPlaying
                              ? 'bg-[#B49A67] text-[#1B2E26]'
                              : 'bg-[#263F35] text-[#F3EFE5] hover:bg-[#1B2E26]'
                          }`}
                        >
                          <Volume2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'conditions' && (
            <div role="tabpanel" className="space-y-5">
              {/* Real-time Local Clock */}
              <div className="rounded-2xl bg-[#263F35] p-5 text-[#F3EFE5]">
                <div className="flex items-center justify-between text-xs text-[#D7DDCE]">
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#B49A67]" aria-hidden="true" />
                    Waktu Lokal Real-Time
                  </span>
                  <span className="font-mono">{city.timeZone}</span>
                </div>
                <p
                  className="mt-3 font-mono text-4xl font-medium tracking-tight tabular-nums text-[#F3EFE5]"
                  data-testid="city-local-clock"
                >
                  {localTime.time}
                </p>
                <p className="mt-1 text-xs text-[#B49A67]">{localTime.dateLabel}</p>
              </div>

              {/* Iklim & Cuaca */}
              <div className="rounded-xl border border-[#D7DDCE] bg-[#FAF8F3] p-5 space-y-3">
                <div className="flex items-center gap-2">
                  <CloudSun className="h-4 w-4 text-[#68765A]" aria-hidden="true" />
                  <h3 className="font-editorial text-lg font-semibold text-[#263F35]">
                    Iklim &amp; Cuaca Rata-Rata
                  </h3>
                </div>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1 text-sm">
                  <div>
                    <dt className="text-xs text-[#68765A]">Rentang Suhu</dt>
                    <dd className="mt-0.5 font-semibold text-[#263F35] tabular-nums">
                      {city.climate.avgTempC}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#68765A]">Waktu Terbaik Berkunjung</dt>
                    <dd className="mt-0.5 font-semibold text-[#263F35]">
                      {city.climate.bestTime}
                    </dd>
                  </div>
                </dl>
                <p className="text-xs leading-relaxed text-[#263F35]/80 border-t border-[#D7DDCE] pt-3">
                  {city.climate.seasonNote} {city.climate.humidityNote}
                </p>
              </div>

              {/* Mata Uang & Estimasi Kurs */}
              <div className="rounded-xl border border-[#D7DDCE] bg-[#FAF8F3] p-5 space-y-2.5">
                <div className="flex items-center gap-2">
                  <Coins className="h-4 w-4 text-[#68765A]" aria-hidden="true" />
                  <h3 className="font-editorial text-lg font-semibold text-[#263F35]">
                    Mata Uang &amp; Estimasi Kurs
                  </h3>
                </div>
                <div className="flex items-baseline justify-between gap-3 pt-1">
                  <p className="text-sm font-semibold text-[#263F35]">
                    {city.currency.name} ({city.currency.code})
                  </p>
                  <span className="font-mono text-lg font-semibold text-[#947B4B]">
                    {city.currency.symbol}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#263F35]/80">
                  {city.currency.idrEstimate}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Footer CTA to Checkpoint Mission */}
        <div className="flex items-center justify-between gap-4 border-t border-[#D7DDCE] bg-[#FAF8F3] px-6 py-4 shrink-0">
          <div className="min-w-0">
            <p className="text-xs text-[#68765A]">Misi Paspor Digital</p>
            <p className="truncate text-sm font-semibold text-[#263F35]">
              {city.checkpointMission.badgeTitle} ({city.checkpointMission.stampCode})
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenRadarForCity(city)}
            className="inline-flex items-center gap-2 rounded-lg bg-[#B49A67] px-4 py-2.5 text-xs font-semibold text-[#1B2E26] hover:bg-[#C3AA78] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Award className="h-4 w-4" aria-hidden="true" />
            {isStamped ? 'Lihat di Paspor' : 'Buka Radar Checkpoint'}
          </button>
        </div>
      </div>
    </div>
  );
};
