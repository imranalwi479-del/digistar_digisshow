export const STORAGE_KEYS = {
  PASSPORT_STAMPS: 'navora_passport_stamps_v1',
  JOURNAL_ENTRIES: 'navora_journal_entries_v1',
  CHECKLIST_ITEMS: 'navora_checklist_items_v1',
} as const;

export function loadFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveToStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors cleanly
  }
}
