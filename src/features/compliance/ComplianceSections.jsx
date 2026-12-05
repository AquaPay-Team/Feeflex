import {
  AlertCircle,
  AlertTriangle,
  BadgeCheck,
  Calculator,
  CalendarX2,
  Clock,
  Cookie,
  Database,
  ExternalLink,
  Eye,
  EyeOff,
  FileCheck2,
  FileEdit,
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
  UserCheck,
  UserCog,
  Users,
} from 'lucide-react';

export const COMPLIANCE_ICONS = {
  alertCircle: AlertCircle,
  alertTriangle: AlertTriangle,
  badgeCheck: BadgeCheck,
  calculator: Calculator,
  calendarX: CalendarX2,
  clock: Clock,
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
  userCheck: UserCheck,
  userCog: UserCog,
  users: Users,
};

const METRIC_ACCENTS = {
  blue: {
    topLine: 'from-blue-500 to-indigo-500',
    iconWrap: 'bg-blue-50/90 text-blue-600 ring-blue-600/15',
    cardHover: 'hover:ring-blue-500/20',
  },
  emerald: {
    topLine: 'from-emerald-500 to-teal-500',
    iconWrap: 'bg-emerald-50/90 text-emerald-600 ring-emerald-600/15',
    cardHover: 'hover:ring-emerald-500/20',
  },
  indigo: {
    topLine: 'from-indigo-500 to-violet-500',
    iconWrap: 'bg-indigo-50/90 text-indigo-600 ring-indigo-600/15',
    cardHover: 'hover:ring-indigo-500/20',
  },
  sky: {
    topLine: 'from-sky-500 to-blue-500',
    iconWrap: 'bg-sky-50/90 text-sky-600 ring-sky-600/15',
    cardHover: 'hover:ring-sky-500/20',
  },
};

/**
 * Shared 4-card highlight metrics row for legal and compliance pages.
 */
export function ComplianceMetricsGrid({ metrics, ariaLabel }) {
  return (
    <section aria-label={ariaLabel} className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
      {metrics.map((item, idx) => {
        const Icon = COMPLIANCE_ICONS[item.iconKey] || ShieldCheck;
        const accent = METRIC_ACCENTS[item.accent] || METRIC_ACCENTS.blue;
        return (
          <article
            key={item.label}
            style={{ animationDelay: `${Math.min(idx * 60, 240)}ms` }}
            className={`animate-card-reveal group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/90 bg-white/80 p-5 shadow-[0_8px_28px_rgb(15,23,42,0.04)] ring-1 ring-slate-900/5 backdrop-blur-xl transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/95 hover:shadow-[0_18px_36px_-12px_rgba(37,99,235,0.12)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6 ${accent.cardHover}`}
          >
            <div
              aria-hidden="true"
              className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-75 transition-opacity group-hover:opacity-100 ${accent.topLine}`}
            />
            <div className="flex items-center justify-between gap-3">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ${accent.iconWrap}`}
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
  );
}

/**
 * Shared Grievance Redressal Mechanism Bento Card for legal and compliance pages.
 */
export function GrievanceRedressalCard({ grievance }) {
  return (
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
            {grievance.heading}
          </h2>
          <p className="mt-0.5 text-[13px] font-medium text-emerald-700">{grievance.subheading}</p>
        </div>
      </div>

      <p className="mt-5 max-w-3xl text-[14px] leading-relaxed text-slate-600 sm:text-[15px]">
        {grievance.description}
      </p>

      <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {grievance.items.map((item) => {
          const Icon = COMPLIANCE_ICONS[item.iconKey] || ShieldCheck;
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
  );
}
