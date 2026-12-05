import { useEffect } from 'react';
import {
  Clock,
  Cookie,
  EyeOff,
  FileEdit,
  FileText,
  Lock,
  Mail,
  Phone,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  UserCheck,
  UserCog,
} from 'lucide-react';

const TRUST_METRICS = [
  {
    value: '256-Bit',
    label: 'SSL Encryption',
    icon: Lock,
    topLine: 'from-blue-500 to-indigo-500',
    iconWrap: 'bg-blue-50/90 text-blue-600 ring-blue-600/15',
    cardHover: 'hover:ring-blue-500/20',
  },
  {
    value: '100%',
    label: 'GDPR Compliant',
    icon: ShieldCheck,
    topLine: 'from-emerald-500 to-teal-500',
    iconWrap: 'bg-emerald-50/90 text-emerald-600 ring-emerald-600/15',
    cardHover: 'hover:ring-emerald-500/20',
  },
  {
    value: 'Zero',
    label: 'Data Selling',
    icon: EyeOff,
    topLine: 'from-indigo-500 to-violet-500',
    iconWrap: 'bg-indigo-50/90 text-indigo-600 ring-indigo-600/15',
    cardHover: 'hover:ring-indigo-500/20',
  },
  {
    value: 'Secure',
    label: 'User Control',
    icon: SlidersHorizontal,
    topLine: 'from-sky-500 to-blue-500',
    iconWrap: 'bg-sky-50/90 text-sky-600 ring-sky-600/15',
    cardHover: 'hover:ring-sky-500/20',
  },
];

const PRIVACY_SAFEGUARDS = [
  {
    title: 'Identity Anonymity',
    description:
      'Initial connection steps conceal precise personal details from standard visitors until explicitly authorized by you.',
    icon: UserCheck,
  },
  {
    title: 'Information Rectification',
    description:
      'Users maintain complete system rights to update, extract, or request total removal of profile files at any point via dashboard tools.',
    icon: FileEdit,
  },
  {
    title: 'Cookie Minimization',
    description:
      'We trace basic functional configuration parameters simply to preserve portal state layers, never following user actions outside our domain.',
    icon: Cookie,
  },
];

const GRIEVANCE_DETAILS = [
  {
    label: 'Designated Desk',
    value: 'Grievance & Compliance Officer',
    icon: UserCog,
  },
  {
    label: 'Target Resolution Time',
    value: 'Within 24 to 48 Hours',
    icon: Clock,
  },
  {
    label: 'Grievance Email ID',
    value: 'support@nexasofttechnology.com',
    href: 'mailto:support@nexasofttechnology.com',
    icon: Mail,
  },
  {
    label: 'Direct Escalation Helpline',
    value: '+91 7567574758',
    href: 'tel:+917567574758',
    icon: Phone,
  },
];

/**
 * FeeFlex Privacy Policy & Compliance page matching the Services and Tutors glassmorphic theme.
 */
export default function PrivacyPolicyPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <main className="animate-page-enter relative min-h-screen overflow-x-clip bg-gradient-to-br from-slate-100 via-blue-50/50 to-indigo-50/60 pb-16">
      {/* Subtle ambient mesh washes matching Tutors & Services pages */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-blue-200/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 right-0 h-[420px] w-[420px] rounded-full bg-indigo-200/30 blur-3xl"
      />

      {/* Light Glass Hero Banner matching ServicesPage & TutorsPage */}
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
              <span>Legal &amp; Data Protection</span>
            </div>

            <h1 className="mt-3 font-display text-[32px] leading-tight font-bold tracking-tight text-slate-900 sm:text-[40px]">
              Privacy Policy
            </h1>

            <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600 sm:text-[16px]">
              Your privacy is paramount. Learn how FeeFlex Education, managed by{' '}
              <strong className="font-semibold text-slate-900">
                Nexasoft Technologies Pvt Ltd
              </strong>
              , gathers, manages, safeguards, and respects your data parameters across our portal.
            </p>

            <div className="mt-5 inline-flex flex-wrap items-center divide-y divide-slate-300/70 rounded-lg border border-slate-300/70 bg-white/45 backdrop-blur-xs sm:divide-x sm:divide-y-0">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] text-slate-700 tabular-nums">
                <Lock className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-slate-900">256-Bit</strong> SSL Encryption
                </span>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] text-slate-700">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                <span>GDPR Compliant &amp; Zero Data Selling</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main 1440px Content Container */}
      <div className="relative mx-auto max-w-[1440px] space-y-6 px-4 pt-6 sm:px-6 lg:px-8">
        {/* 4 Security & Trust Highlight Cards */}
        <section aria-label="Privacy protection highlights" className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {TRUST_METRICS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <article
                key={item.label}
                style={{ animationDelay: `${Math.min(idx * 60, 240)}ms` }}
                className={`animate-card-reveal group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/90 bg-white/80 p-5 shadow-[0_8px_28px_rgb(15,23,42,0.04)] ring-1 ring-slate-900/5 backdrop-blur-xl transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/95 hover:shadow-[0_18px_36px_-12px_rgba(37,99,235,0.12)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6 ${item.cardHover}`}
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-75 transition-opacity group-hover:opacity-100 ${item.topLine}`}
                />
                <div className="flex items-center justify-between gap-3">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ${item.iconWrap}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>
                <div className="mt-4">
                  <p className="font-display text-[22px] leading-tight font-bold tracking-tight text-slate-900 sm:text-[26px]">
                    {item.value}
                  </p>
                  <p className="mt-1 text-[13px] font-medium text-slate-600">
                    {item.label}
                  </p>
                </div>
              </article>
            );
          })}
        </section>

        {/* Data Protection Philosophy & Privacy Safeguards Bento Card */}
        <article className="animate-card-reveal group relative overflow-hidden rounded-2xl border border-white/90 bg-white/80 p-6 shadow-[0_8px_28px_rgb(15,23,42,0.04)] ring-1 ring-slate-900/5 backdrop-blur-xl transition-all duration-300 ease-out hover:bg-white/95 hover:ring-blue-500/20 sm:p-8">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 opacity-75 transition-opacity group-hover:opacity-100"
          />

          <div className="flex flex-col gap-4 border-b border-slate-200/70 pb-5 sm:flex-row sm:items-center">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50/90 text-blue-600 ring-1 ring-blue-600/15">
              <FileText className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-[22px] leading-snug font-bold tracking-tight text-slate-900 sm:text-[24px]">
                Data Protection Philosophy
              </h2>
              <p className="mt-0.5 text-[13px] font-medium text-blue-700">
                Minimal collection, strict confidentiality, and bank-grade settlement isolation
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-4 text-[14px] leading-relaxed text-slate-600 sm:text-[15px] lg:col-span-7">
              <p>
                At FeeFlex Education (a brand of Nexasoft Technologies Pvt Ltd), we recognize that
                academic directory platforms handle deeply personal parameters—including identity
                credentials, qualification sheets, contact maps, and explicit tuition ledger logs.
                We treat this data as highly confidential operational assets that belong entirely
                to the user.
              </p>
              <p>
                We exclusively collect details required to establish clean matches between students
                and verified instructional centers. This includes name, educational requirements,
                communication lines, and localized geography details. No transactional or billing
                card logs are directly structured onto our baseline hardware nodes; everything
                handles through bank-grade settlement partners managed by Nexasoft Technologies Pvt
                Ltd.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="mb-4 flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50/90 text-indigo-600 ring-1 ring-indigo-600/15">
                  <Shield className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="font-display text-[17px] font-bold text-slate-900">
                  Privacy Safeguards
                </h3>
              </div>

              <div className="space-y-3">
                {PRIVACY_SAFEGUARDS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 transition-colors hover:border-indigo-200/80 hover:bg-white"
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50/90 text-indigo-600 ring-1 ring-indigo-600/15">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div>
                          <h4 className="font-display text-[14px] font-semibold text-slate-900">
                            {item.title}
                          </h4>
                          <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </article>

        {/* Grievance Redressal Mechanism Bento Card */}
        <article className="animate-card-reveal group relative overflow-hidden rounded-2xl border border-white/90 bg-white/80 p-6 shadow-[0_8px_28px_rgb(15,23,42,0.04)] ring-1 ring-slate-900/5 backdrop-blur-xl transition-all duration-300 ease-out hover:bg-white/95 hover:ring-emerald-500/20 sm:p-8">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 opacity-75 transition-opacity group-hover:opacity-100"
          />

          <div className="flex flex-col gap-4 border-b border-slate-200/70 pb-5 sm:flex-row sm:items-center">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50/90 text-emerald-600 ring-1 ring-emerald-600/15">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-[22px] leading-snug font-bold tracking-tight text-slate-900 sm:text-[24px]">
                Grievance Redressal Mechanism
              </h2>
              <p className="mt-0.5 text-[13px] font-medium text-emerald-700">
                Dedicated compliance escalation &amp; user support channel
              </p>
            </div>
          </div>

          <p className="mt-5 max-w-3xl text-[14px] leading-relaxed text-slate-600 sm:text-[15px]">
            In accordance with applicable Information Technology Rules and Data Protection
            Regulations, if you have any questions, concerns, or complaints regarding data privacy,
            account security, or platform compliance, you may directly contact the Grievance Officer
            at Nexasoft Technologies Pvt Ltd.
          </p>

          <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {GRIEVANCE_DETAILS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-start gap-3.5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 transition-colors hover:border-blue-200/80 hover:bg-white"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50/90 text-emerald-600 ring-1 ring-emerald-600/15">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <dt className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-[14px] font-semibold text-slate-900 break-words sm:text-[15px]">
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-blue-700 transition-colors hover:text-blue-800 hover:underline"
                        >
                          {item.value}
                        </a>
                      ) : (
                        item.value
                      )}
                    </dd>
                  </div>
                </div>
              );
            })}
          </dl>
        </article>
      </div>
    </main>
  );
}
