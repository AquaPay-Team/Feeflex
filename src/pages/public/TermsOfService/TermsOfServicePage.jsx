import { useEffect } from 'react';
import {
  BadgeCheck,
  Clock,
  Eye,
  FileCheck2,
  FileText,
  KeyRound,
  Mail,
  MessageSquareWarning,
  Phone,
  Scale,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  UserCog,
} from 'lucide-react';

const TERMS_METRICS = [
  {
    value: 'Valid',
    label: 'User Framework',
    icon: FileCheck2,
    topLine: 'from-blue-500 to-indigo-500',
    iconWrap: 'bg-blue-50/90 text-blue-600 ring-blue-600/15',
    cardHover: 'hover:ring-blue-500/20',
  },
  {
    value: 'Fair',
    label: 'Listing Parameters',
    icon: Scale,
    topLine: 'from-emerald-500 to-teal-500',
    iconWrap: 'bg-emerald-50/90 text-emerald-600 ring-emerald-600/15',
    cardHover: 'hover:ring-emerald-500/20',
  },
  {
    value: 'Verified',
    label: 'Account Security',
    icon: BadgeCheck,
    topLine: 'from-indigo-500 to-violet-500',
    iconWrap: 'bg-indigo-50/90 text-indigo-600 ring-indigo-600/15',
    cardHover: 'hover:ring-indigo-500/20',
  },
  {
    value: 'Transparent',
    label: 'Usage Integrity',
    icon: Eye,
    topLine: 'from-sky-500 to-blue-500',
    iconWrap: 'bg-sky-50/90 text-sky-600 ring-sky-600/15',
    cardHover: 'hover:ring-sky-500/20',
  },
];

const CORE_TERMS = [
  {
    title: 'Account Integrity',
    description:
      'Users must shield account access keys and assume entire operational liability for all activities logged through their terminal panels.',
    icon: KeyRound,
  },
  {
    title: 'Intermediation Boundaries',
    description:
      'FeeFlex Education structures the infrastructure to check, map, and view details but does not directly supervise private remote or physical sessions.',
    icon: SlidersHorizontal,
  },
  {
    title: 'Content Parameters',
    description:
      'Reviews, comments, or data posted through community portals must not violate regional regulations or contain abusive text strings.',
    icon: MessageSquareWarning,
  },
];

const GRIEVANCE_DETAILS = [
  {
    label: 'Nodal Desk',
    value: 'Grievance & Terms Nodal Desk',
    icon: UserCog,
  },
  {
    label: 'Resolution SLA',
    value: 'Within 24 to 48 Hours',
    icon: Clock,
  },
  {
    label: 'Official Escalation Email',
    value: 'support@nexasofttechnology.com',
    href: 'mailto:support@nexasofttechnology.com',
    icon: Mail,
  },
  {
    label: 'Direct Support Line',
    value: '+91 7567574758',
    href: 'tel:+917567574758',
    icon: Phone,
  },
];

/**
 * FeeFlex Terms of Service page matching the Services, Tutors, and Privacy Policy glassmorphic theme.
 */
export default function TermsOfServicePage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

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
              <span>Legal &amp; Platform Terms</span>
            </div>

            <h1 className="mt-3 font-display text-[32px] leading-tight font-bold tracking-tight text-slate-900 sm:text-[40px]">
              Terms of Service
            </h1>

            <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600 sm:text-[16px]">
              Operating framework parameters governing user actions, authentication rules, and
              systemic responsibilities on FeeFlex Education, owned and operated by{' '}
              <strong className="font-semibold text-slate-900">
                Nexasoft Technologies Pvt Ltd
              </strong>
              .
            </p>

            <div className="mt-5 inline-flex flex-wrap items-center divide-y divide-slate-300/70 rounded-lg border border-slate-300/70 bg-white/45 backdrop-blur-xs sm:divide-x sm:divide-y-0">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] text-slate-700">
                <Scale className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                <span>Valid User Framework</span>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] text-slate-700">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                <span>Verified Account Security &amp; Usage Integrity</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main 1440px Content Container */}
      <div className="relative mx-auto max-w-[1440px] space-y-6 px-4 pt-6 sm:px-6 lg:px-8">
        {/* 4 Key Terms Highlight Cards */}
        <section aria-label="Terms of service highlights" className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {TERMS_METRICS.map((item, idx) => {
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
                  <p className="mt-1 text-[13px] font-medium text-slate-600">{item.label}</p>
                </div>
              </article>
            );
          })}
        </section>

        {/* Platform Participation Rules & Core Terms Overview Bento Card */}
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
                Platform Participation Rules
              </h2>
              <p className="mt-0.5 text-[13px] font-medium text-blue-700">
                Standards for educator listings, student interactions, and account conduct
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-4 text-[14px] leading-relaxed text-slate-600 sm:text-[15px] lg:col-span-7">
              <p>
                By logging into FeeFlex Education (a brand of Nexasoft Technologies Pvt Ltd), users
                accept explicit structural terms designed to preserve professional interaction
                across our community. This portal serves as an interactive bridge matching students
                to registered local institutes and freelance subject tutors.
              </p>
              <p>
                All registered educators are required to display accurate professional backgrounds,
                certification metrics, and fee plans. Misrepresentation of execution standards,
                fake background files, or disruptive platform actions will result in immediate
                termination of account nodes from our discovery index by Nexasoft Technologies Pvt
                Ltd.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="mb-4 flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50/90 text-indigo-600 ring-1 ring-indigo-600/15">
                  <Shield className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="font-display text-[17px] font-bold text-slate-900">
                  Core Terms Overview
                </h3>
              </div>

              <div className="space-y-3">
                {CORE_TERMS.map((item) => {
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

        {/* Dispute Resolution & Grievance Redressal Bento Card */}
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
                Dispute Resolution &amp; Grievance Redressal
              </h2>
              <p className="mt-0.5 text-[13px] font-medium text-emerald-700">
                Statutory compliance &amp; nodal escalation channel
              </p>
            </div>
          </div>

          <p className="mt-5 max-w-3xl text-[14px] leading-relaxed text-slate-600 sm:text-[15px]">
            In accordance with statutory mandates under the Consumer Protection and Information
            Technology Acts, users may escalate service discrepancies, terms violations, or account
            disputes directly to the Grievance Officer at Nexasoft Technologies Pvt Ltd.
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
