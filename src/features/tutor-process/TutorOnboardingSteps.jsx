import { FileSearch, UserCheck, Users, Wallet } from 'lucide-react';
import { SurfaceCard } from '@/features/compliance/ComplianceSections';

const STEP_ICONS = [UserCheck, FileSearch, Users, Wallet];

/**
 * Connected horizontal onboarding timeline (Steps 1 to 4) styled with the Privacy & Compliance SurfaceCard theme.
 */
export default function TutorOnboardingSteps({ steps }) {
  return (
    <section aria-label="Tutor onboarding timeline" className="relative">
      {/* Subtle horizontal timeline connector behind cards on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-11 right-16 left-16 hidden h-0.5 border-t-2 border-dashed border-slate-300/80 lg:block"
      />

      <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, idx) => {
          const Icon = STEP_ICONS[idx] || UserCheck;

          return (
            <SurfaceCard
              key={step.id}
              interactive
              className="flex h-full flex-col justify-between bg-gradient-to-b from-white to-slate-50/70 p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200/90 bg-slate-50 text-slate-900 shadow-2xs transition-[transform,border-color,background-color,color] duration-300 group-hover:scale-105 group-hover:-rotate-3 group-hover:border-transparent group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-blue-500 group-hover:text-white motion-reduce:transition-none">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <span className="inline-flex items-center rounded-full border border-slate-200/90 bg-white px-2.5 py-1 font-mono text-[11px] font-bold tracking-widest text-slate-500 uppercase tabular-nums shadow-2xs transition-colors duration-200 group-hover:border-indigo-200 group-hover:bg-indigo-50/70 group-hover:text-blue-600">
                    Stage 0{step.stepNumber}
                  </span>
                </div>

                <h2 className="mt-5 font-display text-[17px] font-bold text-slate-900">
                  {step.title}
                </h2>

                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {step.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-200/75 pt-3.5">
                <span className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase transition-colors duration-200 group-hover:text-slate-700">
                  Verification Step
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-6 rounded-full bg-slate-200 transition-all duration-300 group-hover:w-10 group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-blue-500 motion-reduce:transition-none"
                />
              </div>
            </SurfaceCard>
          );
        })}
      </div>
    </section>
  );
}
