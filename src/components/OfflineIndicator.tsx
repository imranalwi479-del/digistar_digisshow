import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-4 z-40 md:bottom-5 flex items-center gap-2.5 rounded-xl border border-[#B49A67]/50 bg-[#263F35] px-4 py-2.5 text-xs font-medium text-[#F3EFE5] shadow-lg"
    >
      <WifiOff className="h-4 w-4 text-[#B49A67] shrink-0" aria-hidden="true" />
      <span>Mode Pesawat Aktif — Kamus, Atlas, Paspor &amp; Checklist berjalan 100% offline.</span>
    </div>
  );
};
