import {
  BadgeCheck,
  Search,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { SurfaceCard } from '@/features/compliance/ComplianceSections';

const ICON_MAP = {
  search: Search,
  verify: BadgeCheck,
  ledger: ShieldCheck,
  track: TrendingUp,
};

/**
 * 4-step architectural ribbon styled with the Privacy & Compliance SurfaceCard theme.
 */
export default function HowItWorksStepsRibbon({ steps }) {
  return (
    <section aria-label="Four-step FeeFlex workflow">
      <SurfaceCard as="div" className="animate-card-reveal">
        <ol className="grid grid-cols-1 divide-y divide-slate-200/70 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {steps.map((item, index) => {
            const Icon = ICON_MAP[item.iconKey] || Search;

            return (
              <li
                key={item.id}
                style={{ animationDelay: `${index * 60}ms` }}
                className="group/item relative flex items-center justify-between gap-4 px-6 py-6 transition-colors duration-300 hover:bg-slate-50/70"
              >
                <div>
                  <span className="font-mono text-[11px] font-semibold tracking-widest text-slate-400">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="mt-1 font-display text-[22px] leading-none font-bold tracking-tight text-slate-900 tabular-nums sm:text-[24px]">
                    {item.stepLabel}
                  </p>
                  <p className="mt-2 text-[11px] font-semibold tracking-[0.12em] text-slate-500 uppercase">
                    {item.title}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200/90 bg-slate-50 text-slate-900 transition-all duration-300 group-hover/item:scale-105 group-hover/item:-rotate-3 group-hover/item:border-transparent group-hover/item:bg-gradient-to-r group-hover/item:from-purple-600 group-hover/item:to-blue-500 group-hover/item:text-white motion-reduce:transition-none motion-reduce:group-hover/item:scale-100"
                >
                  <Icon className="h-5 w-5" />
                </span>
              </li>
            );
          })}
        </ol>
      </SurfaceCard>
    </section>
  );
}
