import { NavLink } from 'react-router-dom';
import {
  BadgeCheck,
  BookOpenCheck,
  Building2,
  GraduationCap,
  ShieldCheck,
  Users,
} from 'lucide-react';

const PORTAL_ROLES = [
  {
    icon: Users,
    title: 'Students & Parents',
    detail: 'Discover verified tutors, map syllabus pacing, and track monthly fee plans.',
  },
  {
    icon: GraduationCap,
    title: 'Educators & Tutors',
    detail: 'Complete credential verification and connect with regional student queries.',
  },
  {
    icon: Building2,
    title: 'Coaching Institutes',
    detail: 'Organize batch directories, faculty transparency, and clear fee ledgers.',
  },
];

/**
 * Clean two-column glassmorphic shell for FeeFlex Login and Sign Up pages inside PublicLayout.
 */
export default function AuthPortalShell({
  mode = 'login',
  heading,
  subheading,
  children,
}) {
  const isLogin = mode === 'login';

  return (
    <main className="animate-page-enter relative min-h-[calc(100vh-72px)] overflow-x-clip bg-gradient-to-br from-slate-100 via-blue-50/50 to-indigo-50/60 py-10 sm:py-12 lg:py-16">
      {/* Subtle ambient washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-blue-200/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 right-0 h-[420px] w-[420px] rounded-full bg-indigo-200/30 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Education Portal Overview */}
          <section
            aria-label="FeeFlex education portal overview"
            className="order-2 rounded-2xl border border-white/90 bg-white/75 p-6 shadow-[0_8px_32px_rgb(15,23,42,0.04)] ring-1 ring-slate-900/5 backdrop-blur-xl sm:p-8 lg:order-1 lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-wider text-blue-700 uppercase">
              <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
              <span>FeeFlex Education Portal</span>
            </div>

            <h2 className="mt-3 font-display text-[24px] leading-snug font-bold tracking-tight text-slate-900 sm:text-[28px]">
              {isLogin
                ? 'Welcome back to your learning & fee workspace'
                : 'One verified account for modern Indian tuition'}
            </h2>

            <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600">
              {isLogin
                ? 'Sign in to manage tutor matches, syllabus schedules, and transparent monthly fee records in one place.'
                : 'Whether you are finding a trusted 1-to-1 mentor or onboarding as a verified educator, get started quickly.'}
            </p>

            <div className="mt-6 space-y-3">
              {PORTAL_ROLES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-xl border border-slate-200/80 bg-slate-50/80 p-4"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-[14px] font-semibold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[12px] leading-relaxed text-slate-600">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-slate-200/70 pt-4 text-[12px] font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <BadgeCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <span>Verified Profiles</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-blue-600" aria-hidden="true" />
                <span>256-Bit Encrypted Session</span>
              </span>
            </div>
          </section>

          {/* Right Column: Clean Auth Form Card */}
          <section
            aria-label={heading}
            className="animate-card-reveal order-1 relative overflow-hidden rounded-2xl border border-white/95 bg-white/85 p-6 shadow-[0_12px_36px_rgb(15,23,42,0.06)] ring-1 ring-slate-900/5 backdrop-blur-xl sm:p-8 lg:order-2 lg:col-span-7"
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-500"
            />

            <div className="flex flex-col justify-between gap-4 border-b border-slate-200/70 pb-5 sm:flex-row sm:items-center">
              <div>
                <h1 className="font-display text-[24px] leading-tight font-bold tracking-tight text-slate-900 sm:text-[28px]">
                  {heading}
                </h1>
                {subheading && (
                  <p className="mt-1 text-[13px] text-slate-600 sm:text-[14px]">
                    {subheading}
                  </p>
                )}
              </div>

              <nav
                aria-label="Authentication mode"
                className="inline-flex shrink-0 self-start rounded-xl border border-slate-200/80 bg-slate-100/80 p-1 sm:self-auto"
              >
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    `inline-flex h-8 items-center rounded-lg px-3.5 text-[12px] font-semibold transition-all ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`
                  }
                >
                  Log In
                </NavLink>
                <NavLink
                  to="/signup"
                  className={({ isActive }) =>
                    `inline-flex h-8 items-center rounded-lg px-3.5 text-[12px] font-semibold transition-all ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`
                  }
                >
                  Sign Up
                </NavLink>
              </nav>
            </div>

            <div className="mt-6">{children}</div>
          </section>
        </div>
      </div>
    </main>
  );
}
