import {
  BadgeCheck,
  Search,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';

const ICON_MAP = {
  search: Search,
  verify: BadgeCheck,
  ledger: ShieldCheck,
  track: TrendingUp,
};

const TINT_MAP = {
  blue: 'text-blue-600 bg-blue-50/90',
  indigo: 'text-indigo-600 bg-indigo-50/90',
  sky: 'text-sky-600 bg-sky-50/90',
  emerald: 'text-emerald-600 bg-emerald-50/90',
};

/**
 * Static glassmorphic 4-step architectural ribbon (non-button) with subtle icon reveal.
 */
export default function HowItWorksStepsRibbon({ steps }) {
  return (
    <section aria-label="Four-step FeeFlex workflow">
      <div className="animate-card-reveal overflow-hidden rounded-2xl border border-white/90 bg-white/75 shadow-[0_8px_28px_rgb(15,23,42,0.04)] ring-1 ring-slate-900/5 backdrop-blur-xl">
        <ol className="grid grid-cols-1 divide-y divide-slate-200/70 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {steps.map((item, index) => {
            const Icon = ICON_MAP[item.iconKey] || Search;
            const iconTint = TINT_MAP[item.accent] || TINT_MAP.blue;

            return (
              <li
                key={item.id}
                style={{ animationDelay: `${index * 60}ms` }}
                className="group relative flex items-center justify-between gap-4 px-6 py-6 transition-colors duration-300 hover:bg-white/80"
              >
                <div>
                  <p className="font-display text-[24px] leading-none font-bold tracking-tight text-slate-900 tabular-nums sm:text-[26px]">
                    {item.stepLabel}
                  </p>
                  <p className="mt-2 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                    {item.title}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${iconTint}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
