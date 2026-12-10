import { useEffect } from 'react';
import termsArtwork from '@/assets/images/TermsOfService.png';
import { TERMS_OF_SERVICE_DATA } from '@/data/complianceData';
import {
  ComplianceExtraSection,
  ComplianceHero,
  ComplianceMetricsGrid,
  ComplianceSplitSection,
  GrievanceRedressalCard,
} from '@/features/compliance/ComplianceSections';

const TERMS_PILLARS = [
  { iconKey: 'fileCheck', label: 'Valid Framework' },
  { iconKey: 'badgeCheck', label: 'Verified Profiles' },
  { iconKey: 'scale', label: 'Fair Rules' },
];

/**
 * FeeFlex Terms of Service page matching the HomePage theme and modern card design.
 */
export default function TermsOfServicePage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const {
    eyebrow,
    title,
    titleAccent,
    subtitle,
    metrics,
    rules,
    coreTermsHeading,
    coreTerms,
    extraSection,
    grievance,
  } = TERMS_OF_SERVICE_DATA;

  return (
    <main className="min-h-screen overflow-x-clip bg-[#F1F5F9] font-sans text-slate-900">
      <ComplianceHero
        headingId="terms-hero-heading"
        eyebrow={eyebrow}
        title={title}
        titleAccent={titleAccent}
        subtitle={subtitle}
        trustPillars={TERMS_PILLARS}
        imageSrc={termsArtwork}
        imageAlt="FeeFlex terms of service and platform governance"
        secondaryCta={{ href: '#platform-rules', label: 'Participation Rules' }}
      />

      <ComplianceMetricsGrid metrics={metrics} ariaLabel="Terms of service highlights" />

      <ComplianceSplitSection
        id="platform-rules"
        eyebrow="Platform Governance"
        heading={rules.heading}
        paragraphs={rules.paragraphs}
        cardsHeading={coreTermsHeading}
        cards={coreTerms}
      />

      <ComplianceExtraSection extraSection={extraSection} />

      <GrievanceRedressalCard grievance={grievance} />
    </main>
  );
}
