import { Award, TrendingUp } from 'lucide-react';
import {
  GROWTH_PILLARS,
  GROWTH_PILLARS_HEADING,
  REALITY_SECTION,
  WHY_FEEFLEX_HERO,
  WHY_METRICS,
} from '@/data/whyFeeFlexData';
import WhyMetricsPanel from '@/features/why-feeflex/WhyMetricsPanel';
import WhyRealitySection from '@/features/why-feeflex/WhyRealitySection';
import WhyGrowthPillars from '@/features/why-feeflex/WhyGrowthPillars';
import WhyComparisonSection from '@/features/why-feeflex/WhyComparisonSection';

/**
 * Distinct editorial & data-storytelling "Why FeeFlex Education" page preserving exact
 * copy alongside pastel metric tiles, soft Bento growth pillars, and ecosystem comparison.
 */
export default function WhyFeeFlexPage() {
  return (
    <main className="animate-page-enter relative min-h-screen overflow-x-clip bg-gradient-to-br from-slate-50 via-sky-50/35 to-amber-50/30 pb-16">
      {/* Subtle ambient washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-sky-200/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-56 -left-24 h-96 w-96 rounded-full bg-amber-200/25 blur-3xl"
      />

      {/* Distinct Animated Hero Banner */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white/75 backdrop-blur-xl">
        <img
          src="/images/why-feeflex-hero-bg.svg"
          alt=""
          aria-hidden="true"
          className="animate-why-bg pointer-events-none absolute inset-0 h-full w-full object-cover object-right select-none motion-reduce:animate-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/78 to-transparent"
        />

        <div className="relative mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-wider text-blue-700 uppercase">
              <span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-blue-600" />
              <span>{WHY_FEEFLEX_HERO.eyebrow}</span>
            </div>

            <h1 className="mt-3 font-display text-[32px] leading-tight font-bold tracking-tight text-slate-900 sm:text-[40px]">
              {WHY_FEEFLEX_HERO.title}
            </h1>

            <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600 sm:text-[16px]">
              {WHY_FEEFLEX_HERO.subtitle}
            </p>

            <div className="mt-5 inline-flex flex-wrap items-center divide-y divide-slate-300/70 rounded-lg border border-slate-300/70 bg-white/45 backdrop-blur-xs sm:divide-x sm:divide-y-0">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] text-slate-700">
                <TrendingUp className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                <span>Personalized Academic Growth</span>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] text-slate-700">
                <Award className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                <span>Verified Home & Online Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="relative mx-auto max-w-[1440px] space-y-8 px-4 pt-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <WhyMetricsPanel metrics={WHY_METRICS} />
          </div>
          <div className="lg:col-span-8">
            <WhyRealitySection reality={REALITY_SECTION} />
          </div>
        </div>

        <WhyGrowthPillars
          heading={GROWTH_PILLARS_HEADING}
          pillars={GROWTH_PILLARS}
        />

        <WhyComparisonSection />
      </div>
    </main>
  );
}
