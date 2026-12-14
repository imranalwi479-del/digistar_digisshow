import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  BookOpen,
  CheckSquare,
  Compass,
  Globe2,
  LayoutDashboard,
  LogIn,
  Languages,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from './auth/AuthProvider';
import { ChecklistView } from './components/ChecklistView';
import { CityExplorationDrawer } from './components/CityExplorationDrawer';
import { ExploreMapView } from './components/ExploreMapView';
import { JournalView } from './components/JournalView';
import { LinguaView } from './components/LinguaView';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PWAInstallButton } from './components/PWAInstallButton';
import { RadarPassportView } from './components/RadarPassportView';
import { INITIAL_CHECKLIST_ITEMS } from './data/checklist';
import { ALL_CITIES } from './data/destinations';
import { INITIAL_JOURNAL_ENTRIES } from './data/journal';
import type {
  AppTab,
  ChecklistCategoryId,
  ChecklistItem,
  CityData,
  CountryData,
  JournalEntry,
  PassportStamp,
} from './types/navora';
import { loadFromStorage, saveToStorage, STORAGE_KEYS } from './utils/storage';

const NAV_ITEMS: Array<{ id: AppTab; label: string; icon: React.FC<{ className?: string }> }> = [
  { id: 'explore', label: 'Eksplorasi', icon: Globe2 },
  { id: 'lingua', label: 'Lingua', icon: Languages },
  { id: 'radar', label: 'Radar', icon: Compass },
  { id: 'journal', label: 'Jurnal', icon: BookOpen },
  { id: 'checklist', label: 'Checklist', icon: CheckSquare },
];

export default function App() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<AppTab>('explore');
  const [selectedCountry, setSelectedCountry] = useState<CountryData | null>(null);
  const [selectedCity, setSelectedCity] = useState<CityData | null>(null);
  const [radarCityId, setRadarCityId] = useState<string | null>(null);

  // Persisted offline state
  const [stamps, setStamps] = useState<PassportStamp[]>(() =>
    loadFromStorage<PassportStamp[]>(STORAGE_KEYS.PASSPORT_STAMPS, [])
  );
  const [journalEntries, setJournalEntries] = useState<JournalEntry[]>(() =>
    loadFromStorage<JournalEntry[]>(STORAGE_KEYS.JOURNAL_ENTRIES, INITIAL_JOURNAL_ENTRIES)
  );
  const [checklistItems, setChecklistItems] = useState<ChecklistItem[]>(() =>
    loadFromStorage<ChecklistItem[]>(STORAGE_KEYS.CHECKLIST_ITEMS, INITIAL_CHECKLIST_ITEMS)
  );

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.PASSPORT_STAMPS, stamps);
  }, [stamps]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.JOURNAL_ENTRIES, journalEntries);
  }, [journalEntries]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.CHECKLIST_ITEMS, checklistItems);
  }, [checklistItems]);

  const handleSelectCountry = (country: CountryData | null) => {
    setSelectedCountry(country);
    if (!country) {
      setSelectedCity(null);
    }
  };

  const handleOpenRadarForCity = (city: CityData) => {
    setSelectedCity(null);
    setRadarCityId(city.id);
    setActiveTab('radar');
  };

  const handleClaimStamp = (city: CityData, viaSimulation: boolean): PassportStamp => {
    const existing = stamps.find((s) => s.cityId === city.id);
    if (existing) return existing;

    const nowLabel = new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date());

    const newStamp: PassportStamp = {
      cityId: city.id,
      cityName: city.name,
      countryName: city.countryName,
      stampCode: city.checkpointMission.stampCode,
      badgeTitle: city.checkpointMission.badgeTitle,
      landmark: city.checkpointMission.landmark,
      claimedAt: nowLabel,
      viaSimulation,
    };

    setStamps((prev) => [newStamp, ...prev]);
    return newStamp;
  };

  const handleAddJournalEntry = (
    draft: Omit<JournalEntry, 'id' | 'createdAt' | 'likes'>
  ) => {
    const today = new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date());

    const created: JournalEntry = {
      ...draft,
      id: `jrn-${Date.now()}`,
      createdAt: today,
      likes: 1,
      likedByMe: true,
    };

    setJournalEntries((prev) => [created, ...prev]);
  };

  const handleToggleLike = (entryId: string) => {
    setJournalEntries((prev) =>
      prev.map((entry) => {
        if (entry.id !== entryId) return entry;
        const nextLiked = !entry.likedByMe;
        return {
          ...entry,
          likedByMe: nextLiked,
          likes: nextLiked ? entry.likes + 1 : Math.max(0, entry.likes - 1),
        };
      })
    );
  };

  const handleToggleChecklistItem = (itemId: string) => {
    setChecklistItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const handleAddCustomChecklistItem = (
    categoryId: ChecklistCategoryId,
    title: string,
    detail: string
  ) => {
    const customItem: ChecklistItem = {
      id: `custom-${Date.now()}`,
      categoryId,
      title,
      detail,
      checked: false,
      isCustom: true,
    };
    setChecklistItems((prev) => [...prev, customItem]);
  };

  const handleDeleteCustomChecklistItem = (itemId: string) => {
    setChecklistItems((prev) => prev.filter((item) => item.id !== itemId));
  };

  const handleResetChecklist = () => {
    setChecklistItems((prev) => prev.map((item) => ({ ...item, checked: false })));
  };

  return (
    <div className="min-h-screen bg-[#F3EFE5] text-[#263F35] flex flex-col pb-20 md:pb-0">
      {/* Strict 3-Zone Editorial Top Navigation Bar (#263F35 Deep Forest Green) */}
      <header className="sticky top-0 z-30 border-b border-[#1B2E26] bg-[#263F35] text-[#F3EFE5]">
        <div className="mx-auto flex h-14 md:h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line editorial brand wordmark */}
          <button
            type="button"
            onClick={() => {
              setActiveTab('explore');
              setSelectedCountry(null);
              setSelectedCity(null);
            }}
            className="font-editorial text-2xl font-semibold tracking-tight text-[#F3EFE5] hover:text-[#B49A67] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Navora
          </button>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#F3EFE5]'
                      : 'text-[#D7DDCE]/80 hover:text-[#F3EFE5]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#B49A67]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Passport Action (+ PWA Install when browser offers it) */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to={user ? (user.role === 'admin' ? '/admin' : '/dashboard') : '/masuk'}
              className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-[#D7DDCE]/40 px-3 py-2 text-xs font-semibold text-[#F3EFE5] hover:border-[#B49A67] hover:text-[#B49A67] transition-colors whitespace-nowrap shrink-0"
            >
              {user ? (
                <>
                  {user.role === 'admin' ? (
                    <ShieldCheck className="h-3.5 w-3.5 text-[#B49A67] shrink-0" aria-hidden="true" />
                  ) : (
                    <LayoutDashboard className="h-3.5 w-3.5 text-[#B49A67] shrink-0" aria-hidden="true" />
                  )}
                  <span className="max-w-[8rem] truncate">
                    {user.role === 'admin' ? 'Superadmin' : user.name.split(' ')[0]}
                  </span>
                </>
              ) : (
                <>
                  <LogIn className="h-3.5 w-3.5 text-[#B49A67] shrink-0" aria-hidden="true" />
                  Masuk
                </>
              )}
            </Link>
            <PWAInstallButton />
            <button
              type="button"
              onClick={() => setActiveTab('radar')}
              className="inline-flex items-center gap-2 rounded-lg border border-[#B49A67]/60 bg-[#1B2E26] px-3.5 py-2 text-xs font-semibold text-[#F3EFE5] hover:border-[#B49A67] hover:bg-[#B49A67] hover:text-[#1B2E26] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Award className="h-3.5 w-3.5 text-[#B49A67] shrink-0" aria-hidden="true" />
              <span className="tabular-nums">
                Paspor {stamps.length}/{ALL_CITIES.length}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-7 sm:px-6 lg:px-8 lg:py-9">
        {activeTab === 'explore' && (
          <ExploreMapView
            stamps={stamps}
            selectedCountry={selectedCountry}
            selectedCity={selectedCity}
            onSelectCountry={handleSelectCountry}
            onSelectCity={setSelectedCity}
          />
        )}

        {activeTab === 'lingua' && <LinguaView />}

        {activeTab === 'radar' && (
          <RadarPassportView
            stamps={stamps}
            focusedCityId={radarCityId}
            onClaimStamp={handleClaimStamp}
          />
        )}

        {activeTab === 'journal' && (
          <JournalView
            entries={journalEntries}
            onAddEntry={handleAddJournalEntry}
            onToggleLike={handleToggleLike}
          />
        )}

        {activeTab === 'checklist' && (
          <ChecklistView
            items={checklistItems}
            onToggleItem={handleToggleChecklistItem}
            onAddCustomItem={handleAddCustomChecklistItem}
            onDeleteCustomItem={handleDeleteCustomChecklistItem}
            onResetChecklist={handleResetChecklist}
          />
        )}
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="mt-auto border-t border-[#D7DDCE] bg-[#FAF8F3] py-6 text-xs text-[#68765A]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="font-editorial text-sm text-[#263F35]">
            Navora <span className="font-sans text-xs text-[#68765A]">· #temanterbangmu · Asisten Perjalanan Offline-First</span>
          </p>
          <p>
            Peta interaktif didukung OpenStreetMap &amp; Atlas Offline Navora.
          </p>
        </div>
      </footer>

      {/* Mobile Bottom Tab Bar (Thumb Zone Ergonomics, <= 15% combined sticky height) */}
      <nav
        aria-label="Navigasi seluler"
        className="fixed bottom-0 left-0 right-0 z-30 border-t border-[#D7DDCE] bg-[#FAF8F3]/95 backdrop-blur-md md:hidden"
      >
        <div className="grid h-16 grid-cols-5 items-center">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex h-full min-h-[44px] flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                  isActive ? 'text-[#263F35] font-semibold' : 'text-[#68765A]'
                }`}
              >
                <Icon
                  className={`h-5 w-5 ${isActive ? 'text-[#263F35]' : 'text-[#68765A]'}`}
                />
                <span className="text-[10px] leading-none whitespace-nowrap">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* City Slide-over Exploration Drawer */}
      <CityExplorationDrawer
        city={selectedCity}
        isStamped={Boolean(selectedCity && stamps.some((s) => s.cityId === selectedCity.id))}
        onClose={() => setSelectedCity(null)}
        onOpenRadarForCity={handleOpenRadarForCity}
      />

      {/* Offline Status Toast (only visible in Airplane Mode / offline) */}
      <OfflineIndicator />
    </div>
  );
}
