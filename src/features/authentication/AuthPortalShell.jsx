import {
  BadgeCheck,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';

const PORTAL_HIGHLIGHTS = [
  {
    icon: GraduationCap,
    title: '1-on-1 & Batch Mentors',
    detail: 'CBSE, ICSE, IIT-JEE, NEET & skill coaches across 10+ cities.',
  },
  {
    icon: BadgeCheck,
    title: '100% Credential Verified',
    detail: 'Every educator profile is screened before going live.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Monthly Fees',
    detail: 'Track demo classes, schedules & fee installments effortlessly.',
  },
];

const TRUST_METRICS = [
  { value: '10+', label: 'Cities' },
  { value: '98+', label: 'Verified Tutors' },
  { value: 'Free', label: 'Demo Match' },
];

/**
 * Modern, minimal split-panel education authentication shell used by Login and Sign Up routes.
 */
export default function AuthPortalShell({
  mode = 'login',
  heading,
  subheading,
  children,
}) {
  const isLogin = mode === 'login';

  return (
    <main className="animate-page-enter relative flex min-h-[calc(100vh-72px)] items-center overflow-x-clip bg-gradient-to-br from-slate-50 via-blue-50/45 to-indigo-50/55 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Soft ambient background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 h-80 w-80 rounded-full bg-blue-200/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 -bottom-24 h-96 w-96 rounded-full bg-indigo-200/30 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-[1080px]">
        <div className="overflow-hidden rounded-3xl border border-white/90 bg-white/90 shadow-[0_24px_60px_-15px_rgba(1,41,84,0.14)] ring-1 ring-slate-900/5 backdrop-blur-xl lg:grid lg:grid-cols-12">
          {/* Left Showcase Panel — Modern Deep Navy Education Visual */}
          <aside
            aria-label="FeeFlex education platform highlights"
            className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#012954] via-[#0a366b] to-[#1e3a8a] p-8 text-white lg:col-span-5 lg:flex xl:p-10"
          >
            {/* Subtle geometric education grid & ambient glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-sky-400/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-indigo-400/20 blur-3xl"
            />

            <div className="relative">
              <h2 className="font-display text-[28px] leading-[1.2] font-bold tracking-tight text-white">
                {isLogin
                  ? 'Continue learning with verified mentors.'
                  : 'Start your verified learning journey.'}
              </h2>

              <p className="mt-3 text-[14px] leading-relaxed text-slate-200/90">
                {isLogin
                  ? 'Access matched tutors, class schedules, and smart tuition tracking from one unified portal.'
                  : 'Connect students, parents, verified tutors, and coaching institutes on one transparent platform.'}
              </p>

              <ul className="mt-8 space-y-4">
                {PORTAL_HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.title} className="flex items-start gap-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-sky-200">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-display text-[14px] font-semibold text-white">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-[12px] leading-relaxed text-slate-300">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Bottom Frosted Stat Bar */}
            <div className="relative mt-8 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
              <div className="grid grid-cols-3 divide-x divide-white/15 text-center">
                {TRUST_METRICS.map((metric) => (
                  <div key={metric.label} className="px-2">
                    <p className="font-display text-[18px] font-bold text-white tabular-nums">
                      {metric.value}
                    </p>
                    <p className="text-[11px] font-medium text-sky-200/90">{metric.label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-center gap-1.5 border-t border-white/10 pt-2.5 text-[11px] font-medium text-emerald-200">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                <span>256-Bit Encrypted Education Workspace</span>
              </div>
            </div>
          </aside>

          {/* Right Form Panel — Clean Minimalist Workspace */}
          <section
            aria-label={heading}
            className="bg-white p-6 sm:p-8 lg:col-span-7 xl:p-10"
          >
            {/* Mobile Compact Brand Banner */}
            <div className="mb-5 flex items-center justify-between gap-3 rounded-xl bg-[#012954] px-4 py-3 text-white lg:hidden">
              <div className="flex items-center gap-2 text-[12px] font-semibold">
                <BookOpen className="h-4 w-4 text-sky-300" aria-hidden="true" />
                <span>FeeFlex Education Portal</span>
              </div>
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-sky-200">
                Verified Network
              </span>
            </div>

            {/* Header */}
            <div className="border-b border-slate-100 pb-5">
              <h1 className="font-display text-[24px] leading-tight font-bold tracking-tight text-slate-900 sm:text-[28px]">
                {heading}
              </h1>
              {subheading && (
                <p className="mt-1 text-[13px] text-slate-500 sm:text-[14px]">
                  {subheading}
                </p>
              )}
            </div>

            <div className="mt-6">{children}</div>
          </section>
        </div>
      </div>
    </main>
  );
}
