import 'dotenv/config';
import { ExpressAuth, getSession } from '@auth/express';
import bcrypt from 'bcryptjs';
import express, { type NextFunction, type Request, type Response } from 'express';
import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { authConfig, type AppSessionUser } from './auth';
import {
  activityCountByDay,
  countUsers,
  createTrip,
  createUser,
  deleteTrip,
  deleteUser,
  findUserByEmail,
  findUserById,
  listActivity,
  listTrips,
  listUsers,
  logActivity,
  toPublicUser,
  tripStats,
  updateUserFields,
  type Plan,
  type Role,
  type UserStatus,
} from './db';

const PORT = Number(process.env.API_PORT ?? 4000);
const ADMIN_EMAILS = (process.env.ADMIN_EMAILS ?? '')
  .split(',')
  .map((value) => value.trim().toLowerCase())
  .filter(Boolean);

interface SessionShape {
  user?: AppSessionUser;
}

const app = express();
app.set('trust proxy', true);
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: true }));

// --- Helpers -------------------------------------------------------------

const clientIp = (req: Request): string =>
  (req.headers['x-forwarded-for']?.toString().split(',')[0].trim() || req.ip || 'lokal').slice(0, 64);

/** Read the live user row so role, status and plan changes apply without a new login. */
const getAppSession = async (req: Request): Promise<AppSessionUser | null> => {
  const session = (await getSession(req, authConfig)) as SessionShape | null;
  if (!session?.user?.id) return null;
  const row = findUserById(session.user.id);
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    status: row.status,
    plan: row.plan,
  };
};

const requireUser = async (req: Request, res: Response, next: NextFunction) => {
  const user = await getAppSession(req);
  if (!user) return res.status(401).json({ error: 'Anda harus masuk terlebih dahulu.' });
  if (user.status === 'suspended') {
    return res.status(403).json({ error: 'Akun Anda ditangguhkan.' });
  }
  res.locals.user = user;
  next();
};

const requireAdmin = async (req: Request, res: Response, next: NextFunction) => {
  await requireUser(req, res, () => {
    const user = res.locals.user as AppSessionUser;
    if (user.role !== 'admin') {
      return res.status(403).json({ error: 'Akses khusus superadmin.' });
    }
    next();
  });
};

type RateEntry = { count: number; resetAt: number };
const rateBuckets = new Map<string, RateEntry>();
const rateLimit = (key: string, max: number, windowMs: number): boolean => {
  const now = Date.now();
  const entry = rateBuckets.get(key);
  if (!entry || entry.resetAt < now) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  entry.count += 1;
  return entry.count <= max;
};

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);

const passwordProblem = (value: string): string | null => {
  if (value.length < 8) return 'Kata sandi minimal 8 karakter.';
  if (!/[A-Za-z]/.test(value) || !/[0-9]/.test(value)) {
    return 'Kata sandi harus memuat huruf dan angka.';
  }
  return null;
};

// --- Auth.js (NextAuth) ---------------------------------------------------

app.use('/api/auth/*', (req, res, next) => {
  if (!rateLimit(`auth:${clientIp(req)}`, 30, 60_000)) {
    return res.status(429).json({ error: 'Terlalu banyak percobaan. Coba lagi sebentar.' });
  }
  next();
});
app.use('/api/auth/*', ExpressAuth(authConfig));

// --- Public ---------------------------------------------------------------

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'navora-api', time: new Date().toISOString() });
});

app.get('/api/session', async (req, res) => {
  res.json({ user: await getAppSession(req) });
});

app.post('/api/signup', async (req, res) => {
  const ip = clientIp(req);
  if (!rateLimit(`signup:${ip}`, 8, 10 * 60_000)) {
    return res.status(429).json({ error: 'Terlalu banyak pendaftaran. Coba lagi nanti.' });
  }

  const name = String(req.body?.name ?? '').trim();
  const email = String(req.body?.email ?? '').trim().toLowerCase();
  const password = String(req.body?.password ?? '');
  const company = String(req.body?.company ?? '').trim().slice(0, 80);
  const country = String(req.body?.country ?? '').trim().slice(0, 60);

  if (name.length < 2) return res.status(400).json({ error: 'Nama minimal 2 karakter.' });
  if (!isEmail(email)) return res.status(400).json({ error: 'Format email tidak valid.' });
  const problem = passwordProblem(password);
  if (problem) return res.status(400).json({ error: problem });
  if (findUserByEmail(email)) {
    return res.status(409).json({ error: 'Email sudah terdaftar. Silakan masuk.' });
  }

  const isAdminEmail = ADMIN_EMAILS.includes(email);
  const user = createUser({
    id: randomUUID(),
    name,
    email,
    passwordHash: await bcrypt.hash(password, 10),
    role: isAdminEmail ? 'admin' : 'user',
    company,
    country,
  });

  logActivity({
    userId: user.id,
    actorEmail: user.email,
    action: 'auth.signup',
    detail: `Akun ${user.role === 'admin' ? 'superadmin' : 'user'} dibuat`,
    ip,
  });

  res.status(201).json({ user: toPublicUser(user) });
});

// --- User area ------------------------------------------------------------

app.get('/api/me', requireUser, (req, res) => {
  const sessionUser = res.locals.user as AppSessionUser;
  const row = findUserById(sessionUser.id);
  if (!row) return res.status(404).json({ error: 'Akun tidak ditemukan.' });

  const trips = listTrips(row.id);
  const activity = listActivity({ userId: row.id, limit: 8, offset: 0 });
  res.json({
    user: toPublicUser(row),
    stats: {
      trips: trips.length,
      completed: trips.filter((trip) => trip.status === 'completed').length,
      planned: trips.filter((trip) => trip.status === 'planned').length,
      budget: trips.reduce((sum, trip) => sum + Number(trip.budget), 0),
      activities: activity.total,
    },
    recentActivity: activity.rows,
  });
});

app.patch('/api/me', requireUser, (req, res) => {
  const sessionUser = res.locals.user as AppSessionUser;
  const name = req.body?.name === undefined ? undefined : String(req.body.name).trim();
  const company = req.body?.company === undefined ? undefined : String(req.body.company).trim().slice(0, 80);
  const country = req.body?.country === undefined ? undefined : String(req.body.country).trim().slice(0, 60);
  const timezone = req.body?.timezone === undefined ? undefined : String(req.body.timezone).trim().slice(0, 60);

  if (name !== undefined && name.length < 2) {
    return res.status(400).json({ error: 'Nama minimal 2 karakter.' });
  }

  updateUserFields(sessionUser.id, {
    ...(name !== undefined ? { name } : {}),
    ...(company !== undefined ? { company } : {}),
    ...(country !== undefined ? { country } : {}),
    ...(timezone !== undefined ? { timezone } : {}),
  });
  logActivity({
    userId: sessionUser.id,
    actorEmail: sessionUser.email,
    action: 'profile.update',
    detail: 'Memperbarui profil',
    ip: clientIp(req),
  });

  const row = findUserById(sessionUser.id)!;
  res.json({ user: toPublicUser(row) });
});

app.post('/api/me/password', requireUser, async (req, res) => {
  const sessionUser = res.locals.user as AppSessionUser;
  const current = String(req.body?.currentPassword ?? '');
  const next = String(req.body?.newPassword ?? '');
  const row = findUserById(sessionUser.id);
  if (!row) return res.status(404).json({ error: 'Akun tidak ditemukan.' });
  if (!(await bcrypt.compare(current, row.password_hash))) {
    return res.status(400).json({ error: 'Kata sandi saat ini salah.' });
  }
  const problem = passwordProblem(next);
  if (problem) return res.status(400).json({ error: problem });

  updateUserFields(row.id, { password_hash: await bcrypt.hash(next, 10) });
  logActivity({
    userId: row.id,
    actorEmail: row.email,
    action: 'auth.password_change',
    detail: 'Mengganti kata sandi',
    ip: clientIp(req),
  });
  res.json({ ok: true });
});

app.get('/api/me/activity', requireUser, (req, res) => {
  const sessionUser = res.locals.user as AppSessionUser;
  const limit = Math.min(Number(req.query.limit ?? 20), 100);
  const offset = Math.max(Number(req.query.offset ?? 0), 0);
  res.json(listActivity({ userId: sessionUser.id, limit, offset }));
});

app.get('/api/trips', requireUser, (req, res) => {
  const sessionUser = res.locals.user as AppSessionUser;
  res.json({ trips: listTrips(sessionUser.id) });
});

app.post('/api/trips', requireUser, (req, res) => {
  const sessionUser = res.locals.user as AppSessionUser;
  const destination = String(req.body?.destination ?? '').trim();
  const country = String(req.body?.country ?? '').trim();
  const startDate = String(req.body?.startDate ?? '').trim();
  const endDate = String(req.body?.endDate ?? '').trim();
  const status = String(req.body?.status ?? 'planned');
  const budget = Math.max(0, Math.min(Number(req.body?.budget ?? 0) || 0, 1_000_000_000));
  const notes = String(req.body?.notes ?? '').trim().slice(0, 500);

  if (!destination) return res.status(400).json({ error: 'Tujuan perjalanan wajib diisi.' });
  if (!country) return res.status(400).json({ error: 'Negara wajib diisi.' });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(startDate)) {
    return res.status(400).json({ error: 'Tanggal mulai tidak valid.' });
  }
  if (endDate && !/^\d{4}-\d{2}-\d{2}$/.test(endDate)) {
    return res.status(400).json({ error: 'Tanggal selesai tidak valid.' });
  }
  if (endDate && endDate < startDate) {
    return res.status(400).json({ error: 'Tanggal selesai harus setelah tanggal mulai.' });
  }
  if (!['planned', 'ongoing', 'completed'].includes(status)) {
    return res.status(400).json({ error: 'Status perjalanan tidak valid.' });
  }

  const trip = createTrip({
    id: randomUUID(),
    userId: sessionUser.id,
    destination,
    country,
    startDate,
    endDate,
    status,
    budget,
    notes,
  });
  logActivity({
    userId: sessionUser.id,
    actorEmail: sessionUser.email,
    action: 'trip.create',
    detail: `${destination}, ${country}`,
    ip: clientIp(req),
  });
  res.status(201).json({ trip });
});

app.delete('/api/trips/:id', requireUser, (req, res) => {
  const sessionUser = res.locals.user as AppSessionUser;
  if (!deleteTrip(sessionUser.id, req.params.id)) {
    return res.status(404).json({ error: 'Perjalanan tidak ditemukan.' });
  }
  logActivity({
    userId: sessionUser.id,
    actorEmail: sessionUser.email,
    action: 'trip.delete',
    detail: `Hapus perjalanan ${req.params.id}`,
    ip: clientIp(req),
  });
  res.json({ ok: true });
});

// --- Superadmin area ------------------------------------------------------

app.get('/api/admin/overview', requireAdmin, (_req, res) => {
  const users = countUsers();
  const trips = tripStats();
  res.json({
    users,
    trips,
    activity: activityCountByDay(14),
    recentUsers: listUsers({ limit: 5, offset: 0 }).rows,
    recentActivity: listActivity({ limit: 10, offset: 0 }).rows,
  });
});

app.get('/api/admin/users', requireAdmin, (req, res) => {
  const limit = Math.min(Math.max(Number(req.query.limit ?? 10), 1), 100);
  const page = Math.max(Number(req.query.page ?? 1), 1);
  const result = listUsers({
    search: String(req.query.search ?? '').trim() || undefined,
    role: String(req.query.role ?? '') || undefined,
    status: String(req.query.status ?? '') || undefined,
    limit,
    offset: (page - 1) * limit,
  });
  res.json({ ...result, page, limit });
});

app.patch('/api/admin/users/:id', requireAdmin, (req, res) => {
  const actor = res.locals.user as AppSessionUser;
  const target = findUserById(req.params.id);
  if (!target) return res.status(404).json({ error: 'Pengguna tidak ditemukan.' });

  const role = req.body?.role as Role | undefined;
  const status = req.body?.status as UserStatus | undefined;
  const plan = req.body?.plan as Plan | undefined;

  if (role !== undefined && !['user', 'admin'].includes(role)) {
    return res.status(400).json({ error: 'Role tidak valid.' });
  }
  if (status !== undefined && !['active', 'suspended'].includes(status)) {
    return res.status(400).json({ error: 'Status tidak valid.' });
  }
  if (plan !== undefined && !['free', 'pro', 'enterprise'].includes(plan)) {
    return res.status(400).json({ error: 'Paket tidak valid.' });
  }
  if (target.id === actor.id && (status === 'suspended' || role === 'user')) {
    return res.status(400).json({ error: 'Anda tidak bisa menurunkan akses akun sendiri.' });
  }
  if (role === 'user' && target.role === 'admin' && countUsers().admins <= 1) {
    return res.status(400).json({ error: 'Harus ada minimal satu superadmin.' });
  }

  updateUserFields(target.id, {
    ...(role !== undefined ? { role } : {}),
    ...(status !== undefined ? { status } : {}),
    ...(plan !== undefined ? { plan } : {}),
  });

  logActivity({
    userId: actor.id,
    actorEmail: actor.email,
    action: 'admin.user_update',
    detail: `${target.email} → role=${role ?? target.role}, status=${status ?? target.status}, plan=${plan ?? target.plan}`,
    ip: clientIp(req),
  });

  res.json({ user: toPublicUser(findUserById(target.id)!) });
});

app.delete('/api/admin/users/:id', requireAdmin, (req, res) => {
  const actor = res.locals.user as AppSessionUser;
  const target = findUserById(req.params.id);
  if (!target) return res.status(404).json({ error: 'Pengguna tidak ditemukan.' });
  if (target.id === actor.id) {
    return res.status(400).json({ error: 'Anda tidak bisa menghapus akun sendiri.' });
  }
  deleteUser(target.id);
  logActivity({
    userId: actor.id,
    actorEmail: actor.email,
    action: 'admin.user_delete',
    detail: `Menghapus akun ${target.email}`,
    ip: clientIp(req),
  });
  res.json({ ok: true });
});

app.get('/api/admin/audit', requireAdmin, (req, res) => {
  const limit = Math.min(Math.max(Number(req.query.limit ?? 20), 1), 100);
  const page = Math.max(Number(req.query.page ?? 1), 1);
  const result = listActivity({
    search: String(req.query.search ?? '').trim() || undefined,
    limit,
    offset: (page - 1) * limit,
  });
  res.json({ ...result, page, limit });
});

// --- Production static hosting -------------------------------------------

const distDir = path.resolve(process.cwd(), 'dist');
if (process.env.NODE_ENV === 'production' && fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get(/^(?!\/api).*/, (_req, res) => res.sendFile(path.join(distDir, 'index.html')));
}

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[api]', err);
  res.status(500).json({ error: 'Terjadi kesalahan pada server.' });
});

// --- Seed superadmin ------------------------------------------------------

const seedAdmin = async () => {
  const email = (process.env.ADMIN_EMAIL ?? '').trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? '';
  if (!email || !password) {
    console.warn('[seed] ADMIN_EMAIL/ADMIN_PASSWORD kosong — superadmin tidak dibuat.');
    return;
  }
  const existing = findUserByEmail(email);
  if (existing) {
    if (existing.role !== 'admin') updateUserFields(existing.id, { role: 'admin' });
    return;
  }
  createUser({
    id: randomUUID(),
    name: 'Superadmin Navora',
    email,
    passwordHash: await bcrypt.hash(password, 10),
    role: 'admin',
    plan: 'enterprise',
    country: 'Indonesia',
  });
  console.log(`[seed] Superadmin dibuat: ${email}`);
};

seedAdmin()
  .catch((error) => console.error('[seed] gagal', error))
  .finally(() => {
    app.listen(PORT, '127.0.0.1', () => {
      console.log(`[api] Navora API + Auth.js siap di http://127.0.0.1:${PORT}`);
    });
  });
