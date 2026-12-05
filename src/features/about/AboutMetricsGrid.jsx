import { useEffect, useState } from 'react';
import {
  ArrowLeftRight,
  BadgeCheck,
  Clock,
  ShieldCheck,
} from 'lucide-react';

const ICON_MAP = {
  verified: BadgeCheck,
  clock: Clock,
  shield: ShieldCheck,
  settlement: ArrowLeftRight,
};

const TINT_MAP = {
  blue: 'text-blue-600 bg-blue-50/90',
  indigo: 'text-indigo-600 bg-indigo-50/90',
  sky: 'text-sky-600 bg-sky-50/90',
  emerald: 'text-emerald-600 bg-emerald-50/90',
};

function AnimatedPercent({ target = 100 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return undefined;
    }

    let frameId;
    const duration = 650;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [target]);

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  return <>{prefersReduced ? target : count}%</>;
}

/**
 * Static unified glassmorphic stat ribbon (non-button editorial layout) with subtle reveal motion.
 */
export default function AboutMetricsGrid({ metrics }) {
  return (
    <section aria-label="FeeFlex core metrics">
      <div className="animate-card-reveal overflow-hidden rounded-2xl border border-white/90 bg-white/75 shadow-[0_8px_28px_rgb(15,23,42,0.04)] ring-1 ring-slate-900/5 backdrop-blur-xl">
        <dl className="grid grid-cols-1 divide-y divide-slate-200/70 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {metrics.map((metric, index) => {
            const Icon = ICON_MAP[metric.iconKey] || BadgeCheck;
            const iconTint = TINT_MAP[metric.accent] || TINT_MAP.blue;

            return (
              <div
                key={metric.id}
                style={{ animationDelay: `${index * 60}ms` }}
                className="group relative flex items-center justify-between gap-4 px-6 py-6 transition-colors duration-300 hover:bg-white/80"
              >
                <div>
                  <dd className="font-display text-[30px] leading-none font-bold tracking-tight text-slate-900 tabular-nums sm:text-[34px]">
                    {metric.value === '100%' ? (
                      <AnimatedPercent target={100} />
                    ) : (
                      metric.value
                    )}
                  </dd>
                  <dt className="mt-2 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                    {metric.label}
                  </dt>
                </div>

                <span
                  aria-hidden="true"
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${iconTint}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
