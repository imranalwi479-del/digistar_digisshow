export type Role = 'user' | 'admin';
export type UserStatus = 'active' | 'suspended';
export type Plan = 'free' | 'pro' | 'enterprise';
export type TripStatus = 'planned' | 'ongoing' | 'completed';

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: UserStatus;
  plan: Plan;
}

export interface ProfileUser extends SessionUser {
  company: string;
  country: string;
  timezone: string;
  createdAt: string;
  lastLoginAt: string | null;
}

export interface Trip {
  id: string;
  destination: string;
  country: string;
  start_date: string;
  end_date: string | null;
  status: TripStatus;
  budget: number;
  notes: string;
  created_at: string;
}

export interface AuditLog {
  id: number;
  user_id: string | null;
  actor_email: string;
  action: string;
  detail: string;
  ip: string;
  created_at: string;
}

export interface TripSummary {
  trips: number;
  completed: number;
  planned: number;
  budget: number;
  activities: number;
}

export interface UserOverview {
  user: ProfileUser;
  stats: TripSummary;
  recentActivity: AuditLog[];
}

export interface AdminOverview {
  users: { total: number; admins: number; suspended: number; active: number };
  trips: { total: number; ongoing: number; planned: number; completed: number; budget: number };
  activity: Array<{ date: string; count: number }>;
  recentUsers: ProfileUser[];
  recentActivity: AuditLog[];
}
