import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Lock, LogIn, ShieldCheck } from 'lucide-react';
import { usePublicLayout } from '@/layouts/PublicLayout';

/**
 * Tutor Portal Login page matching the FeeFlex Services & Tutors glassmorphic theme.
 */
export default function LoginPage() {
  const { showToast } = usePublicLayout() || {};
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!password.trim()) {
      setErrorMsg('Please enter your password.');
      return;
    }
    setErrorMsg('');
    showToast?.(`Signed in as ${email.trim()}. Redirecting to Tutor Dashboard...`);
  };

  return (
    <main className="animate-page-enter relative min-h-screen overflow-x-clip bg-gradient-to-br from-slate-100 via-blue-50/50 to-indigo-50/60 pb-16">
      {/* Subtle ambient mesh washes matching Services & Tutors pages */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-blue-200/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 right-0 h-[420px] w-[420px] rounded-full bg-indigo-200/30 blur-3xl"
      />

      {/* Light Glass Hero Banner */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white/75 backdrop-blur-xl">
        <img
          src="/images/services-hero-bg.svg"
          alt=""
          aria-hidden="true"
          className="animate-services-bg pointer-events-none absolute inset-0 h-full w-full object-cover object-right select-none motion-reduce:animate-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/75 to-transparent"
        />

        <div className="relative mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-wider text-indigo-700 uppercase">
              <span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-indigo-600" />
              <span>Educator Access</span>
            </div>

            <h1 className="mt-3 font-display text-[32px] leading-tight font-bold tracking-tight text-slate-900 sm:text-[40px]">
              Tutor Portal Login
            </h1>

            <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600 sm:text-[16px]">
              Sign in to manage student enquiries, demo schedules, fee structures, and payouts.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-slate-300/70 bg-white/45 px-3.5 py-1.5 text-[13px] text-slate-700 backdrop-blur-xs">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
              <span>256-Bit Encrypted Session</span>
            </div>
          </div>
        </div>
      </section>

      {/* Sign In Card */}
      <div className="relative mx-auto max-w-md px-4 pt-10 sm:px-6">
        <article className="animate-card-reveal relative overflow-hidden rounded-2xl border border-white/90 bg-white/80 p-6 shadow-[0_8px_28px_rgb(15,23,42,0.04)] ring-1 ring-slate-900/5 backdrop-blur-xl sm:p-8">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-500"
          />

          <div className="flex items-center gap-3.5 border-b border-slate-200/70 pb-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50/90 text-blue-600 ring-1 ring-blue-600/15">
              <LogIn className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-[20px] leading-snug font-bold tracking-tight text-slate-900 uppercase sm:text-[22px]">
                Sign In to Account
              </h2>
              <p className="text-[12px] text-slate-500">Enter your registered educator credentials</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            {errorMsg && (
              <div
                role="alert"
                className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-[13px] font-medium text-rose-700"
              >
                {errorMsg}
              </div>
            )}

            <div>
              <label
                htmlFor="login-email"
                className="block text-[13px] font-medium text-slate-700"
              >
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Enter your email"
                className="mt-1.5 h-11 w-full rounded-xl border border-slate-200/90 bg-white/90 px-3.5 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none"
                required
              />
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="block text-[13px] font-medium text-slate-700"
              >
                Password
              </label>
              <div className="relative mt-1.5">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="Enter password"
                  className="h-11 w-full rounded-xl border border-slate-200/90 bg-white/90 pr-11 pl-3.5 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-slate-400 hover:text-slate-700"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-[14px] font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>Access Dashboard</span>
            </button>
          </form>

          <p className="mt-5 border-t border-slate-200/70 pt-4 text-center text-[13px] text-slate-600">
            New to FeeFlex?{' '}
            <Link to="/signup" className="font-semibold text-blue-700 hover:underline">
              Register as a Tutor
            </Link>
          </p>
        </article>
      </div>
    </main>
  );
}
