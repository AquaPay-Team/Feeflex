import { useEffect } from 'react';
import refundArtwork from '@/assets/images/RefundCancellationPage.png';
import { PRIVACY_POLICY_DATA, REFUND_CANCELLATION_DATA } from '@/data/complianceData';
import {
  ComplianceExtraSection,
  ComplianceHero,
  ComplianceMetricsGrid,
  ComplianceSplitSection,
  GrievanceRedressalCard,
} from '@/features/compliance/ComplianceSections';

const REFUND_PILLARS = [
  { iconKey: 'clock', label: '5–7 Day Refund' },
  { iconKey: 'calculator', label: 'Prorated Fairly' },
  { iconKey: 'alertCircle', label: '48-Hr Disputes' },
];

/**
 * FeeFlex Refund & Cancellation Policy page matching the HomePage theme and modern card design.
 */
export default function RefundCancellationPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const {
    eyebrow,
    title,
    titleAccent,
    subtitle,
    metrics,
    tracking,
    rulesHeading,
    rules,
    extraSection,
  } = REFUND_CANCELLATION_DATA;

  return (
    <main className="min-h-screen overflow-x-clip bg-[#F1F5F9] font-sans text-slate-900">
      <ComplianceHero
        headingId="refund-hero-heading"
        eyebrow={eyebrow}
        title={title}
        titleAccent={titleAccent}
        subtitle={subtitle}
        trustPillars={REFUND_PILLARS}
        imageSrc={refundArtwork}
        imageAlt="FeeFlex refund and cancellation settlement tracking"
        secondaryCta={{ href: '#settlement-tracking', label: 'Settlement Rules' }}
      />

      <ComplianceMetricsGrid metrics={metrics} ariaLabel="Refund and cancellation highlights" />

      <ComplianceSplitSection
        id="settlement-tracking"
        eyebrow="Transaction Accountability"
        heading={tracking.heading}
        paragraphs={tracking.paragraphs}
        callout={{
          title: tracking.tatTitle,
          description: tracking.tatDescription,
        }}
        cardsHeading={rulesHeading}
        cards={rules}
      />

      <ComplianceExtraSection extraSection={extraSection} />

      <GrievanceRedressalCard grievance={PRIVACY_POLICY_DATA.grievance} />
    </main>
  );
}
