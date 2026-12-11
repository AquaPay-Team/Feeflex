import { useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Award,
  BadgeCheck,
  Calculator,
  CalendarX2,
  ChevronDown,
  Clock,
  Compass,
  Cookie,
  Database,
  ExternalLink,
  Eye,
  EyeOff,
  FileCheck2,
  FileEdit,
  FileText,
  FolderSearch,
  Globe,
  GraduationCap,
  KeyRound,
  Lock,
  Mail,
  MessageSquareWarning,
  Phone,
  Scale,
  ServerCrash,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  UserCheck,
  UserCog,
  Users,
} from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import Reveal from '@/components/common/Reveal';
import { COMPLIANCE_NAV_LINKS } from '@/data/complianceData';

export const COMPLIANCE_ICONS = {
  alertCircle: AlertCircle,
  alertTriangle: AlertTriangle,
  award: Award,
  badgeCheck: BadgeCheck,
  calculator: Calculator,
  calendarX: CalendarX2,
  clock: Clock,
  compass: Compass,
  cookie: Cookie,
  database: Database,
  externalLink: ExternalLink,
  eye: Eye,
  eyeOff: EyeOff,
  fileCheck: FileCheck2,
  fileEdit: FileEdit,
  folderSearch: FolderSearch,
  globe: Globe,
  graduationCap: GraduationCap,
  keyRound: KeyRound,
  lock: Lock,
  mail: Mail,
  messageWarning: MessageSquareWarning,
  phone: Phone,
  scale: Scale,
  serverCrash: ServerCrash,
  shield: Shield,
  shieldCheck: ShieldCheck,
  sliders: SlidersHorizontal,
  trendingUp: TrendingUp,
  userCheck: UserCheck,
  userCog: UserCog,
  users: Users,
};

/**
 * Shared architectural surface card with smooth hover / keyboard focus-within elevation
 * and subtle text motion support.
 */
export function SurfaceCard({
  as: Component = 'article',
  interactive = false,
  className = '',
  children,
}) {
  const interactiveClasses = interactive
    ? 'transition-[transform,border-color,background-color,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.01] hover:border-slate-300 hover:bg-white hover:shadow-[0_20px_44px_-14px_rgba(15,23,42,0.14)] focus-within:-translate-y-1.5 focus-within:border-slate-300 focus-within:bg-white motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100'
    : 'transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_16px_34px_-14px_rgba(15,23,42,0.1)] motion-reduce:transition-none motion-reduce:hover:translate-y-0';

  return (
    <Component
      className={`group relative overflow-hidden rounded-[22px] border border-slate-200/90 bg-white/85 backdrop-blur-xl shadow-[0_10px_28px_-14px_rgba(15,23,42,0.08)] ${interactiveClasses} ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-0 transition-all duration-700 ease-out group-hover:left-[120%] group-hover:opacity-100 motion-reduce:hidden"
      />
      {children}
    </Component>
  );
}

const FLOATING_DOTS = [
  {
    className:
      'top-12 right-[18%] h-3 w-3 bg-sky-400/60 shadow-[0_0_16px_rgba(56,189,248,0.65)]',
    animation: 'animate-[tutor-float_6s_ease-in-out_infinite]',
    delay: '0s',
  },
  {
    className:
      'top-20 right-[34%] h-2 w-2 bg-indigo-400/55 shadow-[0_0_12px_rgba(129,140,248,0.55)]',
    animation: 'animate-[tutor-drift_9s_ease-in-out_infinite]',
    delay: '0.8s',
  },
  {
    className:
      'top-1/3 right-[10%] h-2.5 w-2.5 bg-blue-500/45 shadow-[0_0_14px_rgba(59,130,246,0.5)]',
    animation: 'animate-[tutor-float_7.5s_ease-in-out_infinite]',
    delay: '1.4s',
  },
  {
    className:
      'top-1/2 right-[24%] h-3.5 w-3.5 bg-indigo-400/50 shadow-[0_0_18px_rgba(129,140,248,0.6)]',
    animation: 'animate-[tutor-glow_6.5s_ease-in-out_infinite]',
    delay: '2.1s',
  },
  {
    className:
      'top-[44%] right-[42%] hidden h-2 w-2 bg-sky-500/50 shadow-[0_0_12px_rgba(14,165,233,0.5)] sm:block',
    animation: 'animate-[tutor-float_8s_ease-in-out_infinite]',
    delay: '2.7s',
  },
  {
    className: 'bottom-24 right-[15%] h-2 w-2 bg-[#012954]/35',
    animation: 'animate-[tutor-drift_10s_ease-in-out_infinite]',
    delay: '1.1s',
  },
  {
    className:
      'bottom-14 right-[29%] h-3 w-3 bg-sky-400/50 shadow-[0_0_16px_rgba(56,189,248,0.55)]',
    animation: 'animate-[tutor-float_7s_ease-in-out_infinite]',
    delay: '3.2s',
  },
  {
    className: 'bottom-20 right-[46%] hidden h-2 w-2 bg-indigo-500/40 lg:block',
    animation: 'animate-[tutor-glow_8.5s_ease-in-out_infinite]',
    delay: '0.4s',
  },
  {
    className: 'top-14 left-[48%] hidden h-2 w-2 bg-sky-400/45 lg:block',
    animation: 'animate-[tutor-float_9s_ease-in-out_infinite]',
    delay: '1.9s',
  },
  {
    className:
      'bottom-10 right-[8%] h-2.5 w-2.5 bg-blue-400/50 shadow-[0_0_14px_rgba(96,165,250,0.55)]',
    animation: 'animate-[tutor-drift_11s_ease-in-out_infinite]',
    delay: '2.5s',
  },
  {
    className: 'top-[28%] right-[28%] h-1.5 w-1.5 bg-[#012954]/30',
    animation: 'animate-[tutor-float_6.5s_ease-in-out_infinite]',
    delay: '3.6s',
  },
  {
    className: 'top-[68%] right-[36%] hidden h-2 w-2 bg-sky-500/45 sm:block',
    animation: 'animate-[tutor-glow_7s_ease-in-out_infinite]',
    delay: '1.5s',
  },
];

/**
 * Simple, lightweight animated background shared across all privacy and compliance hero sections.
 */
export function ComplianceBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Drifting & pulsing ambient gradient washes */}
      <div className="animate-[tutor-drift_12s_ease-in-out_infinite] absolute -top-28 -left-20 h-96 w-96 rounded-full bg-sky-300/35 blur-[95px] motion-reduce:animate-none" />
      <div className="animate-[tutor-glow_8s_ease-in-out_infinite] absolute -right-16 top-1/4 h-[420px] w-[420px] rounded-full bg-indigo-300/30 blur-[105px] motion-reduce:animate-none" />
      <div className="animate-aurora-drift absolute -bottom-28 left-1/2 h-80 w-80 rounded-full bg-blue-200/45 blur-[90px] motion-reduce:animate-none" />

      {/* Subtle sweeping light beam */}
      <div
        className="animate-[bgStreamLtr_22s_linear_infinite] absolute inset-y-0 left-0 w-[200%] opacity-40 motion-reduce:animate-none"
        style={{
          backgroundImage:
            'linear-gradient(115deg, transparent 20%, rgba(14,165,233,0.08) 35%, rgba(99,102,241,0.08) 50%, transparent 65%)',
        }}
      />

      {/* Subtle masked grid & floating ambient particles */}
      <div
        className="animate-[tutor-float_10s_ease-in-out_infinite] absolute inset-y-0 right-0 hidden w-3/5 opacity-45 [mask-image:radial-gradient(ellipse_at_75%_50%,black_20%,transparent_75%)] lg:block motion-reduce:animate-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(1,41,84,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(1,41,84,0.05) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Soft floating glowing dots (no card borders) */}
      {FLOATING_DOTS.map((dot, idx) => (
        <span
          key={idx}
          style={{ animationDelay: dot.delay }}
          className={`absolute rounded-full motion-reduce:animate-none ${dot.animation} ${dot.className}`}
        />
      ))}
    </div>
  );
}

/**
 * Shared borderless Hero Banner paired with a quick-switch Compliance Navigation strip.
 */
export function ComplianceHero({
  headingId,
  eyebrow: _eyebrow,
  title,
  titleAccent,
  subtitle,
  trustPillars = [],
  imageSrc: _imageSrc,
  imageAlt: _imageAlt,
  primaryCta = { to: '/contact', label: 'Contact Support' },
  secondaryCta = { href: '#compliance-details', label: 'Read Full Policy' },
  showNav = true,
}) {
  return (
    <section aria-labelledby={headingId} className="pb-6">
      <div className="relative isolate overflow-hidden bg-gradient-to-br from-white via-slate-50/80 to-sky-50/70">
        {/* Simple animated background */}
        <ComplianceBackdrop />

        <div className="relative mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <h1
              id={headingId}
              className="animate-hero-title mt-2 text-3xl font-medium leading-[1.1] tracking-tight text-[#1F1B16] sm:text-5xl lg:text-[48px]"
            >
              <span>{title}</span>
              {titleAccent && (
                <span className="mt-1 block bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
                  {titleAccent}
                </span>
              )}
            </h1>

            <p className="animate-hero-sub mt-4 max-w-2xl text-sm leading-relaxed text-[#5E554A] sm:text-base sm:leading-7">
              {subtitle}
            </p>

            <div className="animate-hero-sub mt-7 flex flex-wrap items-center gap-3">
              <Link
                to={primaryCta.to}
                className="group/btn inline-flex h-11 items-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-500 px-5 text-sm font-medium text-white shadow-[0_4px_14px_rgba(37,99,235,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:from-purple-700 hover:to-blue-600 hover:shadow-[0_7px_20px_rgba(37,99,235,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 motion-reduce:transition-none"
              >
                <span>{primaryCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 motion-reduce:transition-none"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>

              <a
                href={secondaryCta.href}
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#1F1B16]/12 bg-white px-5 text-sm font-medium text-[#1F1B16] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EFE9DF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#012954] motion-reduce:transition-none"
              >
                <span>{secondaryCta.label}</span>
              </a>
            </div>

            {trustPillars.length > 0 && (
              <div className="mt-8 flex flex-wrap items-center gap-2.5">
                {trustPillars.map(({ iconKey, label }, index) => {
                  const Icon = COMPLIANCE_ICONS[iconKey] || ShieldCheck;
                  return (
                    <div
                      key={label}
                      style={{ animationDelay: `${220 + index * 70}ms` }}
                      className="animate-pop-in flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/90 px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-2xs backdrop-blur-md transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-white motion-reduce:animate-none motion-reduce:transition-none"
                    >
                      <Icon
                        className="h-3.5 w-3.5 shrink-0 text-slate-900"
                        aria-hidden="true"
                      />
                      <span>{label}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {showNav && (
        <nav
          aria-label="Privacy and compliance pages"
          className="mx-auto mt-5 flex max-w-[1440px] flex-wrap items-center justify-center gap-2 px-4 sm:px-6 lg:px-8"
        >
          {COMPLIANCE_NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-lg border px-3.5 py-2 text-xs font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:text-[13px] ${isActive
                  ? 'border-transparent bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-xs'
                  : 'border-[#1F1B16]/10 bg-white text-[#5E554A] hover:border-[#1F1B16]/25 hover:text-[#1F1B16]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </section>
  );
}

/**
 * 4-column highlight metric cards with animated text scale and color shift.
 */

export function ComplianceMetricsGrid({ metrics = [], ariaLabel }) {
  return (
    <section
      aria-label={ariaLabel}
      className="mx-auto max-w-[1440px] px-3 py-8 sm:px-5 lg:px-8"
    >
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
        {metrics.map((item, idx) => {
          const Icon = COMPLIANCE_ICONS[item.iconKey] || ShieldCheck;

          return (
            <Reveal
              key={item.label}
              variant="fade-scale"
              delay={idx * 80}
            >
              <article
                className="
                  group relative flex h-full min-h-[210px] flex-col
                  items-center justify-center overflow-hidden
                  rounded-2xl border border-slate-200/80
                  bg-white/80 px-5 py-7 text-center
                  shadow-[0_4px_18px_-10px_rgba(15,23,42,0.1)]
                  backdrop-blur-xl
                  transition-all duration-500 ease-out
                  hover:-translate-y-1.5
                  hover:border-slate-300
                  hover:bg-white
                  hover:shadow-[0_20px_42px_-16px_rgba(15,23,42,0.14)]
                  motion-reduce:transform-none
                  motion-reduce:transition-none
                "
              >
                {/* Frosted Glass Sheen Sweep on Hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/80 to-transparent opacity-0 transition-all duration-700 ease-out group-hover:left-[120%] group-hover:opacity-100 motion-reduce:hidden"
                />

                {/* Step number */}
                <span
                  className="
                    absolute right-5 top-4
                    font-mono text-[11px] font-semibold
                    tracking-widest text-slate-300
                    transition-all duration-300
                    group-hover:-translate-y-0.5
                    group-hover:text-slate-900
                  "
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>

                {/* Icon */}
                <div
                  className="
                    mb-5 flex h-12 w-12 items-center justify-center
                    rounded-xl border border-slate-200/90
                    bg-slate-50
                    text-slate-900
                    transition-all duration-300
                    group-hover:scale-110
                    group-hover:-rotate-3
                    group-hover:border-transparent
                    group-hover:bg-gradient-to-r
                    group-hover:from-purple-600
                    group-hover:to-blue-500
                    group-hover:text-white
                    motion-reduce:transition-none
                  "
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                {/* Metric value */}
                <p
                  className="
                    font-display text-2xl font-extrabold
                    tracking-tight text-slate-950
                    transition-all duration-300
                    group-hover:scale-105
                    sm:text-3xl
                  "
                >
                  {item.value}
                </p>

                {/* Metric label */}
                <p
                  className="
                    mt-2 max-w-[190px]
                    text-[11px] font-bold uppercase
                    leading-relaxed tracking-[0.12em]
                    text-slate-500
                    transition-all duration-300
                    group-hover:tracking-[0.16em]
                    group-hover:text-slate-800
                    sm:text-xs
                  "
                >
                  {item.label}
                </p>

                {/* Bottom indicator */}
                <div
                  aria-hidden="true"
                  className="
                    mt-5 h-1 w-8 rounded-full
                    bg-slate-200
                    transition-all duration-300
                    group-hover:w-14
                    group-hover:bg-gradient-to-r
                    group-hover:from-purple-600
                    group-hover:to-blue-500
                  "
                />
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}


/**
 * 2-column policy narrative + interactive safeguard accordion cards with staggered text reveals.
 */
export function ComplianceSplitSection({
  id = 'compliance-details',
  eyebrow = 'Policy Framework',
  heading,
  paragraphs = [],
  callout,
  cardsHeading,
  cards = [],
}) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id={id}
      className="mx-auto max-w-[1440px] scroll-mt-20 px-3 py-8 sm:px-5 lg:px-8"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Reveal variant="fade-up" className="lg:col-span-7">
          <SurfaceCard className="flex h-full flex-col justify-between p-6 sm:p-9">
            <div>
              <Reveal variant="fade-right" delay={40}>
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-slate-50 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-600">
                  <FileText size={13} className="text-slate-900" aria-hidden="true" />
                  <span>{eyebrow}</span>
                </div>
              </Reveal>

              <Reveal variant="fade-up" delay={100}>
                <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-slate-900 transition-colors duration-200 group-hover:text-slate-950 motion-reduce:transition-none sm:text-3xl">
                  {heading}
                </h2>
              </Reveal>

              <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600 sm:text-base">
                {paragraphs.map((text, idx) => (
                  <Reveal
                    key={`${idx}-${text.slice(0, 24)}`}
                    variant="fade-up"
                    delay={150 + idx * 70}
                  >
                    <p className="transition-transform duration-300 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none">
                      {text}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>

            {callout && (
              <Reveal variant="fade-up" delay={260}>
                <div className="mt-7 rounded-xl border border-[#1F1B16]/10 bg-[#FDFBF7] p-5">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-r from-purple-600 to-blue-500 text-white">
                      <ShieldCheck className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-medium text-[#1F1B16]">
                        {callout.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#5E554A]">
                        {callout.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            )}
          </SurfaceCard>
        </Reveal>

        <Reveal variant="fade-up" delay={90} className="lg:col-span-5">
          <SurfaceCard as="aside" className="h-full p-6 sm:p-8">
            <div className="mb-5 flex items-center justify-between gap-3 border-b border-slate-200/80 pb-4">
              <Reveal variant="fade-right" delay={120}>
                <h3 className="font-display text-xl font-bold text-slate-900">{cardsHeading}</h3>
              </Reveal>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/90 bg-slate-50 text-slate-900 transition-transform duration-300 group-hover:rotate-6 motion-reduce:transition-none">
                <Shield className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>

            <div className="space-y-3">
              {cards.map((item, idx) => {
                const Icon = COMPLIANCE_ICONS[item.iconKey] || Shield;
                const isOpen = openIndex === idx;

                return (
                  <Reveal key={item.title} variant="fade-up" delay={140 + idx * 55}>
                    <div
                      className={`overflow-hidden rounded-2xl border transition-[transform,border-color,background-color,box-shadow] duration-200 ${isOpen
                          ? 'border-indigo-200 bg-gradient-to-r from-sky-50/60 to-indigo-50/40 shadow-2xs'
                          : 'border-slate-200/80 bg-slate-50/60 hover:-translate-y-0.5 hover:border-indigo-200/70 hover:bg-white motion-reduce:hover:translate-y-0'
                        }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="group/item flex w-full items-center justify-between gap-3 p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2563EB]"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-[transform,background-color,color,border-color] duration-200 group-hover/item:scale-105 motion-reduce:transition-none ${isOpen
                                ? 'bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-2xs'
                                : 'border border-slate-200/90 bg-white text-slate-900'
                              }`}
                          >
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </div>
                          <span className="font-display text-sm font-bold text-slate-900 transition-transform duration-200 group-hover/item:translate-x-0.5 motion-reduce:transition-none sm:text-[15px]">
                            {item.title}
                          </span>
                        </div>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180 text-slate-900' : ''
                            }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <div className="animate-fadeIn px-4 pb-4 pl-16 text-xs leading-relaxed text-slate-600 motion-reduce:animate-none sm:text-sm">
                          {item.description}
                        </div>
                      )}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </SurfaceCard>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * 4-column structured step/safeguard cards with animated text reveals and hover motion.
 */
export function ComplianceExtraSection({ extraSection }) {
  if (!extraSection) return null;
  return (
    <section className="mx-auto max-w-[1440px] px-3 py-10 sm:px-5 lg:px-8">
      <Reveal variant="blur-in">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-700 shadow-2xs">
            <Sparkles size={13} className="text-slate-900" aria-hidden="true" />
            <span>{extraSection.eyebrow}</span>
          </div>

          <Reveal variant="fade-up" delay={70}>
            <h2 className="mt-3.5 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl lg:text-[2.15rem]">
              {extraSection.heading}
            </h2>
          </Reveal>

          <Reveal variant="fade-up" delay={140}>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              {extraSection.subtitle}
            </p>
          </Reveal>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {extraSection.cards.map((card, idx) => {
          const Icon = COMPLIANCE_ICONS[card.iconKey] || ShieldCheck;
          const stepNumber = card.step || String(idx + 1).padStart(2, '0');

          return (
            <Reveal key={card.title} variant="fade-up" delay={idx * 75}>
              <SurfaceCard
                interactive
                className="flex h-full flex-col justify-between bg-gradient-to-b from-white to-slate-50/70 p-6 sm:p-7"
              >
                {/* Subtle Ambient Corner Glow on Hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 h-28 w-28 rounded-full bg-gradient-to-br from-sky-200/0 via-blue-200/0 to-violet-200/0 blur-2xl transition-all duration-300 group-hover:from-sky-200/45 group-hover:via-blue-200/35 group-hover:to-violet-200/45 motion-reduce:transition-none"
                />

                <div className="relative">
                  {/* Top Utility Row: Brand Icon Badge + Pill Step Tag */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200/90 bg-slate-50 text-slate-900 shadow-2xs transition-[transform,border-color,background-color,color,box-shadow] duration-300 ease-out group-hover:scale-105 group-hover:-rotate-3 group-hover:border-transparent group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-blue-500 group-hover:text-white group-hover:shadow-md group-hover:shadow-blue-500/20 group-focus-within:scale-105 group-focus-within:border-transparent group-focus-within:bg-gradient-to-r group-focus-within:from-purple-600 group-focus-within:to-blue-500 group-focus-within:text-white motion-reduce:transition-none">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <span className="inline-flex items-center rounded-full border border-slate-200/90 bg-white px-2.5 py-1 font-mono text-[11px] font-bold tracking-widest text-slate-500 shadow-2xs transition-[border-color,background-color,color] duration-200 group-hover:border-indigo-200 group-hover:bg-indigo-50/70 group-hover:text-[#7C3AED] motion-reduce:transition-none">
                      {stepNumber}
                    </span>
                  </div>

                  {/* Card Title & Copy */}
                  <h3 className="mt-6 font-display text-[17px] font-bold leading-snug text-slate-900 transition-[transform,color] duration-200 group-hover:translate-x-1 group-hover:text-slate-950 motion-reduce:transition-none">
                    {card.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 transition-[transform,color] duration-200 group-hover:translate-x-1 group-hover:text-slate-800 motion-reduce:transition-none">
                    {card.description}
                  </p>
                </div>

                {/* Bottom Architectural Status / Accent Footer */}
                <div className="relative mt-6 flex items-center justify-between border-t border-slate-200/75 pt-3.5">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 transition-colors duration-200 group-hover:text-slate-700">
                    {card.tag || 'Standard Protocol'}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-6 rounded-full bg-slate-200 transition-all duration-300 group-hover:w-10 group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-blue-500 motion-reduce:transition-none"
                  />
                </div>
              </SurfaceCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}


/**
 * Grievance Redressal Mechanism card with animated heading/copy and interactive contact tiles.
 */
export function GrievanceRedressalCard({ grievance }) {
  if (!grievance) return null;

  return (
    <section className="mx-auto max-w-[1440px] px-3 pt-4 pb-14 sm:px-5 lg:px-8">
      <Reveal variant="fade-up">
        <SurfaceCard className="p-6 sm:p-9">
          <div className="flex flex-col gap-4 border-b border-slate-200/80 pb-5 sm:flex-row sm:items-center">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-xs transition-transform duration-300 ease-out group-hover:scale-105 group-hover:-rotate-3 motion-reduce:transition-none">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <Reveal variant="fade-right" delay={70}>
                <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                  {grievance.heading}
                </h2>
              </Reveal>
              <Reveal variant="fade-right" delay={130}>
                <p className="mt-0.5 text-sm font-medium text-[#2563EB]">
                  {grievance.subheading}
                </p>
              </Reveal>
            </div>
          </div>

          <Reveal variant="fade-up" delay={170}>
            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {grievance.description}
            </p>
          </Reveal>

          <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {grievance.items?.map((item, idx) => {
              const Icon = COMPLIANCE_ICONS[item.iconKey] || ShieldCheck;
              return (
                <Reveal key={item.label} variant="fade-up" delay={200 + idx * 60}>
                  <div className="group/item flex h-full items-start gap-3 rounded-2xl border border-slate-200/90 bg-slate-50/75 p-4 transition-[transform,border-color,background-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:bg-white hover:shadow-sm focus-within:-translate-y-1 focus-within:border-indigo-300 focus-within:bg-white motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200/90 bg-white text-slate-900 transition-[transform,background-color,color,border-color] duration-200 group-hover/item:scale-105 group-hover/item:border-transparent group-hover/item:bg-slate-900 group-hover/item:text-white group-focus-within/item:scale-105 group-focus-within/item:border-transparent group-focus-within/item:bg-slate-900 group-focus-within/item:text-white motion-reduce:transition-none">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <dt className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase transition-colors duration-200 group-hover/item:text-slate-600 motion-reduce:transition-none">
                        {item.label}
                      </dt>
                      <dd className="mt-1 break-words text-sm font-semibold text-slate-900 transition-transform duration-200 group-hover/item:translate-x-0.5 motion-reduce:transition-none">
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-[#2563EB] transition-colors duration-200 hover:text-[#7C3AED] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                          >
                            {item.value}
                          </a>
                        ) : (
                          item.value
                        )}
                      </dd>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </dl>
        </SurfaceCard>
      </Reveal>
    </section>
  );
}
