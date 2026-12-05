import { Compass, ShieldCheck } from 'lucide-react';
import {
  EDUCATOR_PIPELINE_SECTION,
  HOW_IT_WORKS_HERO,
  HOW_IT_WORKS_STEPS,
  STUDENT_JOURNEY_SECTION,
} from '@/data/howItWorksData';
import HowItWorksStepsRibbon from '@/features/how-it-works/HowItWorksStepsRibbon';
import HowItWorksSplitCard from '@/features/how-it-works/HowItWorksSplitCard';
import HowItWorksInteractiveGuide from '@/features/how-it-works/HowItWorksInteractiveGuide';

/**
 * Glassmorphic How It Works page preserving exact step overview, Student Journey,
 * and Educator Pipeline copy with distinct hero artwork and interactive workflow preview.
 */
export default function HowItWorksPage() {
  return (
    <main className="animate-page-enter relative min-h-screen overflow-x-clip bg-gradient-to-br from-slate-100 via-blue-50/45 to-teal-50/40 pb-16">
      {/* Subtle ambient washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-blue-200/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-56 -left-24 h-96 w-96 rounded-full bg-teal-200/25 blur-3xl"
      />

      {/* Distinct Animated How It Works Hero Banner */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white/75 backdrop-blur-xl">
        <img
          src="/images/how-it-works-hero-bg.svg"
          alt=""
          aria-hidden="true"
          className="animate-howitworks-bg pointer-events-none absolute inset-0 h-full w-full object-cover object-right select-none motion-reduce:animate-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/78 to-transparent"
        />

        <div className="relative mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-wider text-blue-700 uppercase">
              <span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-blue-600" />
              <span>{HOW_IT_WORKS_HERO.eyebrow}</span>
            </div>

            <h1 className="mt-3 font-display text-[32px] leading-tight font-bold tracking-tight text-slate-900 sm:text-[40px]">
              {HOW_IT_WORKS_HERO.title}
            </h1>

            <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600 sm:text-[16px]">
              {HOW_IT_WORKS_HERO.subtitle}
            </p>

            <div className="mt-5 inline-flex flex-wrap items-center divide-y divide-slate-300/70 rounded-lg border border-slate-300/70 bg-white/45 backdrop-blur-xs sm:divide-x sm:divide-y-0">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] text-slate-700">
                <Compass className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                <span>4 Structured Steps</span>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] text-slate-700">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                <span>Verified Onboarding & Ledger</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="relative mx-auto max-w-[1440px] space-y-8 px-4 pt-8 sm:px-6 lg:px-8">
        <HowItWorksStepsRibbon steps={HOW_IT_WORKS_STEPS} />

        <HowItWorksSplitCard
          section={STUDENT_JOURNEY_SECTION}
          sidePosition="right"
          accentColor="blue"
          animationIndex={0}
        />

        <HowItWorksSplitCard
          section={EDUCATOR_PIPELINE_SECTION}
          sidePosition="left"
          accentColor="indigo"
          animationIndex={1}
        />

        <HowItWorksInteractiveGuide />
      </div>
    </main>
  );
}
