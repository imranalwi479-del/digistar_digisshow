import React, { useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Compass,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
  User,
} from 'lucide-react';
import { useAuth } from '../auth/AuthProvider';
import { apiPost } from '../lib/api';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const Field: React.FC<{
  id: string;
  label: string;
  type: string;
  value: string;
  onChange: (value: string) => void;
  icon: React.ReactNode;
  placeholder: string;
  autoComplete: string;
  trailing?: React.ReactNode;
}> = ({ id, label, type, value, onChange, icon, placeholder, autoComplete, trailing }) => (
  <div>
    <label htmlFor={id} className="block text-xs font-semibold tracking-wide text-[#263F35]">
      {label}
    </label>
    <div className="relative mt-1.5">
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#68765A]" aria-hidden="true">
        {icon}
      </span>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required
        className="w-full rounded-xl border border-[#D7DDCE] bg-[#FAF8F3] py-2.5 pl-10 pr-10 text-sm text-[#263F35] placeholder:text-[#68765A]/70 focus:border-[#263F35] focus:outline-none focus:ring-2 focus:ring-[#B49A67]/30"
      />
      {trailing && <span className="absolute right-2 top-1/2 -translate-y-1/2">{trailing}</span>}
    </div>
  </div>
);

const PASSWORD_RULES = [
  { label: 'Minimal 8 karakter', test: (value: string) => value.length >= 8 },
  { label: 'Mengandung huruf', test: (value: string) => /[A-Za-z]/.test(value) },
  { label: 'Mengandung angka', test: (value: string) => /[0-9]/.test(value) },
];

export const AuthPage: React.FC<{ mode: 'signin' | 'signup' }> = ({ mode }) => {
  const { user, loading, signIn } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const nextPath = params.get('next') || (user?.role === 'admin' ? '/admin' : '/dashboard');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (!loading && user) {
    return <Navigate to={nextPath} replace />;
  }

  const isSignUp = mode === 'signup';

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);

    if (isSignUp && name.trim().length < 2) {
      setError('Nama minimal 2 karakter.');
      return;
    }
    if (!EMAIL_RE.test(email.trim())) {
      setError('Format email tidak valid.');
      return;
    }
    if (isSignUp && PASSWORD_RULES.some((rule) => !rule.test(password))) {
      setError('Kata sandi belum memenuhi semua syarat.');
      return;
    }
    if (!isSignUp && password.length === 0) {
      setError('Kata sandi wajib diisi.');
      return;
    }

    setBusy(true);
    try {
      if (isSignUp) {
        await apiPost('/api/signup', { name: name.trim(), email: email.trim(), password });
        const loginError = await signIn(email.trim(), password);
        if (loginError) throw new Error(loginError);
      } else {
        const loginError = await signIn(email.trim(), password);
        if (loginError) throw new Error(loginError);
      }
      navigate(nextPath, { replace: true });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Terjadi kesalahan. Coba lagi.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid min-h-screen bg-[#F3EFE5] lg:grid-cols-[1.05fr_1fr]">
      {/* Editorial brand panel */}
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#263F35] p-10 text-[#F3EFE5] lg:flex xl:p-14">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, #B49A67 0%, transparent 42%), radial-gradient(circle at 80% 75%, #68765A 0%, transparent 48%)',
          }}
        />
        <div className="relative">
          <Link to="/" className="font-editorial text-3xl font-semibold tracking-tight">
            Navora
          </Link>
          <p className="mt-2 text-xs uppercase tracking-[0.22em] text-[#B49A67]">
            #temanterbangmu
          </p>
        </div>

        <div className="relative max-w-md">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D7DDCE]/80">
            Platform perjalanan terkurasi
          </p>
          <h1 className="mt-4 font-editorial text-4xl font-semibold leading-[1.15] text-balance">
            Satu akun untuk seluruh rencana perjalanan Anda.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#D7DDCE]/90">
            Simpan paspor perjalanan, jurnal, checklist, dan rencana trip dalam satu
            dashboard yang siap dipakai offline.
          </p>

          <ul className="mt-8 space-y-3 text-sm text-[#D7DDCE]">
            {[
              'Sesi aman dengan Auth.js dan cookie HttpOnly',
              'Dashboard pengguna dengan itinerary dan anggaran',
              'Panel superadmin untuk pengguna, peran, dan audit',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#B49A67]/20 text-[#B49A67]">
                  <Check className="h-3 w-3" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex items-center gap-6 border-t border-[#F3EFE5]/15 pt-6 text-xs text-[#D7DDCE]/80">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#B49A67]" aria-hidden="true" />
            Enkripsi bcrypt
          </span>
          <span className="inline-flex items-center gap-2">
            <Compass className="h-4 w-4 text-[#B49A67]" aria-hidden="true" />
            Offline-first
          </span>
        </div>
      </aside>

      {/* Form panel */}
      <main className="flex items-center justify-center px-5 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <div className="flex items-center justify-between lg:hidden">
            <Link to="/" className="font-editorial text-2xl font-semibold text-[#263F35]">
              Navora
            </Link>
            <Link to="/" className="text-xs font-medium text-[#68765A] hover:text-[#263F35]">
              Kembali ke aplikasi
            </Link>
          </div>

          <div className="mt-8 rounded-2xl border border-[#D7DDCE] bg-[#FAF8F3] p-6 shadow-[0_18px_50px_-35px_rgba(38,63,53,0.55)] sm:p-8 lg:mt-0">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#947B4B]">
              {isSignUp ? 'Buat akun baru' : 'Selamat datang kembali'}
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#263F35]">
              {isSignUp ? 'Daftar ke Navora' : 'Masuk ke Navora'}
            </h2>
            <p className="mt-2 text-sm text-[#68765A]">
              {isSignUp
                ? 'Gratis. Tanpa kartu kredit. Data perjalanan tersimpan di akun Anda.'
                : 'Gunakan email dan kata sandi akun Anda.'}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              {error && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
                >
                  {error}
                </p>
              )}

              {isSignUp && (
                <Field
                  id="name"
                  label="Nama lengkap"
                  type="text"
                  value={name}
                  onChange={setName}
                  icon={<User className="h-4 w-4" />}
                  placeholder="Nama Anda"
                  autoComplete="name"
                />
              )}

              <Field
                id="email"
                label="Email"
                type="email"
                value={email}
                onChange={setEmail}
                icon={<Mail className="h-4 w-4" />}
                placeholder="nama@email.com"
                autoComplete="email"
              />

              <Field
                id="password"
                label="Kata sandi"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={setPassword}
                icon={<Lock className="h-4 w-4" />}
                placeholder="••••••••"
                autoComplete={isSignUp ? 'new-password' : 'current-password'}
                trailing={
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                    className="rounded-md p-1.5 text-[#68765A] hover:bg-[#E6EAE0] hover:text-[#263F35]"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                }
              />

              {isSignUp && (
                <ul className="grid gap-1.5 text-[11px] text-[#68765A]">
                  {PASSWORD_RULES.map((rule) => {
                    const passed = rule.test(password);
                    return (
                      <li key={rule.label} className="flex items-center gap-1.5">
                        <span
                          className={`flex h-3.5 w-3.5 items-center justify-center rounded-full ${
                            passed ? 'bg-[#68765A] text-[#F3EFE5]' : 'bg-[#D7DDCE] text-transparent'
                          }`}
                          aria-hidden="true"
                        >
                          <Check className="h-2.5 w-2.5 stroke-[3]" />
                        </span>
                        <span className={passed ? 'text-[#263F35]' : ''}>{rule.label}</span>
                      </li>
                    );
                  })}
                </ul>
              )}

              <button
                type="submit"
                disabled={busy}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#263F35] px-4 py-3 text-sm font-semibold text-[#F3EFE5] transition-colors hover:bg-[#1B2E26] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {busy ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Memproses…
                  </>
                ) : (
                  <>
                    {isSignUp ? 'Buat akun' : 'Masuk'}
                    <ArrowRight className="h-4 w-4 text-[#B49A67]" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>

            <p className="mt-5 border-t border-[#D7DDCE] pt-4 text-center text-xs text-[#68765A]">
              {isSignUp ? 'Sudah punya akun? ' : 'Belum punya akun? '}
              <Link
                to={isSignUp ? '/masuk' : '/daftar'}
                className="font-semibold text-[#263F35] underline decoration-[#B49A67] decoration-2 underline-offset-2 hover:text-[#947B4B]"
              >
                {isSignUp ? 'Masuk di sini' : 'Daftar gratis'}
              </Link>
            </p>
          </div>

          <p className="mt-6 text-center text-[11px] leading-relaxed text-[#68765A] lg:text-left">
            Dengan melanjutkan, Anda menyetujui kebijakan penggunaan dan pemrosesan data
            akun Navora.
          </p>
        </div>
      </main>
    </div>
  );
};
