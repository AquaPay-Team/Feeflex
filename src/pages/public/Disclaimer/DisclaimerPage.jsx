import { useEffect } from 'react';
import disclaimerArtwork from '@/assets/images/DisclaimerPage.png';
import { DISCLAIMER_DATA, PRIVACY_POLICY_DATA } from '@/data/complianceData';
import {
  ComplianceExtraSection,
  ComplianceHero,
  ComplianceMetricsGrid,
  ComplianceSplitSection,
  GrievanceRedressalCard,
} from '@/features/compliance/ComplianceSections';

const DISCLAIMER_PILLARS = [
  { iconKey: 'folderSearch', label: 'Directory Scope' },
  { iconKey: 'database', label: 'As-Is Baseline' },
  { iconKey: 'userCheck', label: 'Direct Evaluation' },
];

/**
 * FeeFlex Disclaimer Notice page matching the HomePage theme and modern card design.
 */
export default function DisclaimerPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const {
    eyebrow,
    title,
    titleAccent,
    subtitle,
    metrics,
    limitations,
    boundsHeading,
    bounds,
    extraSection,
  } = DISCLAIMER_DATA;

  return (
    <main className="min-h-screen overflow-x-clip bg-[#F1F5F9] font-sans text-slate-900">
      <ComplianceHero
        headingId="disclaimer-hero-heading"
        eyebrow={eyebrow}
        title={title}
        titleAccent={titleAccent}
        subtitle={subtitle}
        trustPillars={DISCLAIMER_PILLARS}
        imageSrc={disclaimerArtwork}
        imageAlt="FeeFlex legal disclaimer and liability boundaries"
        secondaryCta={{ href: '#platform-limitations', label: 'Liability Bounds' }}
      />

      <ComplianceMetricsGrid metrics={metrics} ariaLabel="Disclaimer highlights" />

      <ComplianceSplitSection
        id="platform-limitations"
        eyebrow="Validation Scope"
        heading={limitations.heading}
        paragraphs={limitations.paragraphs}
        cardsHeading={boundsHeading}
        cards={bounds}
      />

      <ComplianceExtraSection extraSection={extraSection} />

      <GrievanceRedressalCard grievance={PRIVACY_POLICY_DATA.grievance} />
    </main>
  );
}
