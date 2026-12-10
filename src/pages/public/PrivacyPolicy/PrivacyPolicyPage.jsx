import { useEffect } from 'react';
import privacySecurityMesh from '@/assets/images/privacy-security-mesh.png';
import { PRIVACY_POLICY_DATA } from '@/data/complianceData';
import {
  ComplianceExtraSection,
  ComplianceHero,
  ComplianceMetricsGrid,
  ComplianceSplitSection,
  GrievanceRedressalCard,
} from '@/features/compliance/ComplianceSections';

const PRIVACY_PILLARS = [
  { iconKey: 'lock', label: '256-Bit SSL' },
  { iconKey: 'shieldCheck', label: 'GDPR Compliant' },
  { iconKey: 'eyeOff', label: 'Zero Data Selling' },
];

/**
 * FeeFlex Privacy Policy page matching the HomePage theme and modern card design.
 */
export default function PrivacyPolicyPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const {
    eyebrow,
    title,
    titleAccent,
    subtitle,
    metrics,
    philosophy,
    safeguardsHeading,
    safeguards,
    extraSection,
    grievance,
  } = PRIVACY_POLICY_DATA;

  return (
    <main className="min-h-screen overflow-x-clip bg-[#F1F5F9] font-sans text-slate-900">
      <ComplianceHero
        headingId="privacy-hero-heading"
        eyebrow={eyebrow}
        title={title}
        titleAccent={titleAccent}
        subtitle={subtitle}
        trustPillars={PRIVACY_PILLARS}
        imageSrc={privacySecurityMesh}
        imageAlt="FeeFlex privacy and data security network"
        secondaryCta={{ href: '#privacy-philosophy', label: 'Data Protection Policy' }}
      />

      <ComplianceMetricsGrid metrics={metrics} ariaLabel="Privacy protection commitments" />

      <ComplianceSplitSection
        id="privacy-philosophy"
        eyebrow="Our Philosophy"
        heading={philosophy.heading}
        paragraphs={philosophy.paragraphs}
        callout={{
          title: 'Your Trust Matters',
          description:
            'We maintain transparent and responsible information handling across every student, parent, and educator interaction on FeeFlex.',
        }}
        cardsHeading={safeguardsHeading}
        cards={safeguards}
      />

      <ComplianceExtraSection extraSection={extraSection} />

      <GrievanceRedressalCard grievance={grievance} />
    </main>
  );
}
