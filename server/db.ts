import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';

const DATA_DIR = path.resolve(process.cwd(), 'data');
fs.mkdirSync(DATA_DIR, { recursive: true });

const db = new DatabaseSync(path.join(DATA_DIR, 'navora.sqlite'));
db.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'user',
    status TEXT NOT NULL DEFAULT 'active',
    plan TEXT NOT NULL DEFAULT 'free',
    company TEXT NOT NULL DEFAULT '',
    country TEXT NOT NULL DEFAULT '',
    timezone TEXT NOT NULL DEFAULT 'Asia/Jakarta',
    created_at TEXT NOT NULL,
    last_login_at TEXT,
    last_ip TEXT
  );

  CREATE TABLE IF NOT EXISTS trips (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    destination TEXT NOT NULL,
    country TEXT NOT NULL,
    start_date TEXT NOT NULL,
    end_date TEXT,
    status TEXT NOT NULL DEFAULT 'planned',
    budget INTEGER NOT NULL DEFAULT 0,
    notes TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS activity_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT,
    actor_email TEXT NOT NULL,
    action TEXT NOT NULL,
    detail TEXT NOT NULL DEFAULT '',
    ip TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
  CREATE INDEX IF NOT EXISTS idx_trips_user ON trips(user_id);
  CREATE INDEX IF NOT EXISTS idx_logs_created ON activity_logs(created_at DESC);
`);

export type Role = 'user' | 'admin';
export type UserStatus = 'active' | 'suspended';
export type Plan = 'free' | 'pro' | 'enterprise';

export interface UserRow {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  role: Role;
  status: UserStatus;
  plan: Plan;
  company: string;
  country: string;
  timezone: string;
  created_at: string;
  last_login_at: string | null;
  last_ip: string | null;
}

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: UserStatus;
  plan: Plan;
  company: string;
  country: string;
  timezone: string;
  createdAt: string;
  lastLoginAt: string | null;
}

export interface TripRow {
  id: string;
  user_id: string;
  destination: string;
  country: string;
  start_date: string;
  end_date: string | null;
  status: 'planned' | 'ongoing' | 'completed';
  budget: number;
  notes: string;
  created_at: string;
}

export interface AuditRow {
  id: number;
  user_id: string | null;
  actor_email: string;
  action: string;
  detail: string;
  ip: string;
  created_at: string;
}

export const nowIso = () => new Date().toISOString();

export const toPublicUser = (row: UserRow): PublicUser => ({
  id: row.id,
  name: row.name,
  email: row.email,
  role: row.role,
  status: row.status,
  plan: row.plan,
  company: row.company,
  country: row.country,
  timezone: row.timezone,
  createdAt: row.created_at,
  lastLoginAt: row.last_login_at,
});

export function findUserByEmail(email: string): UserRow | undefined {
  return db
    .prepare('SELECT * FROM users WHERE lower(email) = lower(?)')
    .get(email.trim()) as unknown as UserRow | undefined;
}

export function findUserById(id: string): UserRow | undefined {
  return db.prepare('SELECT * FROM users WHERE id = ?').get(id) as unknown as
    | UserRow
    | undefined;
}

export function createUser(input: {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role?: Role;
  plan?: Plan;
  company?: string;
  country?: string;
  timezone?: string;
}): UserRow {
  db.prepare(
    `INSERT INTO users (id, name, email, password_hash, role, plan, company, country, timezone, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    input.id,
    input.name,
    input.email.toLowerCase(),
    input.passwordHash,
    input.role ?? 'user',
    input.plan ?? 'free',
    input.company ?? '',
    input.country ?? '',
    input.timezone ?? 'Asia/Jakarta',
    nowIso()
  );
  return findUserById(input.id)!;
}

export function updateUserFields(
  id: string,
  fields: Partial<Pick<UserRow, 'name' | 'role' | 'status' | 'plan' | 'company' | 'country' | 'timezone' | 'password_hash' | 'last_login_at' | 'last_ip'>>
): void {
  const keys = Object.keys(fields) as Array<keyof typeof fields>;
  if (keys.length === 0) return;
  const setClause = keys.map((key) => `${key} = ?`).join(', ');
  const values = keys.map((key) => fields[key] ?? null);
  db.prepare(`UPDATE users SET ${setClause} WHERE id = ?`).run(...(values as never[]), id);
}

export function deleteUser(id: string): void {
  db.prepare('DELETE FROM users WHERE id = ?').run(id);
}

export function countUsers(): { total: number; admins: number; suspended: number; active: number } {
  const row = db
    .prepare(
      `SELECT COUNT(*) AS total,
              SUM(CASE WHEN role = 'admin' THEN 1 ELSE 0 END) AS admins,
              SUM(CASE WHEN status = 'suspended' THEN 1 ELSE 0 END) AS suspended,
              SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) AS active
       FROM users`
    )
    .get() as unknown as { total: number; admins: number | null; suspended: number | null; active: number | null };
  return {
    total: Number(row.total ?? 0),
    admins: Number(row.admins ?? 0),
    suspended: Number(row.suspended ?? 0),
    active: Number(row.active ?? 0),
  };
}

export function listUsers(options: {
  search?: string;
  role?: string;
  status?: string;
  limit: number;
  offset: number;
}): { rows: PublicUser[]; total: number } {
  const clauses: string[] = [];
  const params: string[] = [];
  if (options.search) {
    clauses.push('(lower(name) LIKE ? OR lower(email) LIKE ? OR lower(company) LIKE ?)');
    const term = `%${options.search.toLowerCase()}%`;
    params.push(term, term, term);
  }
  if (options.role === 'user' || options.role === 'admin') {
    clauses.push('role = ?');
    params.push(options.role);
  }
  if (options.status === 'active' || options.status === 'suspended') {
    clauses.push('status = ?');
    params.push(options.status);
  }
  const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
  const total = Number(
    (db.prepare(`SELECT COUNT(*) AS c FROM users ${where}`).get(...params) as { c: number }).c
  );
  const rows = db
    .prepare(`SELECT * FROM users ${where} ORDER BY created_at DESC LIMIT ? OFFSET ?`)
    .all(...params, options.limit, options.offset) as unknown as UserRow[];
  return { rows: rows.map(toPublicUser), total };
}

export function listTrips(userId: string): TripRow[] {
  return db
    .prepare('SELECT * FROM trips WHERE user_id = ? ORDER BY start_date DESC')
    .all(userId) as unknown as TripRow[];
}

export function createTrip(input: {
  id: string;
  userId: string;
  destination: string;
  country: string;
  startDate: string;
  endDate: string;
  status: string;
  budget: number;
  notes: string;
}): TripRow {
  db.prepare(
    `INSERT INTO trips (id, user_id, destination, country, start_date, end_date, status, budget, notes, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    input.id,
    input.userId,
    input.destination,
    input.country,
    input.startDate,
    input.endDate || null,
    input.status,
    input.budget,
    input.notes,
    nowIso()
  );
  return db.prepare('SELECT * FROM trips WHERE id = ?').get(input.id) as unknown as TripRow;
}

export function deleteTrip(userId: string, tripId: string): boolean {
  const result = db.prepare('DELETE FROM trips WHERE id = ? AND user_id = ?').run(tripId, userId);
  return Number(result.changes) > 0;
}

export function logActivity(input: {
  userId?: string | null;
  actorEmail: string;
  action: string;
  detail?: string;
  ip?: string;
}): void {
  db.prepare(
    'INSERT INTO activity_logs (user_id, actor_email, action, detail, ip, created_at) VALUES (?, ?, ?, ?, ?, ?)'
  ).run(
    input.userId ?? null,
    input.actorEmail,
    input.action,
    input.detail ?? '',
    input.ip ?? '',
    nowIso()
  );
}

export function listActivity(options: {
  userId?: string;
  limit: number;
  offset: number;
  search?: string;
}): { rows: AuditRow[]; total: number } {
  const clauses: string[] = [];
  const params: string[] = [];
  if (options.userId) {
    clauses.push('user_id = ?');
    params.push(options.userId);
  }
  if (options.search) {
    clauses.push('(lower(actor_email) LIKE ? OR lower(action) LIKE ? OR lower(detail) LIKE ?)');
    const term = `%${options.search.toLowerCase()}%`;
    params.push(term, term, term);
  }
  const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
  const total = Number(
    (db.prepare(`SELECT COUNT(*) AS c FROM activity_logs ${where}`).get(...params) as { c: number }).c
  );
  const rows = db
    .prepare(`SELECT * FROM activity_logs ${where} ORDER BY id DESC LIMIT ? OFFSET ?`)
    .all(...params, options.limit, options.offset) as unknown as AuditRow[];
  return { rows, total };
}

export function tripStats(): { total: number; ongoing: number; planned: number; completed: number; budget: number } {
  const row = db
    .prepare(
      `SELECT COUNT(*) AS total,
              SUM(CASE WHEN status = 'ongoing' THEN 1 ELSE 0 END) AS ongoing,
              SUM(CASE WHEN status = 'planned' THEN 1 ELSE 0 END) AS planned,
              SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) AS completed,
              COALESCE(SUM(budget), 0) AS budget
       FROM trips`
    )
    .get() as unknown as Record<string, number | null>;
  return {
    total: Number(row.total ?? 0),
    ongoing: Number(row.ongoing ?? 0),
    planned: Number(row.planned ?? 0),
    completed: Number(row.completed ?? 0),
    budget: Number(row.budget ?? 0),
  };
}

export function activityCountByDay(days: number): Array<{ date: string; count: number }> {
  const rows = db
    .prepare(
      `SELECT substr(created_at, 1, 10) AS date, COUNT(*) AS count
       FROM activity_logs
       WHERE created_at >= ?
       GROUP BY date ORDER BY date ASC`
    )
    .all(new Date(Date.now() - (days - 1) * 86400000).toISOString().slice(0, 10)) as unknown as Array<{
    date: string;
    count: number;
  }>;
  return rows.map((r) => ({ date: r.date, count: Number(r.count) }));
}
