import { Award, ShieldCheck } from 'lucide-react';
import {
  ABOUT_HERO,
  ABOUT_METRICS,
  FEEFLEX_PILLARS,
  GENESIS_STRATEGY,
} from '@/data/aboutData';
import AboutMetricsGrid from '@/features/about/AboutMetricsGrid';
import AboutGenesisSection from '@/features/about/AboutGenesisSection';
import AboutEducationJourney from '@/features/about/AboutEducationJourney';

/**
 * Glassmorphic FeeFlex About Company page preserving exact Genesis Strategy,
 * Metrics, and Pillars copy alongside light animations and an interactive education journey.
 */
export default function AboutPage() {
  return (
    <main className="animate-page-enter relative min-h-screen overflow-x-clip bg-gradient-to-br from-slate-100 via-indigo-50/40 to-violet-50/40 pb-16">
      {/* Subtle ambient washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-indigo-200/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-56 -left-24 h-96 w-96 rounded-full bg-violet-200/25 blur-3xl"
      />

      {/* Distinct Animated About Hero Banner */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white/75 backdrop-blur-xl">
        <img
          src="/images/about-hero-bg.svg"
          alt=""
          aria-hidden="true"
          className="animate-about-bg pointer-events-none absolute inset-0 h-full w-full object-cover object-right select-none motion-reduce:animate-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/78 to-transparent"
        />

        <div className="relative mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-wider text-indigo-700 uppercase">
              <span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-indigo-600" />
              <span>{ABOUT_HERO.eyebrow}</span>
            </div>

            <h1 className="mt-3 font-display text-[32px] leading-tight font-bold tracking-tight text-slate-900 sm:text-[40px]">
              {ABOUT_HERO.title}
            </h1>

            <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600 sm:text-[16px]">
              {ABOUT_HERO.subtitle}
            </p>

            <div className="mt-5 inline-flex flex-wrap items-center divide-y divide-slate-300/70 rounded-lg border border-slate-300/70 bg-white/45 backdrop-blur-xs sm:divide-x sm:divide-y-0">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] text-slate-700">
                <Award className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                <span>Verified Educator Standard</span>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] text-slate-700">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                <span>Transparent Fee Architecture</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="relative mx-auto max-w-[1440px] space-y-8 px-4 pt-8 sm:px-6 lg:px-8">
        <AboutMetricsGrid metrics={ABOUT_METRICS} />

        <AboutGenesisSection
          strategy={GENESIS_STRATEGY}
          pillars={FEEFLEX_PILLARS}
        />

        <AboutEducationJourney />
      </div>
    </main>
  );
}
