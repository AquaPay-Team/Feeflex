import { useEffect, useState } from 'react';
import { Target, TrendingUp, Users } from 'lucide-react';
import { SurfaceCard } from '@/features/compliance/ComplianceSections';

const BAR_WIDTHS = {
  blue: 'w-4/5',
  indigo: 'w-full',
  emerald: 'w-3/4',
};

const ICON_MAP = {
  users: Users,
  target: Target,
  trend: TrendingUp,
};

function AnimatedRate({ target = 74 }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    let rafId;
    const duration = 700;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target]);

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  return <>{prefersReduced ? target : val}%</>;
}

/**
 * Vertical stat cards styled with the Privacy & Compliance SurfaceCard theme.
 */
export default function WhyMetricsPanel({ metrics }) {
  return (
    <div className="flex h-full flex-col justify-between gap-4">
      {metrics.map((metric, idx) => {
        const Icon = ICON_MAP[metric.iconKey] || Users;
        const barWidth = BAR_WIDTHS[metric.accent] || 'w-4/5';

        return (
          <SurfaceCard
            key={metric.id}
            interactive
            className="flex flex-1 flex-col justify-between p-6"
          >
            <div
              style={{ animationDelay: `${idx * 70}ms` }}
              className="flex items-start justify-between gap-4"
            >
              <div>
                <p className="font-display text-[32px] leading-none font-extrabold tracking-tight text-slate-950 tabular-nums sm:text-[36px]">
                  {metric.value === '74%' ? <AnimatedRate target={74} /> : metric.value}
                </p>
                <p className="mt-2 text-[11px] font-bold tracking-[0.12em] text-slate-500 uppercase">
                  {metric.label}
                </p>
              </div>

              <span
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200/90 bg-slate-50 text-slate-900 transition-all duration-300 group-hover:scale-105 group-hover:-rotate-3 group-hover:border-transparent group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-blue-500 group-hover:text-white motion-reduce:transition-none"
              >
                <Icon className="h-4 w-4" />
              </span>
            </div>

            <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-slate-200/80">
              <div className={`h-full rounded-full bg-gradient-to-r from-purple-600 to-blue-500 ${barWidth}`} />
            </div>
          </SurfaceCard>
        );
      })}
    </div>
  );
}
