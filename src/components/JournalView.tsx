import React, { useMemo, useState } from 'react';
import { Compass, Heart, MapPin, PenLine, Route, X } from 'lucide-react';
import { ALL_CITIES, COUNTRIES_DATA } from '../data/destinations';
import type { JournalCategory, JournalEntry } from '../types/navora';

interface JournalViewProps {
  entries: JournalEntry[];
  onAddEntry: (entry: Omit<JournalEntry, 'id' | 'createdAt' | 'likes'>) => void;
  onToggleLike: (entryId: string) => void;
}

const CATEGORIES: JournalCategory[] = [
  'Hidden Gem',
  'Tips Rute',
  'Kuliner Lokal',
  'Refleksi Budaya',
];

export const JournalView: React.FC<JournalViewProps> = ({
  entries,
  onAddEntry,
  onToggleLike,
}) => {
  const [activeCategory, setActiveCategory] = useState<JournalCategory | 'Semua'>('Semua');
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Form state
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [selectedCityId, setSelectedCityId] = useState<string>(ALL_CITIES[0].id);
  const [customLocation, setCustomLocation] = useState('');
  const [category, setCategory] = useState<JournalCategory>('Hidden Gem');
  const [costEstimate, setCostEstimate] = useState('');
  const [routeTip, setRouteTip] = useState('');
  const [story, setStory] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const filteredEntries = useMemo(() => {
    if (activeCategory === 'Semua') return entries;
    return entries.filter((e) => e.category === activeCategory);
  }, [entries, activeCategory]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanStory = story.trim();
    const cleanAuthor = author.trim();

    if (!cleanTitle || !cleanStory || !cleanAuthor) {
      setFormError('Mohon lengkapi judul jurnal, nama penulis, dan cerita perjalanan Anda.');
      return;
    }

    const matchedCity = ALL_CITIES.find((c) => c.id === selectedCityId);
    const finalLocation =
      selectedCityId === 'custom'
        ? customLocation.trim() || 'Destinasi Nusantara'
        : matchedCity?.name ?? 'Makassar & Pangkep';
    const finalCountry =
      selectedCityId === 'custom'
        ? 'Indonesia'
        : matchedCity?.countryName ?? 'Indonesia';

    onAddEntry({
      title: cleanTitle,
      author: cleanAuthor,
      location: finalLocation,
      country: finalCountry,
      category,
      costEstimate: costEstimate.trim() || 'Estimasi fleksibel',
      routeTip:
        routeTip.trim() ||
        'Simpan rute perjalanan secara offline sebelum berangkat agar tetap tenang di lokasi.',
      story: cleanStory,
      image: matchedCity?.heroImage,
      hashtags: ['#temanterbangmu', `#${finalLocation.toLowerCase().replace(/[^a-z0-9]/g, '')}`],
    });

    // Reset and close
    setTitle('');
    setAuthor('');
    setCustomLocation('');
    setCostEstimate('');
    setRouteTip('');
    setStory('');
    setFormError(null);
    setIsFormOpen(false);
    setActiveCategory('Semua');
  };

  return (
    <section aria-labelledby="journal-heading" className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-[#D7DDCE] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#68765A]">
            Jurnal Komunitas #temanterbangmu · {entries.length} Catatan Tersimpan Offline
          </p>
          <h1
            id="journal-heading"
            className="mt-1.5 font-editorial text-3xl font-semibold tracking-tight text-[#263F35] sm:text-4xl text-balance"
          >
            Catatan Perjalanan &amp; Hidden Gem
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#263F35]/80">
            Kumpulan cerita singkat, estimasi biaya jujur, dan rute terbaik dari sesama traveler komunitas #temanterbangmu.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsFormOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#263F35] px-5 py-3 text-xs font-semibold text-[#F3EFE5] hover:bg-[#1B2E26] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
        >
          <PenLine className="h-4 w-4 text-[#B49A67]" aria-hidden="true" />
          Tulis Jurnal &amp; Bagikan Hidden Gem
        </button>
      </div>

      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter kategori jurnal">
        {(['Semua', ...CATEGORIES] as const).map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#68765A] text-[#F3EFE5]'
                  : 'border border-[#D7DDCE] bg-[#FAF8F3] text-[#263F35] hover:bg-[#E6EAE0]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Editorial Feed Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2" data-testid="journal-feed">
        {filteredEntries.map((entry, idx) => (
          <article
            key={entry.id}
            className={`flex flex-col overflow-hidden rounded-2xl border border-[#D7DDCE] bg-[#FAF8F3] ${
              idx === 0 && activeCategory === 'Semua' ? 'md:col-span-2 md:grid md:grid-cols-12' : ''
            }`}
          >
            {/* Visual Media Slot */}
            <div
              className={`relative overflow-hidden bg-[#263F35] ${
                idx === 0 && activeCategory === 'Semua'
                  ? 'h-64 md:h-full md:col-span-6'
                  : 'aspect-[4/3] w-full'
              }`}
            >
              {entry.image ? (
                <img
                  src={entry.image}
                  alt={`Foto jurnal ${entry.title} di ${entry.location}`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#263F35] via-[#345044] to-[#68765A] p-6 text-center text-[#F3EFE5]">
                  <Compass className="h-12 w-12 text-[#B49A67]/70" aria-hidden="true" />
                  <p className="mt-3 font-editorial text-lg font-semibold">
                    {entry.location}
                  </p>
                  <p className="text-xs text-[#D7DDCE]">{entry.country}</p>
                </div>
              )}
            </div>

            {/* Editorial Copy Slot */}
            <div
              className={`flex flex-col justify-between p-5 sm:p-6 ${
                idx === 0 && activeCategory === 'Semua' ? 'md:col-span-6' : 'flex-1'
              }`}
            >
              <div>
                {/* Clean unboxed metadata (Zero-Pill Discipline) */}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#68765A]">
                  <span className="font-semibold text-[#947B4B]">{entry.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {entry.location}, {entry.country}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{entry.costEstimate}</span>
                </div>

                <h2 className="mt-2.5 font-editorial text-xl sm:text-2xl font-semibold leading-snug text-[#263F35]">
                  {entry.title}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[#263F35]/85">
                  {entry.story}
                </p>

                <div className="mt-4 rounded-xl bg-[#F3EFE5] p-3.5 text-xs leading-relaxed text-[#263F35]/85 border border-[#D7DDCE]/80">
                  <p className="flex items-center gap-1.5 font-semibold text-[#263F35]">
                    <Route className="h-3.5 w-3.5 text-[#68765A]" aria-hidden="true" />
                    Tips Rute
                  </p>
                  <p className="mt-1">{entry.routeTip}</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#D7DDCE] pt-4 text-xs">
                <div>
                  <p className="font-semibold text-[#263F35]">
                    {entry.author}{' '}
                    <span className="font-normal text-[#68765A]">· {entry.createdAt}</span>
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-[#68765A]">
                    {entry.hashtags.join('  ')}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleLike(entry.id)}
                  aria-label={`Sukai jurnal ${entry.title}`}
                  aria-pressed={Boolean(entry.likedByMe)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                    entry.likedByMe
                      ? 'border-[#B49A67] bg-[#B49A67]/20 text-[#263F35]'
                      : 'border-[#D7DDCE] bg-[#F3EFE5] text-[#68765A] hover:text-[#263F35]'
                  }`}
                >
                  <Heart
                    className={`h-3.5 w-3.5 ${entry.likedByMe ? 'fill-[#B49A67] text-[#947B4B]' : ''}`}
                    aria-hidden="true"
                  />
                  {entry.likes}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Modal Form: Tulis Jurnal & Bagikan Hidden Gem */}
      {isFormOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B2E26]/65 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="write-journal-title"
        >
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#D7DDCE] bg-[#F3EFE5] p-6 sm:p-7 text-[#263F35] shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#D7DDCE] pb-4">
              <div>
                <p className="text-xs font-medium text-[#68765A]">
                  Komunitas #temanterbangmu
                </p>
                <h2
                  id="write-journal-title"
                  className="mt-1 font-editorial text-2xl font-semibold text-[#263F35]"
                >
                  Tulis Jurnal &amp; Bagikan Hidden Gem
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                aria-label="Tutup form tulis jurnal"
                className="rounded-lg p-1.5 text-[#68765A] hover:bg-[#D7DDCE] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {formError && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-900"
                >
                  {formError}
                </p>
              )}

              <div>
                <label htmlFor="journal-title-input" className="block text-xs font-semibold text-[#263F35]">
                  Judul Cerita / Hidden Gem *
                </label>
                <input
                  id="journal-title-input"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Contoh: Kopi Pagi di Tepi Dermaga Tradisional Pangkep"
                  className="mt-1.5 w-full rounded-xl border border-[#D7DDCE] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#263F35] focus:border-[#263F35] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="journal-author-input" className="block text-xs font-semibold text-[#263F35]">
                    Nama Traveler *
                  </label>
                  <input
                    id="journal-author-input"
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="Nama Anda"
                    className="mt-1.5 w-full rounded-xl border border-[#D7DDCE] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#263F35] focus:border-[#263F35] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="journal-category-select" className="block text-xs font-semibold text-[#263F35]">
                    Kategori
                  </label>
                  <select
                    id="journal-category-select"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as JournalCategory)}
                    className="mt-1.5 w-full rounded-xl border border-[#D7DDCE] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#263F35] focus:border-[#263F35] focus:outline-none"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="journal-city-select" className="block text-xs font-semibold text-[#263F35]">
                    Kota / Negara
                  </label>
                  <select
                    id="journal-city-select"
                    value={selectedCityId}
                    onChange={(e) => setSelectedCityId(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#D7DDCE] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#263F35] focus:border-[#263F35] focus:outline-none"
                  >
                    {COUNTRIES_DATA.map((country) => (
                      <optgroup key={country.id} label={country.name}>
                        {country.cities.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}, {country.name}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                    <option value="custom">Kota Lainnya...</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="journal-cost-input" className="block text-xs font-semibold text-[#263F35]">
                    Estimasi Biaya
                  </label>
                  <input
                    id="journal-cost-input"
                    type="text"
                    value={costEstimate}
                    onChange={(e) => setCostEstimate(e.target.value)}
                    placeholder="Contoh: Rp 150.000 / orang"
                    className="mt-1.5 w-full rounded-xl border border-[#D7DDCE] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#263F35] focus:border-[#263F35] focus:outline-none"
                  />
                </div>
              </div>

              {selectedCityId === 'custom' && (
                <div>
                  <label htmlFor="journal-custom-city" className="block text-xs font-semibold text-[#263F35]">
                    Nama Kota Kustom
                  </label>
                  <input
                    id="journal-custom-city"
                    type="text"
                    value={customLocation}
                    onChange={(e) => setCustomLocation(e.target.value)}
                    placeholder="Contoh: Banda Neira, Maluku"
                    className="mt-1.5 w-full rounded-xl border border-[#D7DDCE] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#263F35] focus:border-[#263F35] focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label htmlFor="journal-story-input" className="block text-xs font-semibold text-[#263F35]">
                  Cerita Pengalaman *
                </label>
                <textarea
                  id="journal-story-input"
                  rows={3}
                  value={story}
                  onChange={(e) => setStory(e.target.value)}
                  placeholder="Bagikan suasana tempat, waktu terbaik datang, atau hal paling berkesan..."
                  className="mt-1.5 w-full rounded-xl border border-[#D7DDCE] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#263F35] focus:border-[#263F35] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="journal-route-input" className="block text-xs font-semibold text-[#263F35]">
                  Tips Rute untuk #temanterbangmu
                </label>
                <input
                  id="journal-route-input"
                  type="text"
                  value={routeTip}
                  onChange={(e) => setRouteTip(e.target.value)}
                  placeholder="Contoh: Naik kereta pagi pukul 06.30 dari stasiun utama..."
                  className="mt-1.5 w-full rounded-xl border border-[#D7DDCE] bg-[#FAF8F3] px-3.5 py-2.5 text-sm text-[#263F35] focus:border-[#263F35] focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-[#D7DDCE] pt-4">
                <span className="font-mono text-xs text-[#68765A]">
                  Tagar otomatis: #temanterbangmu
                </span>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsFormOpen(false)}
                    className="rounded-xl border border-[#D7DDCE] bg-[#FAF8F3] px-4 py-2.5 text-xs font-semibold text-[#263F35] hover:bg-[#D7DDCE]/60 cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-[#263F35] px-5 py-2.5 text-xs font-semibold text-[#F3EFE5] hover:bg-[#1B2E26] cursor-pointer"
                  >
                    Publikasikan Jurnal
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
