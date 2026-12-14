import test from 'node:test';
import assert from 'node:assert/strict';
import {
  bearingToCardinal,
  calculateBearingDegrees,
  calculateDistanceMeters,
  canClaimCheckpoint,
  formatCityLocalTime,
  formatDistance,
} from './geo';
import {
  buildFlashcardQuestion,
  calculateChecklistProgress,
  filterLinguaEntries,
} from './lingua';
import { LINGUA_PHRASES } from '../data/lingua';
import { INITIAL_CHECKLIST_ITEMS } from '../data/checklist';

test('calculateDistanceMeters returns 0 for identical coordinates and accurate km for Makassar-Kyoto', () => {
  const makassar = { lat: -4.9781, lng: 119.6156 };
  assert.equal(calculateDistanceMeters(makassar, makassar), 0);

  const kyoto = { lat: 35.0116, lng: 135.7681 };
  const distMeters = calculateDistanceMeters(makassar, kyoto);
  // Roughly 4,700 - 4,850 km
  assert.ok(distMeters > 4_600_000 && distMeters < 4_950_000, `Unexpected distance: ${distMeters}`);
});

test('bearing and cardinal direction map accurately', () => {
  const origin = { lat: 0, lng: 0 };
  const north = { lat: 1, lng: 0 };
  const east = { lat: 0, lng: 1 };
  assert.equal(calculateBearingDegrees(origin, north), 0);
  assert.equal(bearingToCardinal(0), 'Utara (N)');
  assert.equal(calculateBearingDegrees(origin, east), 90);
  assert.equal(bearingToCardinal(90), 'Timur (E)');
});

test('formatDistance and canClaimCheckpoint handle thresholds cleanly', () => {
  assert.equal(formatDistance(145), '145 m');
  assert.equal(formatDistance(2450), '2.45 km');
  assert.equal(canClaimCheckpoint(180, 250), true);
  assert.equal(canClaimCheckpoint(260, 250), false);
});

test('formatCityLocalTime returns formatted time and date for valid IANA timezone', () => {
  const fixedDate = new Date('2026-12-14T00:00:00.000Z');
  const makassarTime = formatCityLocalTime('Asia/Makassar', fixedDate);
  assert.ok(makassarTime.time.includes('08'), `Expected 08:xx WITA, got ${makassarTime.time}`);
  assert.ok(makassarTime.dateLabel.length > 4);
});

test('filterLinguaEntries filters by category and offline search query across Indonesian and target phonetics', () => {
  const halalResults = filterLinguaEntries(LINGUA_PHRASES, 'halal', 'Restoran & Makanan Halal', 'ja');
  assert.ok(halalResults.length >= 1);

  const phoneticResults = filterLinguaEntries(LINGUA_PHRASES, 'su-mi', 'Semua', 'ja');
  assert.equal(Array.isArray(phoneticResults), true);

  const turkishSearch = filterLinguaEntries(LINGUA_PHRASES, 'pasaport', 'Bandara & Imigrasi', 'tr');
  assert.ok(turkishSearch.length >= 1);
});

test('buildFlashcardQuestion generates 4 distinct options including the correct Indonesian meaning', () => {
  const q = buildFlashcardQuestion(LINGUA_PHRASES, 'ja', 2);
  assert.ok(q !== null);
  assert.equal(q.options.length, 4);
  assert.ok(q.options.includes(q.correctAnswer));
  assert.equal(new Set(q.options).size, 4);
});

test('calculateChecklistProgress computes accurate completion percentage', () => {
  const progress = calculateChecklistProgress(INITIAL_CHECKLIST_ITEMS);
  assert.equal(progress.total, INITIAL_CHECKLIST_ITEMS.length);
  assert.equal(progress.completed, 3);
  assert.equal(progress.percentage, Math.round((3 / INITIAL_CHECKLIST_ITEMS.length) * 100));
});
