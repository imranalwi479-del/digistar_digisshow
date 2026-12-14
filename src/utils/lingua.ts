import type {
  ChecklistItem,
  LinguaCategory,
  LinguaEntry,
  LinguaLanguageCode,
} from '../types/navora';

export function filterLinguaEntries(
  entries: LinguaEntry[],
  query: string,
  category: LinguaCategory | 'Semua',
  targetLang: LinguaLanguageCode
): LinguaEntry[] {
  const normalizedQuery = query.trim().toLowerCase();

  return entries.filter((entry) => {
    if (category !== 'Semua' && entry.category !== category) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }

    const idText = entry.translations.id.text.toLowerCase();
    const enText = entry.translations.en.text.toLowerCase();
    const targetText = entry.translations[targetLang].text.toLowerCase();
    const targetPhonetic = entry.translations[targetLang].phonetic.toLowerCase();

    return (
      idText.includes(normalizedQuery) ||
      enText.includes(normalizedQuery) ||
      targetText.includes(normalizedQuery) ||
      targetPhonetic.includes(normalizedQuery) ||
      entry.category.toLowerCase().includes(normalizedQuery)
    );
  });
}

export interface FlashcardQuestion {
  entryId: string;
  promptText: string;
  promptPhonetic: string;
  category: LinguaCategory;
  correctAnswer: string;
  options: string[];
}

export function buildFlashcardQuestion(
  entries: LinguaEntry[],
  targetLang: LinguaLanguageCode,
  questionIndex: number
): FlashcardQuestion | null {
  if (entries.length < 4) return null;
  const safeIdx = ((questionIndex % entries.length) + entries.length) % entries.length;
  const current = entries[safeIdx];

  const distractors: string[] = [];
  for (let offset = 1; offset < entries.length && distractors.length < 3; offset++) {
    const candidate = entries[(safeIdx + offset * 3) % entries.length];
    const candidateText = candidate.translations.id.text;
    if (
      candidate.id !== current.id &&
      candidateText !== current.translations.id.text &&
      !distractors.includes(candidateText)
    ) {
      distractors.push(candidateText);
    }
  }

  const combined = [current.translations.id.text, ...distractors];
  // Deterministic rotation based on index so options aren't always in slot 0
  const shift = safeIdx % combined.length;
  const options = combined.map((_, i) => combined[(i + shift) % combined.length]);

  return {
    entryId: current.id,
    promptText: current.translations[targetLang].text,
    promptPhonetic: current.translations[targetLang].phonetic,
    category: current.category,
    correctAnswer: current.translations.id.text,
    options,
  };
}

export function calculateChecklistProgress(items: ChecklistItem[]): {
  completed: number;
  total: number;
  percentage: number;
} {
  const total = items.length;
  if (total === 0) {
    return { completed: 0, total: 0, percentage: 0 };
  }
  const completed = items.filter((item) => item.checked).length;
  const percentage = Math.round((completed / total) * 100);
  return { completed, total, percentage };
}
