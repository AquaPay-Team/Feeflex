import { ArrowUpRight, Award, GraduationCap, UserCheck } from 'lucide-react';

const ICON_MAP = {
  student: GraduationCap,
  educator: UserCheck,
  trust: Award,
};

const ACCENT_MAP = {
  blue: {
    glow: 'from-blue-500/10 via-sky-500/5 to-transparent',
    iconWrap: 'bg-blue-600 text-white shadow-blue-600/20',
    hoverBorder: 'hover:border-blue-300/90 hover:shadow-[0_18px_36px_-12px_rgba(37,99,235,0.14)]',
    actionText: 'text-blue-600',
    numColor: 'text-blue-900/[0.04]',
  },
  indigo: {
    glow: 'from-indigo-500/10 via-blue-500/5 to-transparent',
    iconWrap: 'bg-indigo-600 text-white shadow-indigo-600/20',
    hoverBorder: 'hover:border-indigo-300/90 hover:shadow-[0_18px_36px_-12px_rgba(79,70,229,0.14)]',
    actionText: 'text-indigo-600',
    numColor: 'text-indigo-900/[0.04]',
  },
  emerald: {
    glow: 'from-emerald-500/10 via-teal-500/5 to-transparent',
    iconWrap: 'bg-emerald-600 text-white shadow-emerald-600/20',
    hoverBorder: 'hover:border-emerald-300/90 hover:shadow-[0_18px_36px_-12px_rgba(5,150,105,0.14)]',
    actionText: 'text-emerald-600',
    numColor: 'text-emerald-900/[0.04]',
  },
};

/**
 * Sculpted asymmetric Support Desk cards without top border strips.
 */
export default function SupportDeskCards({ desks, onSelectCategory }) {
  return (
    <section aria-label="FeeFlex support channels">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {desks.map((desk, index) => {
          const Icon = ICON_MAP[desk.iconKey] || GraduationCap;
          const styles = ACCENT_MAP[desk.accent] || ACCENT_MAP.blue;
          const delayStyle = { animationDelay: `${index * 60}ms` };
          const stepNumber = String(index + 1).padStart(2, '0');

          return (
            <button
              key={desk.id}
              type="button"
              style={delayStyle}
              onClick={() => onSelectCategory?.(desk.defaultCategory)}
              className={`animate-card-reveal group relative flex h-full flex-col justify-between overflow-hidden rounded-tl-[32px] rounded-tr-xl rounded-br-[32px] rounded-bl-xl border border-slate-200/85 bg-white p-6 text-left shadow-[0_6px_24px_rgba(15,23,42,0.03)] transition-all duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${styles.hoverBorder}`}
            >
              {/* Soft Corner Ambient Wash */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br opacity-80 transition-opacity group-hover:opacity-100 ${styles.glow}`}
              />

              {/* Subtle Editorial Step Watermark */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-3 right-5 font-display text-[52px] leading-none font-bold select-none ${styles.numColor}`}
              >
                {stepNumber}
              </span>

              <div className="relative">
                {/* Asymmetric Icon Container */}
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-tl-2xl rounded-tr-md rounded-br-2xl rounded-bl-md shadow-sm transition-transform duration-300 group-hover:scale-105 ${styles.iconWrap}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <h2 className="mt-5 font-display text-[19px] font-bold tracking-tight text-slate-900 transition-colors group-hover:text-blue-700">
                  {desk.title}
                </h2>

                <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600">
                  {desk.description}
                </p>
              </div>

              <div className="relative mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <span className="text-[12px] font-medium text-slate-500">
                  {desk.footerLabel}
                </span>
                <span
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-tl-xl rounded-tr-sm rounded-br-xl rounded-bl-sm bg-slate-50 transition-all duration-200 group-hover:bg-slate-900 group-hover:text-white ${styles.actionText}`}
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}