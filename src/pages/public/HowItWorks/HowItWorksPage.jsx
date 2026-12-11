import {
  EDUCATOR_PIPELINE_SECTION,
  HOW_IT_WORKS_HERO,
  HOW_IT_WORKS_STEPS,
  STUDENT_JOURNEY_SECTION,
} from '@/data/howItWorksData';
import { ComplianceHero } from '@/features/compliance/ComplianceSections';
import HowItWorksStepsRibbon from '@/features/how-it-works/HowItWorksStepsRibbon';
import HowItWorksSplitCard from '@/features/how-it-works/HowItWorksSplitCard';
import HowItWorksInteractiveGuide from '@/features/how-it-works/HowItWorksInteractiveGuide';

const HOW_IT_WORKS_PILLARS = [
  { iconKey: 'compass', label: '4 Structured Steps' },
  { iconKey: 'shieldCheck', label: 'Verified Onboarding & Ledger' },
];

/**
 * How It Works page styled with the Privacy & Compliance light-frosted theme.
 */
export default function HowItWorksPage() {
  return (
    <main className="animate-page-enter relative min-h-screen overflow-x-clip bg-[#F1F5F9] pb-16 font-sans text-slate-900">
      <ComplianceHero
        headingId="how-it-works-hero-heading"
        eyebrow={HOW_IT_WORKS_HERO.eyebrow}
        title={HOW_IT_WORKS_HERO.title}
        subtitle={HOW_IT_WORKS_HERO.subtitle}
        trustPillars={HOW_IT_WORKS_PILLARS}
        primaryCta={{ to: '/tutors', label: 'Find a Verified Tutor' }}
        secondaryCta={{ href: '#how-it-works-steps', label: 'Explore Steps' }}
        showNav={false}
      />

      {/* Main Content Container */}
      <div
        id="how-it-works-steps"
        className="relative mx-auto max-w-[1440px] space-y-8 px-3 pt-4 sm:px-5 lg:px-8"
      >
        <HowItWorksStepsRibbon steps={HOW_IT_WORKS_STEPS} />

        <HowItWorksSplitCard
          section={STUDENT_JOURNEY_SECTION}
          sidePosition="right"
          animationIndex={0}
        />

        <HowItWorksSplitCard
          section={EDUCATOR_PIPELINE_SECTION}
          sidePosition="left"
          animationIndex={1}
        />

        <HowItWorksInteractiveGuide />
      </div>
    </main>
  );
}
