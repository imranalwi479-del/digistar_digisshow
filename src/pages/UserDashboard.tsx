import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Compass,
  KeyRound,
  LayoutDashboard,
  Loader2,
  MapPin,
  Plus,
  Save,
  ShieldCheck,
  Trash2,
  User as UserIcon,
  Wallet,
} from 'lucide-react';
import { useAuth } from '../auth/AuthProvider';
import { DashboardShell, type DashboardNavItem } from '../components/dashboard/DashboardShell';
import { apiDelete, apiGet, apiPatch, apiPost } from '../lib/api';
import type { AuditLog, Trip, TripStatus, UserOverview } from '../lib/types';

const NAV: DashboardNavItem[] = [
  { id: 'ringkasan', label: 'Ringkasan', icon: LayoutDashboard },
  { id: 'perjalanan', label: 'Perjalanan Saya', icon: Compass },
  { id: 'profil', label: 'Profil', icon: UserIcon },
  { id: 'keamanan', label: 'Keamanan', icon: ShieldCheck },
  { id: 'aktivitas', label: 'Aktivitas', icon: Activity },
];

const SECTION_COPY: Record<string, { title: string; subtitle: string }> = {
  ringkasan: { title: 'Ringkasan akun', subtitle: 'Statistik perjalanan dan aktivitas terbaru Anda' },
  perjalanan: { title: 'Perjalanan saya', subtitle: 'Kelola rencana, perjalanan aktif, dan riwayat' },
  profil: { title: 'Profil traveler', subtitle: 'Data diri yang tampil di akun Anda' },
  keamanan: { title: 'Keamanan akun', subtitle: 'Kata sandi dan sesi masuk' },
  aktivitas: { title: 'Log aktivitas', subtitle: 'Jejak audit seluruh aksi pada akun Anda' },
};

const idr = (value: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);

const prettyDate = (value: string | null) => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
};

const prettyDateTime = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

const STATUS_LABEL: Record<TripStatus, string> = {
  planned: 'Direncanakan',
  ongoing: 'Berlangsung',
  completed: 'Selesai',
};

const STATUS_STYLE: Record<TripStatus, string> = {
  planned: 'bg-[#E6EAE0] text-[#263F35] border-[#D7DDCE]',
  ongoing: 'bg-[#B49A67]/20 text-[#947B4B] border-[#B49A67]/40',
  completed: 'bg-[#68765A] text-[#F3EFE5] border-[#68765A]',
};

const StatCard: React.FC<{
  label: string;
  value: string;
  hint: string;
  icon: React.FC<{ className?: string }>;
}> = ({ label, value, hint, icon: Icon }) => (
  <div className="rounded-2xl border border-[#D7DDCE] bg-[#FAF8F3] p-5">
    <div className="flex items-center justify-between">
      <p className="text-xs font-medium text-[#68765A]">{label}</p>
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#263F35]/6 text-[#263F35]">
        <Icon className="h-4 w-4" />
      </span>
    </div>
    <p className="mt-3 font-mono text-2xl font-semibold tabular-nums text-[#263F35]">{value}</p>
    <p className="mt-1 text-[11px] text-[#68765A]">{hint}</p>
  </div>
);

export const UserDashboard: React.FC = () => {
  const { user, signOut, refresh } = useAuth();
  const navigate = useNavigate();
  const [section, setSection] = useState('ringkasan');
  const [overview, setOverview] = useState<UserOverview | null>(null);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [logTotal, setLogTotal] = useState(0);
  const [logPage, setLogPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState<{ type: 'ok' | 'error'; text: string } | null>(null);

  const notify = (type: 'ok' | 'error', text: string) => {
    setNotice({ type, text });
    window.setTimeout(() => setNotice(null), 4000);
  };

  const loadOverview = useCallback(async () => {
    const [data, tripData] = await Promise.all([
      apiGet<UserOverview>('/api/me'),
      apiGet<{ trips: Trip[] }>('/api/trips'),
    ]);
    setOverview(data);
    setTrips(tripData.trips);
  }, []);

  const loadLogs = useCallback(async (page: number) => {
    const data = await apiGet<{ rows: AuditLog[]; total: number }>(
      `/api/me/activity?limit=10&offset=${(page - 1) * 10}`
    );
    setLogs(data.rows);
    setLogTotal(data.total);
    setLogPage(page);
  }, []);

  useEffect(() => {
    loadOverview()
      .catch(() => notify('error', 'Gagal memuat data akun.'))
      .finally(() => setLoading(false));
  }, [loadOverview]);

  useEffect(() => {
    if (section === 'aktivitas') void loadLogs(1);
  }, [section, loadLogs]);

  const handleLogout = async () => {
    await signOut();
    navigate('/masuk', { replace: true });
  };

  const copy = SECTION_COPY[section] ?? SECTION_COPY.ringkasan;

  if (!user) return null;

  return (
    <DashboardShell
      user={user}
      navItems={NAV}
      active={section}
      onNavigate={setSection}
      title={copy.title}
      subtitle={copy.subtitle}
      onLogout={handleLogout}
      actions={
        <Link
          to="/"
          className="hidden items-center gap-1.5 rounded-lg border border-[#D7DDCE] bg-[#FAF8F3] px-3 py-1.5 text-xs font-semibold text-[#263F35] hover:border-[#263F35] sm:inline-flex"
        >
          Aplikasi
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      }
    >
      {notice && (
        <p
          role="status"
          className={`mb-4 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
            notice.type === 'ok'
              ? 'border-[#68765A]/40 bg-[#E6EAE0] text-[#263F35]'
              : 'border-red-200 bg-red-50 text-red-800'
          }`}
        >
          {notice.text}
        </p>
      )}

      {loading && !overview ? (
        <div className="flex items-center gap-2 py-16 text-sm text-[#68765A]">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          Memuat dashboard…
        </div>
      ) : (
        <>
          {section === 'ringkasan' && overview && (
            <div className="space-y-6">
              <div className="rounded-2xl bg-[#263F35] p-6 text-[#F3EFE5]">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#B49A67]">
                      Selamat datang
                    </p>
                    <h2 className="mt-1 font-editorial text-2xl font-semibold sm:text-3xl">
                      {overview.user.name}
                    </h2>
                    <p className="mt-1 text-sm text-[#D7DDCE]/85">
                      {overview.user.email} · Paket{' '}
                      <span className="font-semibold capitalize text-[#F3EFE5]">{overview.user.plan}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSection('perjalanan')}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#B49A67] px-4 py-2.5 text-xs font-semibold text-[#1B2E26] hover:bg-[#F3EFE5]"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    Rencanakan trip
                  </button>
                </div>
                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[#F3EFE5]/15 pt-4 text-xs sm:grid-cols-4">
                  <div>
                    <dt className="text-[#D7DDCE]/70">Bergabung</dt>
                    <dd className="mt-1 font-medium">{prettyDate(overview.user.createdAt)}</dd>
                  </div>
                  <div>
                    <dt className="text-[#D7DDCE]/70">Login terakhir</dt>
                    <dd className="mt-1 font-medium">{prettyDate(overview.user.lastLoginAt)}</dd>
                  </div>
                  <div>
                    <dt className="text-[#D7DDCE]/70">Zona waktu</dt>
                    <dd className="mt-1 font-medium">{overview.user.timezone}</dd>
                  </div>
                  <div>
                    <dt className="text-[#D7DDCE]/70">Status akun</dt>
                    <dd className="mt-1 inline-flex items-center gap-1 font-medium text-[#B49A67]">
                      <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      Aktif
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                  label="Total perjalanan"
                  value={String(overview.stats.trips)}
                  hint="Semua trip tersimpan"
                  icon={Compass}
                />
                <StatCard
                  label="Selesai"
                  value={String(overview.stats.completed)}
                  hint="Perjalanan tuntas"
                  icon={MapPin}
                />
                <StatCard
                  label="Rencana aktif"
                  value={String(overview.stats.planned)}
                  hint="Menunggu keberangkatan"
                  icon={CalendarDays}
                />
                <StatCard
                  label="Total anggaran"
                  value={idr(overview.stats.budget)}
                  hint="Akumulasi seluruh trip"
                  icon={Wallet}
                />
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                <section className="rounded-2xl border border-[#D7DDCE] bg-[#FAF8F3] p-5">
                  <div className="flex items-center justify-between">
                    <h2 className="font-editorial text-lg font-semibold">Aktivitas terbaru</h2>
                    <button
                      type="button"
                      onClick={() => setSection('aktivitas')}
                      className="text-xs font-semibold text-[#947B4B] hover:text-[#263F35]"
                    >
                      Lihat semua
                    </button>
                  </div>
                  <ul className="mt-3 divide-y divide-[#D7DDCE]/70 text-sm">
                    {overview.recentActivity.length === 0 && (
                      <li className="py-4 text-xs text-[#68765A]">Belum ada aktivitas.</li>
                    )}
                    {overview.recentActivity.map((log) => (
                      <li key={log.id} className="flex items-start justify-between gap-3 py-2.5">
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-[#263F35]">{log.action}</p>
                          <p className="truncate text-[11px] text-[#68765A]">{log.detail || '—'}</p>
                        </div>
                        <span className="shrink-0 text-[10px] text-[#68765A]">{prettyDateTime(log.created_at)}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="rounded-2xl border border-[#D7DDCE] bg-[#FAF8F3] p-5">
                  <h2 className="font-editorial text-lg font-semibold">Trip berikutnya</h2>
                  {trips.filter((trip) => trip.status !== 'completed').length === 0 ? (
                    <div className="mt-3 rounded-xl bg-[#E6EAE0]/70 px-3.5 py-4 text-xs text-[#68765A]">
                      Belum ada rencana perjalanan. Tambahkan trip pertama Anda.
                    </div>
                  ) : (
                    <ul className="mt-3 space-y-2">
                      {trips
                        .filter((trip) => trip.status !== 'completed')
                        .slice(0, 3)
                        .map((trip) => (
                          <li
                            key={trip.id}
                            className="flex items-center justify-between gap-3 rounded-xl border border-[#D7DDCE] px-3.5 py-2.5"
                          >
                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium">{trip.destination}</p>
                              <p className="text-[11px] text-[#68765A]">
                                {trip.country} · {prettyDate(trip.start_date)}
                              </p>
                            </div>
                            <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${STATUS_STYLE[trip.status]}`}>
                              {STATUS_LABEL[trip.status]}
                            </span>
                          </li>
                        ))}
                    </ul>
                  )}
                </section>
              </div>
            </div>
          )}

          {section === 'perjalanan' && (
            <TripsSection
              trips={trips}
              onChange={loadOverview}
              onNotice={notify}
            />
          )}

          {section === 'profil' && overview && (
            <ProfileSection
              overview={overview}
              onSaved={async () => {
                await Promise.all([loadOverview(), refresh()]);
                notify('ok', 'Profil berhasil diperbarui.');
              }}
              onNotice={notify}
            />
          )}

          {section === 'keamanan' && overview && (
            <SecuritySection overview={overview} onNotice={notify} onLogout={handleLogout} />
          )}

          {section === 'aktivitas' && (
            <ActivitySection
              logs={logs}
              total={logTotal}
              page={logPage}
              onPage={(page) => void loadLogs(page)}
            />
          )}
        </>
      )}
    </DashboardShell>
  );
};

/* ------------------------------- Sections -------------------------------- */

const emptyTrip = {
  destination: '',
  country: '',
  startDate: '',
  endDate: '',
  status: 'planned' as TripStatus,
  budget: '',
  notes: '',
};

const TripsSection: React.FC<{
  trips: Trip[];
  onChange: () => Promise<void>;
  onNotice: (type: 'ok' | 'error', text: string) => void;
}> = ({ trips, onChange, onNotice }) => {
  const [form, setForm] = useState(emptyTrip);
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState<'all' | TripStatus>('all');

  const visible = useMemo(
    () => (filter === 'all' ? trips : trips.filter((trip) => trip.status === filter)),
    [trips, filter]
  );

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    try {
      await apiPost('/api/trips', { ...form, budget: Number(form.budget || 0) });
      setForm(emptyTrip);
      await onChange();
      onNotice('ok', 'Perjalanan berhasil ditambahkan.');
    } catch (caught) {
      onNotice('error', caught instanceof Error ? caught.message : 'Gagal menambah perjalanan.');
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id: string) => {
    if (!window.confirm('Hapus perjalanan ini?')) return;
    try {
      await apiDelete(`/api/trips/${id}`);
      await onChange();
      onNotice('ok', 'Perjalanan dihapus.');
    } catch (caught) {
      onNotice('error', caught instanceof Error ? caught.message : 'Gagal menghapus.');
    }
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_1.4fr]">
      <form onSubmit={submit} className="h-fit rounded-2xl border border-[#D7DDCE] bg-[#FAF8F3] p-5">
        <h2 className="font-editorial text-lg font-semibold">Tambah perjalanan</h2>
        <p className="mt-1 text-xs text-[#68765A]">Catat rencana, anggaran, dan catatan penting.</p>

        <div className="mt-4 space-y-3">
          <label className="block text-xs font-semibold">
            Tujuan
            <input
              required
              value={form.destination}
              onChange={(event) => setForm({ ...form, destination: event.target.value })}
              placeholder="Contoh: Kyoto"
              className="mt-1 w-full rounded-xl border border-[#D7DDCE] bg-[#F3EFE5] px-3 py-2 text-sm font-normal focus:border-[#263F35] focus:outline-none"
            />
          </label>
          <label className="block text-xs font-semibold">
            Negara
            <input
              required
              value={form.country}
              onChange={(event) => setForm({ ...form, country: event.target.value })}
              placeholder="Jepang"
              className="mt-1 w-full rounded-xl border border-[#D7DDCE] bg-[#F3EFE5] px-3 py-2 text-sm font-normal focus:border-[#263F35] focus:outline-none"
            />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-xs font-semibold">
              Mulai
              <input
                required
                type="date"
                value={form.startDate}
                onChange={(event) => setForm({ ...form, startDate: event.target.value })}
                className="mt-1 w-full rounded-xl border border-[#D7DDCE] bg-[#F3EFE5] px-3 py-2 text-sm font-normal focus:border-[#263F35] focus:outline-none"
              />
            </label>
            <label className="block text-xs font-semibold">
              Selesai
              <input
                type="date"
                value={form.endDate}
                onChange={(event) => setForm({ ...form, endDate: event.target.value })}
                className="mt-1 w-full rounded-xl border border-[#D7DDCE] bg-[#F3EFE5] px-3 py-2 text-sm font-normal focus:border-[#263F35] focus:outline-none"
              />
            </label>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-xs font-semibold">
              Status
              <select
                value={form.status}
                onChange={(event) => setForm({ ...form, status: event.target.value as TripStatus })}
                className="mt-1 w-full rounded-xl border border-[#D7DDCE] bg-[#F3EFE5] px-2 py-2 text-sm font-normal focus:border-[#263F35] focus:outline-none"
              >
                <option value="planned">Direncanakan</option>
                <option value="ongoing">Berlangsung</option>
                <option value="completed">Selesai</option>
              </select>
            </label>
            <label className="block text-xs font-semibold">
              Anggaran (IDR)
              <input
                type="number"
                min={0}
                value={form.budget}
                onChange={(event) => setForm({ ...form, budget: event.target.value })}
                placeholder="5000000"
                className="mt-1 w-full rounded-xl border border-[#D7DDCE] bg-[#F3EFE5] px-3 py-2 text-sm font-normal focus:border-[#263F35] focus:outline-none"
              />
            </label>
          </div>
          <label className="block text-xs font-semibold">
            Catatan
            <textarea
              rows={2}
              value={form.notes}
              onChange={(event) => setForm({ ...form, notes: event.target.value })}
              placeholder="Makanan halal, hotel dekat stasiun…"
              className="mt-1 w-full resize-none rounded-xl border border-[#D7DDCE] bg-[#F3EFE5] px-3 py-2 text-sm font-normal focus:border-[#263F35] focus:outline-none"
            />
          </label>
        </div>

        <button
          type="submit"
          disabled={busy}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#263F35] px-4 py-2.5 text-sm font-semibold text-[#F3EFE5] hover:bg-[#1B2E26] disabled:opacity-70"
        >
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4 text-[#B49A67]" />}
          Simpan perjalanan
        </button>
      </form>

      <section className="rounded-2xl border border-[#D7DDCE] bg-[#FAF8F3] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-editorial text-lg font-semibold">Daftar perjalanan</h2>
          <div className="flex gap-1.5">
            {(['all', 'planned', 'ongoing', 'completed'] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setFilter(option)}
                className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                  filter === option
                    ? 'border-[#263F35] bg-[#263F35] text-[#F3EFE5]'
                    : 'border-[#D7DDCE] text-[#68765A] hover:border-[#263F35]'
                }`}
              >
                {option === 'all' ? 'Semua' : STATUS_LABEL[option]}
              </button>
            ))}
          </div>
        </div>

        {visible.length === 0 ? (
          <p className="mt-5 rounded-xl bg-[#E6EAE0]/70 px-3.5 py-6 text-center text-xs text-[#68765A]">
            Tidak ada perjalanan pada filter ini.
          </p>
        ) : (
          <ul className="mt-4 space-y-2.5">
            {visible.map((trip) => (
              <li key={trip.id} className="rounded-xl border border-[#D7DDCE] bg-[#F3EFE5]/60 p-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold text-[#263F35]">{trip.destination}</p>
                      <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${STATUS_STYLE[trip.status]}`}>
                        {STATUS_LABEL[trip.status]}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#68765A]">
                      {trip.country} · {prettyDate(trip.start_date)}
                      {trip.end_date ? ` – ${prettyDate(trip.end_date)}` : ''} · {idr(Number(trip.budget))}
                    </p>
                    {trip.notes && <p className="mt-1.5 text-[11px] leading-relaxed text-[#263F35]/75">{trip.notes}</p>}
                  </div>
                  <button
                    type="button"
                    onClick={() => void remove(trip.id)}
                    aria-label={`Hapus perjalanan ${trip.destination}`}
                    className="rounded-lg p-1.5 text-[#68765A] hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};

const ProfileSection: React.FC<{
  overview: UserOverview;
  onSaved: () => Promise<void>;
  onNotice: (type: 'ok' | 'error', text: string) => void;
}> = ({ overview, onSaved, onNotice }) => {
  const [form, setForm] = useState({
    name: overview.user.name,
    company: overview.user.company,
    country: overview.user.country,
    timezone: overview.user.timezone,
  });
  const [busy, setBusy] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    try {
      await apiPatch('/api/me', form);
      await onSaved();
    } catch (caught) {
      onNotice('error', caught instanceof Error ? caught.message : 'Gagal menyimpan profil.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <section className="rounded-2xl border border-[#D7DDCE] bg-[#FAF8F3] p-5">
        <h2 className="font-editorial text-lg font-semibold">Data profil</h2>
        <p className="mt-1 text-xs text-[#68765A]">Perubahan langsung tersinkron ke sesi Anda.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="block text-xs font-semibold sm:col-span-2">
            Nama lengkap
            <input
              required
              minLength={2}
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              className="mt-1 w-full rounded-xl border border-[#D7DDCE] bg-[#F3EFE5] px-3 py-2 text-sm font-normal focus:border-[#263F35] focus:outline-none"
            />
          </label>
          <label className="block text-xs font-semibold sm:col-span-2">
            Email
            <input
              disabled
              value={overview.user.email}
              className="mt-1 w-full cursor-not-allowed rounded-xl border border-[#D7DDCE] bg-[#E6EAE0]/60 px-3 py-2 text-sm font-normal text-[#68765A]"
            />
          </label>
          <label className="block text-xs font-semibold">
            Perusahaan / komunitas
            <input
              value={form.company}
              onChange={(event) => setForm({ ...form, company: event.target.value })}
              placeholder="Opsional"
              className="mt-1 w-full rounded-xl border border-[#D7DDCE] bg-[#F3EFE5] px-3 py-2 text-sm font-normal focus:border-[#263F35] focus:outline-none"
            />
          </label>
          <label className="block text-xs font-semibold">
            Negara domisili
            <input
              value={form.country}
              onChange={(event) => setForm({ ...form, country: event.target.value })}
              placeholder="Indonesia"
              className="mt-1 w-full rounded-xl border border-[#D7DDCE] bg-[#F3EFE5] px-3 py-2 text-sm font-normal focus:border-[#263F35] focus:outline-none"
            />
          </label>
          <label className="block text-xs font-semibold sm:col-span-2">
            Zona waktu
            <select
              value={form.timezone}
              onChange={(event) => setForm({ ...form, timezone: event.target.value })}
              className="mt-1 w-full rounded-xl border border-[#D7DDCE] bg-[#F3EFE5] px-3 py-2 text-sm font-normal focus:border-[#263F35] focus:outline-none"
            >
              {['Asia/Jakarta', 'Asia/Makassar', 'Asia/Jayapura', 'Asia/Singapore', 'Asia/Tokyo', 'UTC'].map(
                (zone) => (
                  <option key={zone} value={zone}>
                    {zone}
                  </option>
                )
              )}
            </select>
          </label>
        </div>
        <button
          type="submit"
          disabled={busy}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#263F35] px-4 py-2.5 text-sm font-semibold text-[#F3EFE5] hover:bg-[#1B2E26] disabled:opacity-70"
        >
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4 text-[#B49A67]" />}
          Simpan perubahan
        </button>
      </section>

      <aside className="h-fit space-y-3 rounded-2xl border border-[#D7DDCE] bg-[#FAF8F3] p-5 text-xs">
        <h2 className="font-editorial text-lg font-semibold">Detail akun</h2>
        {[
          ['ID akun', overview.user.id.slice(0, 8)],
          ['Peran', overview.user.role === 'admin' ? 'Superadmin' : 'Pengguna'],
          ['Paket', overview.user.plan],
          ['Terdaftar', prettyDate(overview.user.createdAt)],
          ['Login terakhir', prettyDate(overview.user.lastLoginAt)],
        ].map(([label, value]) => (
          <div key={label} className="flex items-center justify-between gap-3 border-b border-[#D7DDCE]/70 pb-2 last:border-0">
            <span className="text-[#68765A]">{label}</span>
            <span className="truncate font-medium capitalize text-[#263F35]">{value}</span>
          </div>
        ))}
      </aside>
    </form>
  );
};

const SecuritySection: React.FC<{
  overview: UserOverview;
  onNotice: (type: 'ok' | 'error', text: string) => void;
  onLogout: () => void;
}> = ({ overview, onNotice, onLogout }) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (newPassword !== confirm) {
      onNotice('error', 'Konfirmasi kata sandi tidak sama.');
      return;
    }
    setBusy(true);
    try {
      await apiPost('/api/me/password', { currentPassword, newPassword });
      setCurrentPassword('');
      setNewPassword('');
      setConfirm('');
      onNotice('ok', 'Kata sandi berhasil diganti.');
    } catch (caught) {
      onNotice('error', caught instanceof Error ? caught.message : 'Gagal mengganti kata sandi.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
      <form onSubmit={submit} className="rounded-2xl border border-[#D7DDCE] bg-[#FAF8F3] p-5">
        <h2 className="font-editorial text-lg font-semibold">Ganti kata sandi</h2>
        <p className="mt-1 text-xs text-[#68765A]">
          Gunakan minimal 8 karakter dengan kombinasi huruf dan angka.
        </p>
        <div className="mt-4 space-y-3">
          {[
            { label: 'Kata sandi saat ini', value: currentPassword, set: setCurrentPassword },
            { label: 'Kata sandi baru', value: newPassword, set: setNewPassword },
            { label: 'Ulangi kata sandi baru', value: confirm, set: setConfirm },
          ].map((field) => (
            <label key={field.label} className="block text-xs font-semibold">
              {field.label}
              <input
                required
                type="password"
                value={field.value}
                onChange={(event) => field.set(event.target.value)}
                autoComplete="new-password"
                className="mt-1 w-full rounded-xl border border-[#D7DDCE] bg-[#F3EFE5] px-3 py-2 text-sm font-normal focus:border-[#263F35] focus:outline-none"
              />
            </label>
          ))}
        </div>
        <button
          type="submit"
          disabled={busy}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#263F35] px-4 py-2.5 text-sm font-semibold text-[#F3EFE5] hover:bg-[#1B2E26] disabled:opacity-70"
        >
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <KeyRound className="h-4 w-4 text-[#B49A67]" />}
          Perbarui kata sandi
        </button>
      </form>

      <aside className="h-fit space-y-4">
        <div className="rounded-2xl border border-[#D7DDCE] bg-[#FAF8F3] p-5 text-xs">
          <h2 className="font-editorial text-lg font-semibold">Sesi aktif</h2>
          <dl className="mt-3 space-y-2">
            <div className="flex justify-between gap-3">
              <dt className="text-[#68765A]">Metode</dt>
              <dd className="font-medium">Auth.js · JWT</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-[#68765A]">Cookie</dt>
              <dd className="font-medium">HttpOnly · SameSite Lax</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-[#68765A]">Masa berlaku</dt>
              <dd className="font-medium">7 hari</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-[#68765A]">Email terverifikasi</dt>
              <dd className="font-medium">{overview.user.email}</dd>
            </div>
          </dl>
          <button
            type="button"
            onClick={onLogout}
            className="mt-4 w-full rounded-xl border border-[#263F35] px-3 py-2 text-xs font-semibold text-[#263F35] hover:bg-[#263F35] hover:text-[#F3EFE5]"
          >
            Keluar dari sesi ini
          </button>
        </div>
        <div className="rounded-2xl bg-[#263F35] p-5 text-xs text-[#D7DDCE]">
          <p className="flex items-center gap-2 font-semibold text-[#F3EFE5]">
            <ShieldCheck className="h-4 w-4 text-[#B49A67]" aria-hidden="true" />
            Tips keamanan
          </p>
          <p className="mt-2 leading-relaxed">
            Jangan bagikan kata sandi. Keluar dari perangkat publik setelah selesai memakai
            dashboard.
          </p>
        </div>
      </aside>
    </div>
  );
};

const ActivitySection: React.FC<{
  logs: AuditLog[];
  total: number;
  page: number;
  onPage: (page: number) => void;
}> = ({ logs, total, page, onPage }) => {
  const pages = Math.max(1, Math.ceil(total / 10));
  return (
    <section className="overflow-hidden rounded-2xl border border-[#D7DDCE] bg-[#FAF8F3]">
      <div className="flex items-center justify-between border-b border-[#D7DDCE] px-5 py-4">
        <h2 className="font-editorial text-lg font-semibold">Log aktivitas</h2>
        <span className="text-xs text-[#68765A]">{total} catatan</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#E6EAE0]/60 text-[#68765A]">
            <tr>
              <th className="px-5 py-2.5 font-semibold">Waktu</th>
              <th className="px-5 py-2.5 font-semibold">Aksi</th>
              <th className="px-5 py-2.5 font-semibold">Detail</th>
              <th className="px-5 py-2.5 font-semibold">IP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#D7DDCE]/70">
            {logs.map((log) => (
              <tr key={log.id}>
                <td className="whitespace-nowrap px-5 py-2.5 text-[#68765A]">{prettyDateTime(log.created_at)}</td>
                <td className="px-5 py-2.5 font-mono text-[11px] font-medium">{log.action}</td>
                <td className="px-5 py-2.5">{log.detail || '—'}</td>
                <td className="px-5 py-2.5 font-mono text-[11px] text-[#68765A]">{log.ip || '—'}</td>
              </tr>
            ))}
            {logs.length === 0 && (
              <tr>
                <td colSpan={4} className="px-5 py-8 text-center text-[#68765A]">
                  Belum ada aktivitas tercatat.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between border-t border-[#D7DDCE] px-5 py-3 text-xs">
        <span className="text-[#68765A]">
          Halaman {page} dari {pages}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => onPage(page - 1)}
            className="rounded-lg border border-[#D7DDCE] px-3 py-1.5 font-medium disabled:opacity-40"
          >
            Sebelumnya
          </button>
          <button
            type="button"
            disabled={page >= pages}
            onClick={() => onPage(page + 1)}
            className="rounded-lg border border-[#D7DDCE] px-3 py-1.5 font-medium disabled:opacity-40"
          >
            Berikutnya
          </button>
        </div>
      </div>
    </section>
  );
};
