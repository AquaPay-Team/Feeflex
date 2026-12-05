import { Award, GraduationCap, UserCheck } from 'lucide-react';

const ICON_MAP = {
  student: GraduationCap,
  educator: UserCheck,
  trust: Award,
};

const ACCENT_MAP = {
  blue: {
    topLine: 'from-blue-500 to-sky-500',
    iconWrap: 'bg-blue-50 text-blue-600 ring-blue-600/15',
    footerText: 'text-blue-600',
  },
  indigo: {
    topLine: 'from-indigo-500 to-blue-500',
    iconWrap: 'bg-indigo-50 text-indigo-600 ring-indigo-600/15',
    footerText: 'text-indigo-600',
  },
  emerald: {
    topLine: 'from-emerald-500 to-teal-500',
    iconWrap: 'bg-emerald-50 text-emerald-600 ring-emerald-600/15',
    footerText: 'text-emerald-600',
  },
};

/**
 * Three glassmorphic Support Desk cards with click-to-prefill category support.
 */
export default function SupportDeskCards({ desks, onSelectCategory }) {
  return (
    <section aria-label="FeeFlex support channels">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {desks.map((desk, index) => {
          const Icon = ICON_MAP[desk.iconKey] || GraduationCap;
          const styles = ACCENT_MAP[desk.accent] || ACCENT_MAP.blue;
          const delayStyle = { animationDelay: `${index * 60}ms` };

          return (
            <button
              key={desk.id}
              type="button"
              style={delayStyle}
              onClick={() => onSelectCategory?.(desk.defaultCategory)}
              className="animate-card-reveal group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/90 bg-white/80 p-6 text-left shadow-[0_8px_28px_rgb(15,23,42,0.04)] ring-1 ring-slate-900/5 backdrop-blur-xl transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-white/95 hover:shadow-[0_18px_36px_-12px_rgba(37,99,235,0.12)] hover:ring-blue-500/20 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-75 transition-opacity group-hover:opacity-100 ${styles.topLine}`}
              />

              <div>
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ring-1 ${styles.iconWrap}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <h2 className="mt-4 font-display text-[18px] font-semibold text-slate-900 transition-colors group-hover:text-blue-700">
                  {desk.title}
                </h2>

                <p className="mt-2 text-[14px] leading-relaxed text-slate-600">
                  {desk.description}
                </p>
              </div>

              <p className={`mt-5 border-t border-slate-100 pt-3.5 text-[12px] font-semibold ${styles.footerText}`}>
                {desk.footerLabel}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
