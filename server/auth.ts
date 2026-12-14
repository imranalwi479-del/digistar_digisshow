import type { ExpressAuthConfig } from '@auth/express';
import Credentials from '@auth/core/providers/credentials';
import bcrypt from 'bcryptjs';
import { findUserByEmail, logActivity, nowIso, updateUserFields, type Role } from './db';

export interface AppSessionUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: 'active' | 'suspended';
  plan: 'free' | 'pro' | 'enterprise';
}

export const authConfig: ExpressAuthConfig = {
  trustHost: true,
  secret: process.env.AUTH_SECRET,
  basePath: '/api/auth',
  session: { strategy: 'jwt' as const, maxAge: 60 * 60 * 24 * 7 },
  pages: { signIn: '/masuk' },
  providers: [
    Credentials({
      name: 'Email dan kata sandi',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Kata sandi', type: 'password' },
      },
      async authorize(credentials, request) {
        const email = String(credentials?.email ?? '').trim();
        const password = String(credentials?.password ?? '');
        if (!email || !password) return null;

        const user = findUserByEmail(email);
        if (!user) return null;

        const valid = await bcrypt.compare(password, user.password_hash);
        if (!valid) return null;
        if (user.status === 'suspended') {
          throw new Error('Akun ditangguhkan. Hubungi administrator.');
        }

        const ip =
          (request?.headers?.get('x-forwarded-for')?.split(',')[0].trim() ?? '') || 'lokal';
        updateUserFields(user.id, { last_login_at: nowIso(), last_ip: ip });
        logActivity({
          userId: user.id,
          actorEmail: user.email,
          action: 'auth.login',
          detail: 'Masuk melalui halaman sign in',
          ip,
        });

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          status: user.status,
          plan: user.plan,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        const claims = user as unknown as Record<string, unknown>;
        token.id = claims.id ?? user.id;
        token.name = user.name;
        token.email = user.email;
        token.role = claims.role;
        token.status = claims.status;
        token.plan = claims.plan;
      }
      return token;
    },
    async session({ session, token }) {
      const appUser: AppSessionUser = {
        id: String(token.id ?? ''),
        name: String(token.name ?? ''),
        email: String(token.email ?? ''),
        role: (token.role as Role) ?? 'user',
        status: (token.status as AppSessionUser['status']) ?? 'active',
        plan: (token.plan as AppSessionUser['plan']) ?? 'free',
      };
      Object.assign(session.user, appUser);
      return session;
    },
  },
};
