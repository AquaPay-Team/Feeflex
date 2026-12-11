import {
  GROWTH_PILLARS,
  GROWTH_PILLARS_HEADING,
  REALITY_SECTION,
  WHY_FEEFLEX_HERO,
  WHY_METRICS,
} from '@/data/whyFeeFlexData';
import { ComplianceHero } from '@/features/compliance/ComplianceSections';
import WhyMetricsPanel from '@/features/why-feeflex/WhyMetricsPanel';
import WhyRealitySection from '@/features/why-feeflex/WhyRealitySection';
import WhyGrowthPillars from '@/features/why-feeflex/WhyGrowthPillars';
import WhyComparisonSection from '@/features/why-feeflex/WhyComparisonSection';

const WHY_PILLARS = [
  { iconKey: 'trendingUp', label: 'Personalized Academic Growth' },
  { iconKey: 'award', label: 'Verified Home & Online Support' },
];

/**
 * Why FeeFlex Education page styled with the Privacy & Compliance light-frosted theme.
 */
export default function WhyFeeFlexPage() {
  return (
    <main className="animate-page-enter relative min-h-screen overflow-x-clip bg-[#F1F5F9] pb-16 font-sans text-slate-900">
      <ComplianceHero
        headingId="why-feeflex-hero-heading"
        eyebrow={WHY_FEEFLEX_HERO.eyebrow}
        title={WHY_FEEFLEX_HERO.title}
        subtitle={WHY_FEEFLEX_HERO.subtitle}
        trustPillars={WHY_PILLARS}
        primaryCta={{ to: '/tutors', label: 'Browse Verified Tutors' }}
        secondaryCta={{ href: '#why-feeflex-details', label: 'Explore Insights' }}
        showNav={false}
      />

      {/* Main Content Container */}
      <div
        id="why-feeflex-details"
        className="relative mx-auto max-w-[1440px] space-y-8 px-3 pt-4 sm:px-5 lg:px-8"
      >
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
