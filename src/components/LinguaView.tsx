import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Maximize2,
  RotateCcw,
  Search,
  Sparkles,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import {
  getLanguageMeta,
  LINGUA_CATEGORIES,
  LINGUA_LANGUAGES,
  LINGUA_PHRASES,
} from '../data/lingua';
import type { LinguaCategory, LinguaEntry, LinguaLanguageCode } from '../types/navora';
import { AiAssistantPanel } from './AiAssistantPanel';
import { buildFlashcardQuestion, filterLinguaEntries } from '../utils/lingua';
import { speakText } from '../utils/speech';

export const LinguaView: React.FC = () => {
  const [mode, setMode] = useState<'dictionary' | 'flashcard'>('dictionary');
  const [targetLang, setTargetLang] = useState<LinguaLanguageCode>('ja');
  const [selectedCategory, setSelectedCategory] = useState<LinguaCategory | 'Semua'>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [showToLocalEntry, setShowToLocalEntry] = useState<LinguaEntry | null>(null);

  // Flashcard state
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);

  const targetMeta = useMemo(() => getLanguageMeta(targetLang), [targetLang]);

  const filteredPhrases = useMemo(
    () => filterLinguaEntries(LINGUA_PHRASES, searchQuery, selectedCategory, targetLang),
    [searchQuery, selectedCategory, targetLang]
  );

  const flashcardEntries = useMemo(() => {
    if (selectedCategory === 'Semua') return LINGUA_PHRASES;
    const catEntries = LINGUA_PHRASES.filter((p) => p.category === selectedCategory);
    return catEntries.length >= 4 ? catEntries : LINGUA_PHRASES;
  }, [selectedCategory]);

  const currentQuestion = useMemo(
    () => buildFlashcardQuestion(flashcardEntries, targetLang, questionIndex),
    [flashcardEntries, targetLang, questionIndex]
  );

  const handleSpeak = (id: string, text: string, lang: string) => {
    setSpeakingId(id);
    speakText(text, lang, () => {
      setSpeakingId((curr) => (curr === id ? null : curr));
    });
  };

  const handleSelectFlashcardOption = (option: string) => {
    if (selectedOption || !currentQuestion) return;
    setSelectedOption(option);
    setAnsweredCount((c) => c + 1);
    if (option === currentQuestion.correctAnswer) {
      setScore((s) => s + 1);
    }
  };

  const handleNextFlashcard = () => {
    setSelectedOption(null);
    setQuestionIndex((i) => i + 1);
  };

  const handleResetQuiz = () => {
    setSelectedOption(null);
    setQuestionIndex(0);
    setScore(0);
    setAnsweredCount(0);
  };

  return (
    <section aria-labelledby="lingua-heading" className="space-y-6">
      {/* Editorial Header */}
      <div className="flex flex-col gap-4 border-b border-[#D7DDCE] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#68765A]">
            Navora Lingua · 7 Bahasa · 100% Berfungsi Offline
          </p>
          <h1
            id="lingua-heading"
            className="mt-1.5 font-editorial text-3xl font-semibold tracking-tight text-[#263F35] sm:text-4xl text-balance"
          >
            Kamus &amp; Penerjemah Traveler
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#263F35]/80">
            Cari frasa penting bandara, makanan halal, hingga darurat medis tanpa kuota data. Putar suara atau tampilkan kartu layar penuh kepada warga lokal.
          </p>
        </div>

        {/* Mode Segmented Control */}
        <div
          className="inline-flex items-center rounded-xl border border-[#D7DDCE] bg-[#E6EAE0] p-1 self-start lg:self-auto"
          role="tablist"
          aria-label="Mode Navora Lingua"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'dictionary'}
            onClick={() => setMode('dictionary')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'dictionary'
                ? 'bg-[#263F35] text-[#F3EFE5]'
                : 'text-[#263F35]/80 hover:text-[#263F35]'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Kamus &amp; Kartu Suara
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'flashcard'}
            onClick={() => setMode('flashcard')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'flashcard'
                ? 'bg-[#263F35] text-[#F3EFE5]'
                : 'text-[#263F35]/80 hover:text-[#263F35]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Latihan Cepat (Flashcard)
          </button>
        </div>
      </div>

      {/* Language Selector Strip */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#68765A]">
            Bahasa Tujuan ({targetMeta.name} — {targetMeta.nativeLabel})
          </span>
          <span className="font-mono text-xs text-[#68765A] tabular-nums">
            {LINGUA_PHRASES.length} frasa tersimpan lokal
          </span>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Pilih bahasa tujuan">
          {LINGUA_LANGUAGES.filter((l) => l.code !== 'id').map((lang) => {
            const active = targetLang === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => {
                  setTargetLang(lang.code);
                  setSelectedOption(null);
                }}
                className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-[#263F35] bg-[#263F35] text-[#F3EFE5]'
                    : 'border-[#D7DDCE] bg-[#FAF8F3] text-[#263F35] hover:border-[#68765A] hover:bg-[#E6EAE0]/70'
                }`}
              >
                {lang.name}{' '}
                <span className={active ? 'text-[#B49A67]' : 'text-[#68765A]'}>
                  · {lang.nativeLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <AiAssistantPanel targetLanguage={targetMeta.name} />

      {mode === 'dictionary' ? (
        <div className="space-y-5">
          {/* Search + Category Controls */}
          <div className="rounded-2xl border border-[#D7DDCE] bg-[#FAF8F3] p-4 sm:p-5 space-y-4">
            <div className="relative">
              <label htmlFor="lingua-search" className="sr-only">
                Cari frasa dalam kamus offline
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#68765A]"
                aria-hidden="true"
              />
              <input
                id="lingua-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari kata kunci offline (mis. halal, paspor, kereta, harga, apotek)..."
                className="w-full rounded-xl border border-[#D7DDCE] bg-[#F3EFE5] py-3 pl-10 pr-4 text-sm text-[#263F35] placeholder:text-[#68765A]/75 focus:border-[#263F35] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter situasi perjalanan">
              {(['Semua', ...LINGUA_CATEGORIES] as const).map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#68765A] text-[#F3EFE5]'
                        : 'bg-[#E6EAE0] text-[#263F35]/80 hover:bg-[#D7DDCE]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Phrase Results Grid */}
          {filteredPhrases.length === 0 ? (
            <div className="rounded-2xl border border-[#D7DDCE] bg-[#FAF8F3] p-10 text-center">
              <p className="font-editorial text-xl font-semibold text-[#263F35]">
                Frasa tidak ditemukan
              </p>
              <p className="mt-1.5 text-sm text-[#68765A]">
                Coba kata kunci lain seperti &ldquo;halal&rdquo;, &ldquo;bagasi&rdquo;, &ldquo;kereta&rdquo;, atau pilih kategori &ldquo;Semua&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('Semua');
                }}
                className="mt-4 rounded-lg bg-[#263F35] px-4 py-2 text-xs font-semibold text-[#F3EFE5] hover:bg-[#1B2E26] cursor-pointer"
              >
                Reset Pencarian
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2" data-testid="lingua-results">
              {filteredPhrases.map((entry) => {
                const translated = entry.translations[targetLang];
                const isSpeaking = speakingId === entry.id;
                return (
                  <article
                    key={entry.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#D7DDCE] bg-[#FAF8F3] p-5 transition-colors hover:border-[#68765A]"
                  >
                    <div>
                      <p className="text-xs font-medium text-[#68765A]">
                        {entry.category} · Indonesia → {targetMeta.name}
                      </p>
                      <p className="mt-2 text-sm font-medium text-[#263F35]/85">
                        {entry.translations.id.text}
                      </p>
                      <p className="mt-3 font-editorial text-xl font-semibold leading-snug text-[#263F35]">
                        {translated.text}
                      </p>
                      <p className="mt-1.5 font-mono text-xs text-[#947B4B]">
                        /{translated.phonetic}/
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#D7DDCE] pt-4">
                      <button
                        type="button"
                        onClick={() =>
                          handleSpeak(entry.id, translated.text, targetMeta.speechLang)
                        }
                        aria-label={`Dengarkan pengucapan ${entry.translations.id.text}`}
                        className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isSpeaking
                            ? 'bg-[#B49A67] text-[#1B2E26]'
                            : 'bg-[#263F35] text-[#F3EFE5] hover:bg-[#1B2E26]'
                        }`}
                      >
                        <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {isSpeaking ? 'Memutar...' : 'Putar Suara'}
                      </button>

                      <button
                        type="button"
                        onClick={() => setShowToLocalEntry(entry)}
                        className="inline-flex items-center gap-2 rounded-lg border border-[#263F35]/20 bg-[#F3EFE5] px-3.5 py-2 text-xs font-semibold text-[#263F35] hover:bg-[#D7DDCE]/70 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Maximize2 className="h-3.5 w-3.5 text-[#68765A]" aria-hidden="true" />
                        Tunjukkan ke Warga Lokal
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        /* Mode Latihan Cepat (Flashcard Bahasa) */
        <div className="mx-auto max-w-2xl space-y-5" data-testid="lingua-flashcard">
          <div className="flex items-center justify-between rounded-xl border border-[#D7DDCE] bg-[#FAF8F3] px-5 py-3.5 text-xs">
            <div className="flex items-center gap-3">
              <span className="font-semibold text-[#263F35]">
                Skor Latihan: <span className="font-mono tabular-nums text-[#947B4B]">{score}/{answeredCount}</span>
              </span>
              <span aria-hidden="true" className="text-[#D7DDCE]">|</span>
              <span className="text-[#68765A]">Bahasa {targetMeta.name}</span>
            </div>
            <button
              type="button"
              onClick={handleResetQuiz}
              className="inline-flex items-center gap-1.5 font-semibold text-[#68765A] hover:text-[#263F35] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Ulangi
            </button>
          </div>

          {currentQuestion && (
            <div className="rounded-2xl border border-[#D7DDCE] bg-[#263F35] p-6 sm:p-8 text-[#F3EFE5]">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-medium text-[#B49A67]">
                  Soal #{questionIndex + 1} · {currentQuestion.category}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    handleSpeak(
                      `quiz-${currentQuestion.entryId}`,
                      currentQuestion.promptText,
                      targetMeta.speechLang
                    )
                  }
                  aria-label="Dengarkan audio soal flashcard"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#F3EFE5]/10 px-3 py-1.5 text-xs font-medium text-[#F3EFE5] hover:bg-[#F3EFE5]/20 transition-colors cursor-pointer"
                >
                  <Volume2 className="h-3.5 w-3.5 text-[#B49A67]" aria-hidden="true" />
                  Dengar Audio
                </button>
              </div>

              <p className="mt-5 font-editorial text-2xl sm:text-3xl font-semibold leading-snug text-[#F3EFE5]">
                {currentQuestion.promptText}
              </p>
              <p className="mt-2 font-mono text-sm text-[#D7DDCE]">
                /{currentQuestion.promptPhonetic}/
              </p>

              <p className="mt-6 text-xs text-[#D7DDCE]/80">
                Pilih arti bahasa Indonesia yang tepat:
              </p>

              <div className="mt-3 space-y-2.5">
                {currentQuestion.options.map((option) => {
                  const isPicked = selectedOption === option;
                  const isCorrect = option === currentQuestion.correctAnswer;
                  let buttonClasses =
                    'border-[#D7DDCE]/25 bg-[#1B2E26]/60 text-[#F3EFE5] hover:border-[#B49A67] hover:bg-[#1B2E26]';

                  if (selectedOption) {
                    if (isCorrect) {
                      buttonClasses = 'border-[#B49A67] bg-[#B49A67] text-[#1B2E26] font-semibold';
                    } else if (isPicked && !isCorrect) {
                      buttonClasses = 'border-red-300/60 bg-red-950/60 text-red-100';
                    } else {
                      buttonClasses = 'border-[#D7DDCE]/15 bg-[#1B2E26]/30 text-[#D7DDCE]/60';
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={Boolean(selectedOption)}
                      onClick={() => handleSelectFlashcardOption(option)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition-colors cursor-pointer disabled:cursor-default ${buttonClasses}`}
                    >
                      <span>{option}</span>
                      {selectedOption && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                      {selectedOption && isPicked && !isCorrect && (
                        <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOption && (
                <div className="mt-6 flex flex-col gap-3 border-t border-[#D7DDCE]/20 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs font-medium text-[#D7DDCE]">
                    {selectedOption === currentQuestion.correctAnswer
                      ? 'Tepat sekali! Kosakata ini siap dipakai saat mendarat.'
                      : `Jawaban yang benar: "${currentQuestion.correctAnswer}"`}
                  </p>
                  <button
                    type="button"
                    onClick={handleNextFlashcard}
                    className="rounded-lg bg-[#B49A67] px-5 py-2.5 text-xs font-semibold text-[#1B2E26] hover:bg-[#C3AA78] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Frasa Berikutnya →
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Fullscreen High-Contrast "Tunjukkan ke Warga Lokal" Card */}
      {showToLocalEntry && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#263F35] p-6 sm:p-10 text-[#F3EFE5]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="show-local-phrase"
          data-testid="show-to-local-modal"
        >
          <div className="flex items-center justify-between gap-4 border-b border-[#D7DDCE]/20 pb-4">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#B49A67]">
                Mode Tunjukkan ke Warga Lokal · {targetMeta.name} ({targetMeta.nativeLabel})
              </p>
              <p className="mt-0.5 text-xs text-[#D7DDCE]">
                {showToLocalEntry.category}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowToLocalEntry(null)}
              aria-label="Tutup kartu layar penuh"
              className="inline-flex items-center gap-2 rounded-xl border border-[#D7DDCE]/30 px-4 py-2 text-xs font-semibold text-[#F3EFE5] hover:bg-[#F3EFE5]/10 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              Tutup
            </button>
          </div>

          <div className="mx-auto my-auto max-w-4xl text-center py-8">
            <h2
              id="show-local-phrase"
              className="font-editorial text-4xl sm:text-6xl font-semibold leading-tight tracking-tight text-[#F3EFE5] text-balance"
            >
              {showToLocalEntry.translations[targetLang].text}
            </h2>
            <p className="mt-6 font-mono text-base sm:text-xl text-[#B49A67]">
              /{showToLocalEntry.translations[targetLang].phonetic}/
            </p>
            <p className="mt-8 border-t border-[#D7DDCE]/20 pt-6 text-sm sm:text-base text-[#D7DDCE]">
              Arti (Indonesia): &ldquo;{showToLocalEntry.translations.id.text}&rdquo;
            </p>
          </div>

          <div className="flex justify-center">
            <button
              type="button"
              onClick={() =>
                handleSpeak(
                  `local-${showToLocalEntry.id}`,
                  showToLocalEntry.translations[targetLang].text,
                  targetMeta.speechLang
                )
              }
              className="inline-flex items-center gap-3 rounded-xl bg-[#B49A67] px-7 py-3.5 text-sm font-semibold text-[#1B2E26] hover:bg-[#C3AA78] transition-colors cursor-pointer"
            >
              <Volume2 className="h-5 w-5" aria-hidden="true" />
              Putar Audio Pengucapan
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
