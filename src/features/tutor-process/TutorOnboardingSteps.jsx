import { FileSearch, UserCheck, Users, Wallet } from 'lucide-react';

const STEP_META = [
  { icon: UserCheck, badge: 'bg-indigo-600 text-white', tint: 'from-indigo-50/80 to-white border-indigo-200/80' },
  { icon: FileSearch, badge: 'bg-sky-600 text-white', tint: 'from-sky-50/80 to-white border-sky-200/80' },
  { icon: Users, badge: 'bg-blue-600 text-white', tint: 'from-blue-50/80 to-white border-blue-200/80' },
  { icon: Wallet, badge: 'bg-emerald-600 text-white', tint: 'from-emerald-50/80 to-white border-emerald-200/80' },
];

/**
 * Connected horizontal onboarding timeline (Steps 1 to 4) for Tutor Process.
 */
export default function TutorOnboardingSteps({ steps }) {
  return (
    <section aria-label="Tutor onboarding timeline" className="relative">
      {/* Subtle horizontal timeline connector behind cards on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-11 right-16 left-16 hidden h-0.5 border-t-2 border-dashed border-indigo-200 lg:block"
      />

      <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, idx) => {
          const meta = STEP_META[idx] || STEP_META[0];
          const Icon = meta.icon;

          return (
            <article
              key={step.id}
              style={{ animationDelay: `${idx * 70}ms` }}
              className={`animate-card-reveal group flex flex-col justify-between rounded-2xl border bg-gradient-to-b p-6 shadow-xs backdrop-blur-xl transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${meta.tint}`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl shadow-xs transition-transform duration-300 group-hover:scale-105 ${meta.badge}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <span className="font-display text-[13px] font-bold tracking-wider text-slate-400 uppercase tabular-nums">
                    Stage 0{step.stepNumber}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-[18px] font-semibold text-slate-900">
                  {step.title}
                </h2>

                <p className="mt-2 text-[13px] leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
