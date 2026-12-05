import { useEffect, useState } from 'react';
import { Target, TrendingUp, Users } from 'lucide-react';

const CARD_STYLES = {
  blue: {
    surface: 'from-blue-50/95 via-white/90 to-white border-blue-200/80',
    num: 'text-blue-700',
    iconBox: 'bg-blue-600 text-white',
    bar: 'bg-blue-600 w-4/5',
  },
  indigo: {
    surface: 'from-indigo-50/95 via-white/90 to-white border-indigo-200/80',
    num: 'text-indigo-700',
    iconBox: 'bg-indigo-600 text-white',
    bar: 'bg-indigo-600 w-full',
  },
  emerald: {
    surface: 'from-emerald-50/95 via-white/90 to-white border-emerald-200/80',
    num: 'text-emerald-700',
    iconBox: 'bg-emerald-600 text-white',
    bar: 'bg-emerald-600 w-3/4',
  },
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
 * Distinct pastel-tinted vertical stat cards for Indian supplementary education metrics.
 */
export default function WhyMetricsPanel({ metrics }) {
  return (
    <div className="flex h-full flex-col justify-between gap-4">
      {metrics.map((metric, idx) => {
        const Icon = ICON_MAP[metric.iconKey] || Users;
        const theme = CARD_STYLES[metric.accent] || CARD_STYLES.blue;

        return (
          <div
            key={metric.id}
            style={{ animationDelay: `${idx * 70}ms` }}
            className={`animate-card-reveal flex-1 rounded-2xl border bg-gradient-to-br p-6 shadow-xs backdrop-blur-xl transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:transition-none ${theme.surface}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p
                  className={`font-display text-[32px] leading-none font-extrabold tracking-tight tabular-nums sm:text-[36px] ${theme.num}`}
                >
                  {metric.value === '74%' ? <AnimatedRate target={74} /> : metric.value}
                </p>
                <p className="mt-2 text-[11px] font-semibold tracking-wider text-slate-600 uppercase">
                  {metric.label}
                </p>
              </div>

              <span
                aria-hidden="true"
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-xs ${theme.iconBox}`}
              >
                <Icon className="h-4 w-4" />
              </span>
            </div>

            <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-slate-200/70">
              <div className={`h-full rounded-full ${theme.bar}`} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
