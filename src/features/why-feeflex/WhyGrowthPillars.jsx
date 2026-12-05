import { CheckCircle2, Compass, Layers, ShieldCheck } from 'lucide-react';

const PILLAR_THEMES = {
  blue: {
    card: 'from-sky-50/90 via-white/95 to-white border-sky-200/80 hover:border-sky-400 hover:shadow-[0_14px_30px_-10px_rgba(2,132,199,0.18)]',
    badge: 'bg-sky-100 text-sky-700',
    num: 'text-sky-200',
    icon: Compass,
  },
  emerald: {
    card: 'from-emerald-50/90 via-white/95 to-white border-emerald-200/80 hover:border-emerald-400 hover:shadow-[0_14px_30px_-10px_rgba(16,185,129,0.18)]',
    badge: 'bg-emerald-100 text-emerald-700',
    num: 'text-emerald-200',
    icon: Layers,
  },
  amber: {
    card: 'from-amber-50/90 via-white/95 to-white border-amber-200/80 hover:border-amber-400 hover:shadow-[0_14px_30px_-10px_rgba(245,158,11,0.18)]',
    badge: 'bg-amber-100 text-amber-700',
    num: 'text-amber-200',
    icon: CheckCircle2,
  },
  rose: {
    card: 'from-rose-50/90 via-white/95 to-white border-rose-200/80 hover:border-rose-400 hover:shadow-[0_14px_30px_-10px_rgba(244,63,94,0.18)]',
    badge: 'bg-rose-100 text-rose-700',
    num: 'text-rose-200',
    icon: ShieldCheck,
  },
};

/**
 * Soft-tinted Bento 2x2 grid for "Four Structural Pillars of Growth" with unique pastel themes per pillar.
 */
export default function WhyGrowthPillars({ heading, pillars }) {
  return (
    <section aria-label={heading} className="space-y-6 pt-2">
      <div className="text-center">
        <p className="text-[11px] font-semibold tracking-wider text-blue-600 uppercase">
          Academic Impact Drivers
        </p>
        <h2 className="mt-1 font-display text-[24px] font-bold tracking-tight text-slate-900 sm:text-[28px]">
          {heading}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {pillars.map((pillar, idx) => {
          const theme = PILLAR_THEMES[pillar.accent] || PILLAR_THEMES.blue;
          const Icon = theme.icon;

          return (
            <article
              key={pillar.id}
              style={{ animationDelay: `${idx * 65}ms` }}
              className={`animate-card-reveal group relative overflow-hidden rounded-2xl border bg-gradient-to-br p-6 transition-all duration-300 ease-out hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-7 ${theme.card}`}
            >
              <div className="flex items-start justify-between gap-4">
                <span
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${theme.badge}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>

                <span
                  aria-hidden="true"
                  className={`font-display text-[32px] leading-none font-extrabold tabular-nums select-none ${theme.num}`}
                >
                  0{idx + 1}
                </span>
              </div>

              <h3 className="mt-4 font-display text-[19px] font-semibold text-slate-900">
                {pillar.title}
              </h3>

              <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600">
                {pillar.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
