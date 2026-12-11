import {
  ONBOARDING_STEPS,
  QUALITY_STANDARDS_SECTION,
  REQUIRED_CREDENTIALS,
  TUTOR_PROCESS_HERO,
} from '@/data/tutorProcessData';
import { ComplianceHero } from '@/features/compliance/ComplianceSections';
import TutorOnboardingSteps from '@/features/tutor-process/TutorOnboardingSteps';
import TutorQualityStandardsCard from '@/features/tutor-process/TutorQualityStandardsCard';
import TutorOnboardingReadiness from '@/features/tutor-process/TutorOnboardingReadiness';

const TUTOR_PROCESS_PILLARS = [
  { iconKey: 'badgeCheck', label: '4-Stage Verification' },
  { iconKey: 'shieldCheck', label: 'Automated Nodal Settlements' },
];

/**
 * Tutor Process ("Tutor Onboarding & Matching Process") page styled with the Privacy & Compliance theme.
 */
export default function TutorProcessPage() {
  return (
    <main className="animate-page-enter relative min-h-screen overflow-x-clip bg-[#F1F5F9] pb-16 font-sans text-slate-900">
      <ComplianceHero
        headingId="tutor-process-hero-heading"
        eyebrow={TUTOR_PROCESS_HERO.eyebrow}
        title={TUTOR_PROCESS_HERO.title}
        subtitle={TUTOR_PROCESS_HERO.subtitle}
        trustPillars={TUTOR_PROCESS_PILLARS}
        primaryCta={{ to: '/tutors', label: 'Add Tutor Profile' }}
        secondaryCta={{ href: '#tutor-process-steps', label: 'View 4 Stages' }}
        showNav={false}
      />

      {/* Main Content Container */}
      <div
        id="tutor-process-steps"
        className="relative mx-auto max-w-[1440px] space-y-8 px-3 pt-4 sm:px-5 lg:px-8"
      >
        <TutorOnboardingSteps steps={ONBOARDING_STEPS} />

        <TutorQualityStandardsCard
          qualitySection={QUALITY_STANDARDS_SECTION}
          credentials={REQUIRED_CREDENTIALS}
        />

        <TutorOnboardingReadiness />
      </div>
    </main>
  );
}
