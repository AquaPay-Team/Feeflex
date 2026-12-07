import { ArrowRight, BellRing, IndianRupee, UserCheck } from 'lucide-react';
import Reveal from '@/components/common/Reveal.jsx';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Create Free Profile',
    description:
      'Add your contact details, city, qualifications, and credentials to highlight your profile.',
    icon: UserCheck,
    accentClass:
      'border-sky-200/80 bg-sky-50/80 text-sky-600 group-hover:border-sky-300 group-hover:bg-sky-100/70',
  },
  {
    step: '02',
    title: 'Get Student Enquiries',
    description:
      'Verify with FeeFlex Education to receive enquiries on mobile and email, and schedule demo classes.',
    icon: BellRing,
    accentClass:
      'border-indigo-200/80 bg-indigo-50/80 text-indigo-600 group-hover:border-indigo-300 group-hover:bg-indigo-100/70',
  },
  {
    step: '03',
    title: 'Earn Handsome Income',
    description:
      'Connect with motivated students nearby and grow a steady, reliable tutoring income.',
    icon: IndianRupee,
    accentClass:
      'border-violet-200/80 bg-violet-50/80 text-violet-600 group-hover:border-violet-300 group-hover:bg-violet-100/70',
  },
];

/**
 * Minimalistic 3-step Tutor Process section with 1px hairline borders,
 * subtle hover elevation, and logo-matched accents.
 *
 * @param {object} props
 * @param {(mode: 'tutor') => void} props.onOpenAuthModal
 */
export default function TutorProcessSection({ onOpenAuthModal }) {
  return (
    <section
      id="tutor-process"
      className="mx-auto max-w-[1440px] px-3 py-12 sm:px-5 lg:px-8"
    >
      <Reveal variant="fade-up">
        <div className="mx-auto mb-10 max-w-xl text-center">
          <span className="inline-flex items-center rounded-full border border-slate-200/80 bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-600 shadow-2xs">
            For Educators
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Tutor{' '}
            <span className="bg-gradient-to-r from-[#0284C7] via-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">
              Process
            </span>
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-500 sm:text-base">
            Start receiving verified student enquiries in three simple steps.
          </p>
        </div>
      </Reveal>

      <Reveal variant="fade-scale" delay={80}>
        <div className="relative overflow-hidden rounded-[28px] border border-slate-200/90 bg-white p-2 shadow-[0_14px_40px_-16px_rgba(15,23,42,0.08)] sm:p-3">
          {/* Subtle Top Hairline Accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"
          />

          <div className="grid grid-cols-1 divide-y divide-slate-200/75 md:grid-cols-3 md:divide-x md:divide-y-0">
            {PROCESS_STEPS.map((item) => {
              const IconComponent = item.icon;

              return (
                <div
                  key={item.step}
                  className="group flex flex-col items-center rounded-2xl px-6 py-8 text-center transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50/80 sm:px-8 sm:py-10"
                >
                  <span className="mb-4 inline-flex items-center rounded-full border border-slate-200/80 bg-slate-50 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-slate-500 transition-colors group-hover:border-slate-300 group-hover:bg-white group-hover:text-slate-800">
                    STEP {item.step}
                  </span>

                  <div
                    className={`flex h-13 w-13 items-center justify-center rounded-2xl border transition-all duration-200 group-hover:scale-105 ${item.accentClass}`}
                  >
                    <IconComponent size={22} strokeWidth={2} aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 mb-2 font-display text-lg font-semibold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="max-w-[280px] text-sm leading-relaxed text-slate-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>

      {/* Minimal Bottom CTA */}
      <Reveal variant="fade-up" delay={140}>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 text-center sm:flex-row sm:gap-4">
          <span className="text-sm text-slate-500">
            Reach out to more students
          </span>
          <button
            type="button"
            onClick={() => onOpenAuthModal('tutor')}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#0284C7] via-[#2563EB] to-[#7C3AED] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-6px_rgba(124,58,237,0.45)] active:scale-[0.98]"
          >
            <span>Create your profile now</span>
            <ArrowRight
              size={15}
              strokeWidth={2.2}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </Reveal>
    </section>
  );
}
