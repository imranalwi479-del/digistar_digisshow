import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, LogOut, Menu, X } from 'lucide-react';
import type { SessionUser } from '../../lib/types';

export interface DashboardNavItem {
  id: string;
  label: string;
  icon: React.FC<{ className?: string }>;
}

interface DashboardShellProps {
  user: SessionUser;
  navItems: DashboardNavItem[];
  active: string;
  onNavigate: (id: string) => void;
  title: string;
  subtitle: string;
  actions?: React.ReactNode;
  onLogout: () => void;
  children: React.ReactNode;
}

const initials = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

export const DashboardShell: React.FC<DashboardShellProps> = ({
  user,
  navItems,
  active,
  onNavigate,
  title,
  subtitle,
  actions,
  onLogout,
  children,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const isAdmin = user.role === 'admin';

  const nav = (
    <nav aria-label="Navigasi dashboard" className="space-y-1">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              onNavigate(item.id);
              setMenuOpen(false);
            }}
            aria-current={isActive ? 'page' : undefined}
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
              isActive
                ? 'bg-[#B49A67] font-semibold text-[#1B2E26]'
                : 'text-[#D7DDCE]/85 hover:bg-[#F3EFE5]/10 hover:text-[#F3EFE5]'
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span className="truncate">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#F3EFE5] text-[#263F35] lg:flex">
      <aside className="hidden w-64 shrink-0 flex-col justify-between bg-[#263F35] p-5 text-[#F3EFE5] lg:flex">
        <div>
          <Link to="/" className="font-editorial text-2xl font-semibold tracking-tight">
            Navora
          </Link>
          <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#B49A67]">
            {isAdmin ? 'Control Center' : 'Traveler Hub'}
          </p>
          <div className="mt-7">{nav}</div>
        </div>

        <div className="space-y-3 border-t border-[#F3EFE5]/15 pt-4">
          <Link
            to="/"
            className="flex items-center justify-between rounded-xl px-3 py-2 text-xs text-[#D7DDCE] transition-colors hover:bg-[#F3EFE5]/10 hover:text-[#F3EFE5]"
          >
            Buka aplikasi
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <div className="rounded-xl bg-[#1B2E26] p-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#B49A67] text-xs font-bold text-[#1B2E26]">
                {initials(user.name)}
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-[#F3EFE5]">{user.name}</p>
                <p className="truncate text-[10px] text-[#D7DDCE]/70">{user.email}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={onLogout}
              className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#F3EFE5]/20 px-2.5 py-1.5 text-[11px] font-medium text-[#D7DDCE] transition-colors hover:border-[#B49A67] hover:text-[#B49A67]"
            >
              <LogOut className="h-3 w-3" aria-hidden="true" />
              Keluar
            </button>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 border-b border-[#D7DDCE] bg-[#FAF8F3]/95 backdrop-blur-md">
          <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setMenuOpen((value) => !value)}
                aria-label={menuOpen ? 'Tutup menu dashboard' : 'Buka menu dashboard'}
                className="rounded-lg border border-[#D7DDCE] p-2 text-[#263F35] hover:bg-[#E6EAE0] lg:hidden"
              >
                {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
              <div className="min-w-0">
                <h1 className="truncate font-editorial text-xl font-semibold sm:text-2xl">{title}</h1>
                <p className="truncate text-xs text-[#68765A]">{subtitle}</p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {actions}
              <span className="hidden rounded-full border border-[#B49A67]/50 bg-[#B49A67]/12 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#947B4B] sm:inline">
                {user.role === 'admin' ? 'Superadmin' : 'Member'}
              </span>
            </div>
          </div>

          {menuOpen && (
            <div className="border-t border-[#D7DDCE] bg-[#263F35] px-4 py-3 lg:hidden">
              {nav}
              <button
                type="button"
                onClick={onLogout}
                className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#F3EFE5]/20 px-2.5 py-2 text-xs font-medium text-[#D7DDCE]"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                Keluar
              </button>
            </div>
          )}
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
};
