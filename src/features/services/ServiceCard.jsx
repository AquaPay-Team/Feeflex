import {
  CheckCircle2,
  Home,
  Info,
  Landmark,
  Laptop,
  Lock,
  ShieldCheck,
} from 'lucide-react';

const ICON_MAP = {
  home: Home,
  laptop: Laptop,
  building: Landmark,
  shield: ShieldCheck,
};

const ACCENT_STYLES = {
  blue: {
    topLine: 'from-blue-500 to-indigo-500',
    iconWrap: 'bg-blue-50/90 text-blue-600 ring-blue-600/15',
    subtitleLine: 'border-blue-500 text-blue-700',
    headingAccent: 'text-blue-700',
    dot: 'bg-blue-600',
    cardHover: 'hover:ring-blue-500/20',
  },
  indigo: {
    topLine: 'from-indigo-500 to-violet-500',
    iconWrap: 'bg-indigo-50/90 text-indigo-600 ring-indigo-600/15',
    subtitleLine: 'border-indigo-500 text-indigo-700',
    headingAccent: 'text-indigo-700',
    dot: 'bg-indigo-600',
    cardHover: 'hover:ring-indigo-500/20',
  },
  sky: {
    topLine: 'from-sky-500 to-blue-500',
    iconWrap: 'bg-sky-50/90 text-sky-600 ring-sky-600/15',
    subtitleLine: 'border-sky-500 text-sky-700',
    headingAccent: 'text-sky-700',
    dot: 'bg-sky-600',
    cardHover: 'hover:ring-sky-500/20',
  },
  emerald: {
    topLine: 'from-emerald-500 to-teal-500',
    iconWrap: 'bg-emerald-50/90 text-emerald-600 ring-emerald-600/15',
    subtitleLine: 'border-emerald-500 text-emerald-700',
    headingAccent: 'text-emerald-700',
    dot: 'bg-emerald-600',
    cardHover: 'hover:ring-emerald-500/20',
  },
};

/**
 * Numbered glassmorphic bento card presenting a FeeFlex service pillar cleanly.
 */
export default function ServiceCard({
  service,
  animationIndex = 0,
  layout = 'split',
}) {
  const Icon = ICON_MAP[service.iconKey] || Home;
  const styles = ACCENT_STYLES[service.accent] || ACCENT_STYLES.blue;
  const delayStyle = { animationDelay: `${Math.min(animationIndex * 60, 240)}ms` };
  const isStacked = layout === 'stacked';

  return (
    <article
      id={service.id}
      style={delayStyle}
      className={`animate-card-reveal group relative flex h-full scroll-mt-24 flex-col justify-between overflow-hidden rounded-2xl border border-white/90 bg-white/80 p-6 shadow-[0_8px_28px_rgb(15,23,42,0.04)] ring-1 ring-slate-900/5 backdrop-blur-xl transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/95 hover:shadow-[0_18px_36px_-12px_rgba(37,99,235,0.12)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-8 ${styles.cardHover}`}
    >
      {/* Subtle top accent gradient line */}
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-75 transition-opacity group-hover:opacity-100 ${styles.topLine}`}
      />

      {/* Header Row */}
      <div className="flex items-start justify-between gap-4 border-b border-slate-200/70 pb-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ring-1 ${styles.iconWrap}`}
          >
            <Icon className="h-6 w-6" aria-hidden="true" />
          </div>

          <div className="min-w-0">
            <h2 className="font-display text-[22px] leading-snug font-bold tracking-tight text-slate-900 sm:text-[24px]">
              {service.title}
            </h2>
            <p
              className={`mt-1 border-l-2 pl-2.5 text-[12px] font-semibold tracking-wide ${styles.subtitleLine}`}
            >
              {service.badge}
            </p>
          </div>
        </div>

        <span
          aria-hidden="true"
          className="hidden font-display text-[28px] leading-none font-bold text-slate-200/90 tabular-nums select-none sm:block"
        >
          {service.stepNumber}
        </span>
      </div>

      {/* 2-Column or Stacked Content Split */}
      <div
        className={`mt-6 flex-1 gap-8 ${
          isStacked
            ? 'flex flex-col justify-between space-y-6'
            : 'grid grid-cols-1 lg:grid-cols-12'
        }`}
      >
        {/* Left: Core Narrative & Capability Bullets */}
        <div className={isStacked ? '' : 'lg:col-span-7'}>
          <p className="text-[14px] leading-relaxed text-slate-600 sm:text-[15px]">
            {service.description}
          </p>

          <h3 className={`mt-6 text-[14px] font-semibold ${styles.headingAccent}`}>
            {service.listHeading}
          </h3>

          <ul className="mt-3 space-y-3">
            {service.highlights.map((item) => (
              <li
                key={item.label}
                className="flex items-start gap-2.5 text-[14px] leading-relaxed text-slate-600"
              >
                <span
                  aria-hidden="true"
                  className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${styles.dot}`}
                />
                <span>
                  <strong className="font-semibold text-slate-900">{item.label}</strong>{' '}
                  {item.text}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right / Bottom: Structured Feature Panel */}
        <div
          className={
            isStacked
              ? 'border-t border-slate-200/70 pt-6'
              : 'lg:col-span-5 lg:border-l lg:border-slate-200/70 lg:pl-7'
          }
        >
          {service.rightChips && (
            <div>
              <h3 className="font-display text-[15px] font-semibold text-slate-900">
                {service.rightSectionTitle}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {service.rightChips.map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center rounded-lg border border-slate-200/90 bg-white/80 px-3 py-1.5 text-[12px] font-medium text-slate-700"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          )}

          {service.callout && (
            <div className="mt-5 rounded-xl border border-slate-200/80 bg-slate-50/80 p-4">
              <div className="flex items-center gap-2 text-[13px] font-semibold text-slate-900">
                <Info className="h-4 w-4 text-blue-600" aria-hidden="true" />
                <span>{service.callout.title}</span>
              </div>
              <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">
                {service.callout.body}
              </p>
            </div>
          )}

          {service.rightBullets && (
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/75 p-5">
              <h3 className="font-display text-[15px] font-semibold text-slate-900">
                {service.rightSectionTitle}
              </h3>
              <ul className="mt-3 space-y-2.5">
                {service.rightBullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2 text-[13px] text-slate-700"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {service.rightMetrics && (
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/75 p-5">
              <h3 className="font-display text-[15px] font-semibold text-slate-900">
                {service.rightSectionTitle}
              </h3>
              <dl className="mt-3 space-y-2.5 text-[13px] text-slate-700">
                {service.rightMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-lg border border-slate-200/70 bg-white/85 px-3 py-2"
                  >
                    <dt className="inline font-semibold text-slate-900">{metric.label}</dt>{' '}
                    <dd className="inline text-slate-600">{metric.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {service.rightCalloutBlock && (
            <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/60 p-5">
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                <h3 className="font-display text-[15px] font-semibold text-slate-900">
                  {service.rightCalloutBlock.title}
                </h3>
              </div>
              <p className="mt-2 text-[13px] leading-relaxed text-slate-700">
                {service.rightCalloutBlock.body}
              </p>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
