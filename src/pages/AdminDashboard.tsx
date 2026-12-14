import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Database,
  LayoutDashboard,
  Loader2,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  TrendingUp,
  Users,
  UsersRound,
} from 'lucide-react';
import { useAuth } from '../auth/AuthProvider';
import { DashboardShell, type DashboardNavItem } from '../components/dashboard/DashboardShell';
import { apiDelete, apiGet, apiPatch } from '../lib/api';
import type { AdminOverview, AuditLog, Plan, ProfileUser, Role, UserStatus } from '../lib/types';

const NAV: DashboardNavItem[] = [
  { id: 'ringkasan', label: 'Ringkasan', icon: LayoutDashboard },
  { id: 'pengguna', label: 'Manajemen Pengguna', icon: UsersRound },
  { id: 'audit', label: 'Audit Log', icon: Activity },
  { id: 'sistem', label: 'Status Sistem', icon: Database },
];

const COPY: Record<string, { title: string; subtitle: string }> = {
  ringkasan: { title: 'Superadmin control center', subtitle: 'Kesehatan platform, pengguna, dan perjalanan' },
  pengguna: { title: 'Manajemen pengguna', subtitle: 'Peran, status akun, dan paket langganan' },
  audit: { title: 'Audit log', subtitle: 'Jejak setiap aksi penting di platform' },
  sistem: { title: 'Status sistem', subtitle: 'Layanan inti dan konfigurasi keamanan' },
};

const idr = (value: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);

const prettyDateTime = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

const prettyDay = (value: string) => {
  const date = new Date(`${value}T00:00:00`);
  return new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short' }).format(date);
};

const ROLE_STYLE: Record<Role, string> = {
  admin: 'bg-[#B49A67]/20 text-[#947B4B] border-[#B49A67]/50',
  user: 'bg-[#E6EAE0] text-[#263F35] border-[#D7DDCE]',
};

const StatCard: React.FC<{
  label: string;
  value: string;
  hint: string;
  icon: React.FC<{ className?: string }>;
  tone?: 'default' | 'warn';
}> = ({ label, value, hint, icon: Icon, tone = 'default' }) => (
  <div
    className={`rounded-2xl border p-5 ${
      tone === 'warn' ? 'border-[#B49A67]/50 bg-[#B49A67]/10' : 'border-[#D7DDCE] bg-[#FAF8F3]'
    }`}
  >
    <div className="flex items-center justify-between">
      <p className="text-xs font-medium text-[#68765A]">{label}</p>
      <Icon className="h-4 w-4 text-[#263F35]" />
    </div>
    <p className="mt-3 font-mono text-2xl font-semibold tabular-nums">{value}</p>
    <p className="mt-1 text-[11px] text-[#68765A]">{hint}</p>
  </div>
);

export const AdminDashboard: React.FC = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [section, setSection] = useState('ringkasan');
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState<{ type: 'ok' | 'error'; text: string } | null>(null);

  const notify = (type: 'ok' | 'error', text: string) => {
    setNotice({ type, text });
    window.setTimeout(() => setNotice(null), 4000);
  };

  const loadOverview = useCallback(async () => {
    setOverview(await apiGet<AdminOverview>('/api/admin/overview'));
  }, []);

  useEffect(() => {
    loadOverview()
      .catch(() => notify('error', 'Gagal memuat ringkasan admin.'))
      .finally(() => setLoading(false));
  }, [loadOverview]);

  const handleLogout = async () => {
    await signOut();
    navigate('/masuk', { replace: true });
  };

  const copy = COPY[section] ?? COPY.ringkasan;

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

      {section === 'ringkasan' &&
        (loading || !overview ? (
          <div className="flex items-center gap-2 py-16 text-sm text-[#68765A]">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Memuat data platform…
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                label="Total pengguna"
                value={String(overview.users.total)}
                hint={`${overview.users.active} aktif · ${overview.users.admins} superadmin`}
                icon={Users}
              />
              <StatCard
                label="Akun ditangguhkan"
                value={String(overview.users.suspended)}
                hint="Akses diblokir sementara"
                icon={ShieldAlert}
                tone={overview.users.suspended > 0 ? 'warn' : 'default'}
              />
              <StatCard
                label="Perjalanan tercatat"
                value={String(overview.trips.total)}
                hint={`${overview.trips.ongoing} berlangsung · ${overview.trips.planned} rencana`}
                icon={TrendingUp}
              />
              <StatCard
                label="Nilai anggaran trip"
                value={idr(overview.trips.budget)}
                hint={`${overview.trips.completed} trip selesai`}
                icon={Database}
              />
            </div>

            <section className="rounded-2xl border border-[#D7DDCE] bg-[#FAF8F3] p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-editorial text-lg font-semibold">Aktivitas platform 14 hari</h2>
                <button
                  type="button"
                  onClick={() => void loadOverview()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D7DDCE] px-2.5 py-1 text-[11px] font-medium text-[#68765A] hover:text-[#263F35]"
                >
                  <RefreshCw className="h-3 w-3" aria-hidden="true" />
                  Segarkan
                </button>
              </div>
              <ActivityChart data={overview.activity} />
            </section>

            <div className="grid gap-4 lg:grid-cols-2">
              <section className="rounded-2xl border border-[#D7DDCE] bg-[#FAF8F3] p-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-editorial text-lg font-semibold">Pengguna terbaru</h2>
                  <button
                    type="button"
                    onClick={() => setSection('pengguna')}
                    className="text-xs font-semibold text-[#947B4B] hover:text-[#263F35]"
                  >
                    Kelola
                  </button>
                </div>
                <ul className="mt-3 divide-y divide-[#D7DDCE]/70 text-sm">
                  {overview.recentUsers.map((row) => (
                    <li key={row.id} className="flex items-center justify-between gap-3 py-2.5">
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold">{row.name}</p>
                        <p className="truncate text-[11px] text-[#68765A]">{row.email}</p>
                      </div>
                      <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${ROLE_STYLE[row.role]}`}>
                        {row.role === 'admin' ? 'Superadmin' : 'Pengguna'}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-2xl border border-[#D7DDCE] bg-[#FAF8F3] p-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-editorial text-lg font-semibold">Audit terbaru</h2>
                  <button
                    type="button"
                    onClick={() => setSection('audit')}
                    className="text-xs font-semibold text-[#947B4B] hover:text-[#263F35]"
                  >
                    Lihat semua
                  </button>
                </div>
                <ul className="mt-3 divide-y divide-[#D7DDCE]/70 text-sm">
                  {overview.recentActivity.map((log) => (
                    <li key={log.id} className="py-2.5">
                      <p className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                        <span className="font-mono">{log.action}</span>
                        <span className="shrink-0 font-normal text-[#68765A]">{prettyDateTime(log.created_at)}</span>
                      </p>
                      <p className="mt-0.5 truncate text-[11px] text-[#68765A]">
                        {log.actor_email} · {log.detail || '—'}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        ))}

      {section === 'pengguna' && (
        <UsersSection
          currentUserId={user.id}
          onNotice={notify}
          onChanged={() => void loadOverview()}
        />
      )}

      {section === 'audit' && <AuditSection />}

      {section === 'sistem' && (
        <SystemSection
          overview={overview}
          onNotice={notify}
        />
      )}
    </DashboardShell>
  );
};

/* ------------------------------- Chart ----------------------------------- */

const ActivityChart: React.FC<{ data: Array<{ date: string; count: number }> }> = ({ data }) => {
  const series = useMemo(() => {
    const map = new Map(data.map((point) => [point.date, point.count]));
    return Array.from({ length: 14 }, (_, index) => {
      const date = new Date(Date.now() - (13 - index) * 86400000).toISOString().slice(0, 10);
      return { date, count: map.get(date) ?? 0 };
    });
  }, [data]);

  const max = Math.max(1, ...series.map((point) => point.count));
  const total = series.reduce((sum, point) => sum + point.count, 0);

  return (
    <div className="mt-4">
      <div className="flex items-baseline justify-between text-[11px] text-[#68765A]">
        <span>{total} aksi tercatat</span>
        <span>Puncak {max} aksi/hari</span>
      </div>
      <div className="mt-3 flex h-32 items-end gap-1.5" role="img" aria-label="Grafik aktivitas 14 hari terakhir">
        {series.map((point) => (
          <div key={point.date} className="group flex flex-1 flex-col items-center gap-1">
            <span className="text-[9px] font-medium text-[#68765A] opacity-0 transition-opacity group-hover:opacity-100">
              {point.count}
            </span>
            <div
              className={`w-full rounded-t-sm transition-colors ${
                point.count === 0 ? 'bg-[#D7DDCE]' : 'bg-[#68765A] group-hover:bg-[#B49A67]'
              }`}
              style={{ height: `${Math.max(3, (point.count / max) * 100)}%` }}
              title={`${point.count} aksi`}
            />
            <span className="text-[9px] text-[#68765A]">{prettyDay(point.date)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ------------------------------- Users ----------------------------------- */

const UsersSection: React.FC<{
  currentUserId: string;
  onNotice: (type: 'ok' | 'error', text: string) => void;
  onChanged: () => void;
}> = ({ currentUserId, onNotice, onChanged }) => {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState<ProfileUser[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [pendingId, setPendingId] = useState<string | null>(null);

  const load = useCallback(
    async (targetPage: number) => {
      setLoading(true);
      try {
        const params = new URLSearchParams({
          page: String(targetPage),
          limit: '10',
          search,
          role: roleFilter,
          status: statusFilter,
        });
        const data = await apiGet<{ rows: ProfileUser[]; total: number }>(`/api/admin/users?${params}`);
        setRows(data.rows);
        setTotal(data.total);
        setPage(targetPage);
      } catch (caught) {
        onNotice('error', caught instanceof Error ? caught.message : 'Gagal memuat pengguna.');
      } finally {
        setLoading(false);
      }
    },
    [search, roleFilter, statusFilter, onNotice]
  );

  useEffect(() => {
    const timer = window.setTimeout(() => void load(1), 250);
    return () => window.clearTimeout(timer);
  }, [load]);

  const patchUser = async (id: string, body: Partial<{ role: Role; status: UserStatus; plan: Plan }>) => {
    setPendingId(id);
    try {
      await apiPatch(`/api/admin/users/${id}`, body);
      onNotice('ok', 'Data pengguna diperbarui.');
      await load(page);
      onChanged();
    } catch (caught) {
      onNotice('error', caught instanceof Error ? caught.message : 'Gagal memperbarui pengguna.');
    } finally {
      setPendingId(null);
    }
  };

  const removeUser = async (row: ProfileUser) => {
    if (!window.confirm(`Hapus akun ${row.email}? Tindakan ini permanen.`)) return;
    setPendingId(row.id);
    try {
      await apiDelete(`/api/admin/users/${row.id}`);
      onNotice('ok', 'Akun dihapus.');
      await load(page);
      onChanged();
    } catch (caught) {
      onNotice('error', caught instanceof Error ? caught.message : 'Gagal menghapus akun.');
    } finally {
      setPendingId(null);
    }
  };

  const pages = Math.max(1, Math.ceil(total / 10));

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-3 rounded-2xl border border-[#D7DDCE] bg-[#FAF8F3] p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#68765A]" aria-hidden="true" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Cari nama, email, atau perusahaan"
            aria-label="Cari pengguna"
            className="w-full rounded-xl border border-[#D7DDCE] bg-[#F3EFE5] py-2 pl-9 pr-3 text-sm focus:border-[#263F35] focus:outline-none"
          />
        </div>
        <div className="flex gap-2">
          <select
            value={roleFilter}
            onChange={(event) => setRoleFilter(event.target.value)}
            aria-label="Filter peran"
            className="rounded-xl border border-[#D7DDCE] bg-[#F3EFE5] px-2.5 py-2 text-xs"
          >
            <option value="">Semua peran</option>
            <option value="admin">Superadmin</option>
            <option value="user">Pengguna</option>
          </select>
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            aria-label="Filter status"
            className="rounded-xl border border-[#D7DDCE] bg-[#F3EFE5] px-2.5 py-2 text-xs"
          >
            <option value="">Semua status</option>
            <option value="active">Aktif</option>
            <option value="suspended">Ditangguhkan</option>
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#D7DDCE] bg-[#FAF8F3]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[46rem] text-left text-xs">
            <thead className="bg-[#E6EAE0]/60 text-[#68765A]">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Pengguna</th>
                <th className="px-4 py-2.5 font-semibold">Peran</th>
                <th className="px-4 py-2.5 font-semibold">Status</th>
                <th className="px-4 py-2.5 font-semibold">Paket</th>
                <th className="px-4 py-2.5 font-semibold">Login terakhir</th>
                <th className="px-4 py-2.5 text-right font-semibold">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D7DDCE]/70">
              {loading && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-[#68765A]">
                    <Loader2 className="mx-auto h-4 w-4 animate-spin" aria-label="Memuat" />
                  </td>
                </tr>
              )}
              {!loading &&
                rows.map((row) => {
                  const isSelf = row.id === currentUserId;
                  return (
                    <tr key={row.id} className={row.status === 'suspended' ? 'bg-red-50/40' : undefined}>
                      <td className="px-4 py-3">
                        <p className="font-semibold text-[#263F35]">
                          {row.name} {isSelf && <span className="text-[10px] font-normal text-[#68765A]">(Anda)</span>}
                        </p>
                        <p className="text-[11px] text-[#68765A]">{row.email}</p>
                        {row.company && <p className="text-[10px] text-[#68765A]">{row.company}</p>}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={row.role}
                          disabled={isSelf || pendingId === row.id}
                          onChange={(event) => void patchUser(row.id, { role: event.target.value as Role })}
                          aria-label={`Peran ${row.email}`}
                          className="rounded-lg border border-[#D7DDCE] bg-[#F3EFE5] px-2 py-1 text-[11px] disabled:opacity-50"
                        >
                          <option value="user">Pengguna</option>
                          <option value="admin">Superadmin</option>
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={row.status}
                          disabled={isSelf || pendingId === row.id}
                          onChange={(event) => void patchUser(row.id, { status: event.target.value as UserStatus })}
                          aria-label={`Status ${row.email}`}
                          className={`rounded-lg border px-2 py-1 text-[11px] disabled:opacity-50 ${
                            row.status === 'suspended'
                              ? 'border-red-200 bg-red-50 text-red-800'
                              : 'border-[#D7DDCE] bg-[#F3EFE5]'
                          }`}
                        >
                          <option value="active">Aktif</option>
                          <option value="suspended">Ditangguhkan</option>
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={row.plan}
                          disabled={pendingId === row.id}
                          onChange={(event) => void patchUser(row.id, { plan: event.target.value as Plan })}
                          aria-label={`Paket ${row.email}`}
                          className="rounded-lg border border-[#D7DDCE] bg-[#F3EFE5] px-2 py-1 text-[11px] capitalize disabled:opacity-50"
                        >
                          <option value="free">Free</option>
                          <option value="pro">Pro</option>
                          <option value="enterprise">Enterprise</option>
                        </select>
                      </td>
                      <td className="px-4 py-3 text-[11px] text-[#68765A]">
                        {row.lastLoginAt ? prettyDateTime(row.lastLoginAt) : 'Belum pernah'}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => void removeUser(row)}
                          disabled={isSelf || pendingId === row.id}
                          aria-label={`Hapus ${row.email}`}
                          className="rounded-lg p-1.5 text-[#68765A] hover:bg-red-50 hover:text-red-700 disabled:opacity-40"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              {!loading && rows.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-[#68765A]">
                    Tidak ada pengguna yang cocok.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-[#D7DDCE] px-4 py-3 text-xs">
          <span className="text-[#68765A]">
            {total} pengguna · halaman {page}/{pages}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={page <= 1 || loading}
              onClick={() => void load(page - 1)}
              className="rounded-lg border border-[#D7DDCE] px-3 py-1.5 disabled:opacity-40"
            >
              Sebelumnya
            </button>
            <button
              type="button"
              disabled={page >= pages || loading}
              onClick={() => void load(page + 1)}
              className="rounded-lg border border-[#D7DDCE] px-3 py-1.5 disabled:opacity-40"
            >
              Berikutnya
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------- Audit ----------------------------------- */

const AuditSection: React.FC = () => {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState<AuditLog[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams({ page: String(page), limit: '15', search });
        const data = await apiGet<{ rows: AuditLog[]; total: number }>(`/api/admin/audit?${params}`);
        setRows(data.rows);
        setTotal(data.total);
      } finally {
        setLoading(false);
      }
    }, 250);
    return () => window.clearTimeout(timer);
  }, [page, search]);

  const pages = Math.max(1, Math.ceil(total / 15));

  return (
    <section className="space-y-4">
      <div className="relative rounded-2xl border border-[#D7DDCE] bg-[#FAF8F3] p-4">
        <Search className="pointer-events-none absolute left-7 top-1/2 h-4 w-4 -translate-y-1/2 text-[#68765A]" aria-hidden="true" />
        <input
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setPage(1);
          }}
          placeholder="Cari aksi, email, atau detail"
          aria-label="Cari audit log"
          className="w-full rounded-xl border border-[#D7DDCE] bg-[#F3EFE5] py-2 pl-9 pr-3 text-sm focus:border-[#263F35] focus:outline-none"
        />
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#D7DDCE] bg-[#FAF8F3]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[44rem] text-left text-xs">
            <thead className="bg-[#E6EAE0]/60 text-[#68765A]">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Waktu</th>
                <th className="px-4 py-2.5 font-semibold">Aktor</th>
                <th className="px-4 py-2.5 font-semibold">Aksi</th>
                <th className="px-4 py-2.5 font-semibold">Detail</th>
                <th className="px-4 py-2.5 font-semibold">IP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D7DDCE]/70">
              {loading && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center">
                    <Loader2 className="mx-auto h-4 w-4 animate-spin" aria-label="Memuat" />
                  </td>
                </tr>
              )}
              {!loading &&
                rows.map((log) => (
                  <tr key={log.id}>
                    <td className="whitespace-nowrap px-4 py-2.5 text-[#68765A]">{prettyDateTime(log.created_at)}</td>
                    <td className="px-4 py-2.5">{log.actor_email}</td>
                    <td className="px-4 py-2.5 font-mono text-[11px]">{log.action}</td>
                    <td className="px-4 py-2.5">{log.detail || '—'}</td>
                    <td className="px-4 py-2.5 font-mono text-[11px] text-[#68765A]">{log.ip || '—'}</td>
                  </tr>
                ))}
              {!loading && rows.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-[#68765A]">
                    Tidak ada catatan audit.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-[#D7DDCE] px-4 py-3 text-xs">
          <span className="text-[#68765A]">
            {total} catatan · halaman {page}/{pages}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={page <= 1 || loading}
              onClick={() => setPage((value) => value - 1)}
              className="rounded-lg border border-[#D7DDCE] px-3 py-1.5 disabled:opacity-40"
            >
              Sebelumnya
            </button>
            <button
              type="button"
              disabled={page >= pages || loading}
              onClick={() => setPage((value) => value + 1)}
              className="rounded-lg border border-[#D7DDCE] px-3 py-1.5 disabled:opacity-40"
            >
              Berikutnya
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------- System ---------------------------------- */

const SystemSection: React.FC<{
  overview: AdminOverview | null;
  onNotice: (type: 'ok' | 'error', text: string) => void;
}> = ({ overview, onNotice }) => {
  const [health, setHealth] = useState<{ ok: boolean; service: string; time: string } | null>(null);
  const [checking, setChecking] = useState(false);

  const check = useCallback(async () => {
    setChecking(true);
    try {
      setHealth(await apiGet('/api/health'));
    } catch (caught) {
      onNotice('error', caught instanceof Error ? caught.message : 'Health check gagal.');
    } finally {
      setChecking(false);
    }
  }, [onNotice]);

  useEffect(() => {
    void check();
  }, [check]);

  const services = [
    {
      name: 'Auth.js (NextAuth) API',
      detail: 'Credential login, JWT session, CSRF protection',
      ok: Boolean(health?.ok),
    },
    { name: 'Database SQLite (WAL)', detail: 'node:sqlite · foreign keys aktif', ok: true },
    { name: 'Rate limiter', detail: 'Batas login dan pendaftaran per IP', ok: true },
    { name: 'Audit trail', detail: 'Semua aksi tercatat dengan IP', ok: true },
    { name: 'Leaflet + OpenStreetMap', detail: 'Tanpa API key, tanpa billing', ok: true },
    { name: 'Gemini AI panel', detail: 'Dipanggil dari browser dengan VITE_GEMINI_API_KEY', ok: true },
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <section className="rounded-2xl border border-[#D7DDCE] bg-[#FAF8F3] p-5">
        <div className="flex items-center justify-between">
          <h2 className="font-editorial text-lg font-semibold">Layanan inti</h2>
          <button
            type="button"
            onClick={() => void check()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D7DDCE] px-2.5 py-1 text-[11px] font-medium text-[#68765A] hover:text-[#263F35]"
          >
            <RefreshCw className={`h-3 w-3 ${checking ? 'animate-spin' : ''}`} aria-hidden="true" />
            Cek ulang
          </button>
        </div>
        <ul className="mt-4 divide-y divide-[#D7DDCE]/70 text-xs">
          {services.map((service) => (
            <li key={service.name} className="flex items-start justify-between gap-3 py-3">
              <div>
                <p className="font-semibold text-[#263F35]">{service.name}</p>
                <p className="text-[11px] text-[#68765A]">{service.detail}</p>
              </div>
              <span
                className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                  service.ok
                    ? 'border-[#68765A]/40 bg-[#E6EAE0] text-[#263F35]'
                    : 'border-red-200 bg-red-50 text-red-800'
                }`}
              >
                {service.ok ? 'Operasional' : 'Gangguan'}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <aside className="space-y-4">
        <div className="rounded-2xl bg-[#263F35] p-5 text-[#F3EFE5]">
          <p className="flex items-center gap-2 text-xs font-semibold">
            <ShieldCheck className="h-4 w-4 text-[#B49A67]" aria-hidden="true" />
            Postur keamanan
          </p>
          <ul className="mt-3 space-y-1.5 text-[11px] text-[#D7DDCE]">
            <li>Kata sandi di-hash bcrypt (10 rounds)</li>
            <li>Cookie sesi HttpOnly, SameSite Lax</li>
            <li>Endpoint admin dijaga peran di server</li>
            <li>Superadmin terakhir tidak bisa diturunkan</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-[#D7DDCE] bg-[#FAF8F3] p-5 text-xs">
          <p className="font-semibold">Ringkasan data</p>
          <dl className="mt-2 space-y-1.5">
            <div className="flex justify-between">
              <dt className="text-[#68765A]">Pengguna</dt>
              <dd className="font-medium">{overview?.users.total ?? '—'}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#68765A]">Superadmin</dt>
              <dd className="font-medium">{overview?.users.admins ?? '—'}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#68765A]">Perjalanan</dt>
              <dd className="font-medium">{overview?.trips.total ?? '—'}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-[#68765A]">Health check</dt>
              <dd className="font-medium">{health ? prettyDateTime(health.time) : '—'}</dd>
            </div>
          </dl>
        </div>
      </aside>
    </div>
  );
};
