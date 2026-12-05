export const HOW_IT_WORKS_HERO = {
  eyebrow: 'FeeFlex Platform Process',
  title: 'How It Works',
  subtitle:
    'Discover how FeeFlex connects students with verified educational institutions and independent tutors through an structured, secure platform.',
};

export const HOW_IT_WORKS_STEPS = [
  {
    id: 'step-1',
    stepLabel: 'Step 1',
    title: 'EXPLORE & FILTER',
    iconKey: 'search',
    accent: 'blue',
  },
  {
    id: 'step-2',
    stepLabel: 'Step 2',
    title: 'VERIFY PROFILES',
    iconKey: 'verify',
    accent: 'indigo',
  },
  {
    id: 'step-3',
    stepLabel: 'Step 3',
    title: 'SECURE LEDGER MATCH',
    iconKey: 'ledger',
    accent: 'sky',
  },
  {
    id: 'step-4',
    stepLabel: 'Step 4',
    title: 'TRACK CONTINUITY',
    iconKey: 'track',
    accent: 'emerald',
  },
];

export const STUDENT_JOURNEY_SECTION = {
  heading: 'For Students & Parents',
  paragraphs: [
    'Finding reliable educational support should not involve endless phone calls and unverified profiles. FeeFlex streamlines your search query into an actionable marketplace experience. Parents can segment requirements by geographic area, academic subjects, and budget bounds.',
    'Once you select a profile baseline, you can view their verified credentials, map specific batch timelines, and authorize initial matching tokens. Our built-in ledger logic tracks installments transparently, ensuring payments align perfectly with actual class progression milestones.',
  ],
  sideHeading: 'The Student Journey',
  steps: [
    {
      id: 'targeted-discovery',
      title: '1. Targeted Discovery',
      description:
        'Filter through hundreds of home tutors, online teachers, and coaching institutes within your local region instantly.',
    },
    {
      id: 'secure-onboarding',
      title: '2. Secure Onboarding',
      description:
        'Confirm lesson parameters and initialize safe account trajectories without exposing raw contact sheets upfront.',
    },
    {
      id: 'ledger-accountability',
      title: '3. Ledger Accountability',
      description:
        'Monitor your tuition installments with clean, real-time balances that track syllabus delivery step-by-step.',
    },
  ],
};

export const EDUCATOR_PIPELINE_SECTION = {
  heading: 'For Tutors & Institutes',
  paragraphs: [
    'FeeFlex acts as an operational pipeline for verified professional educators and independent centers. Instead of spending resources on unorganized marketing outreach, your profile populates directly where regional student queries occur.',
    'Our administrative terminal provides complete control over your schedules, slot rules, and structural pricing models. By handling the onboarding documentation and financial clearing logs, FeeFlex lets you focus purely on delivering outstanding academic instructions.',
  ],
  sideHeading: 'The Educator Pipeline',
  steps: [
    {
      id: 'profile-building',
      title: '1. Profile Building',
      description:
        'Submit your academic qualifications, certificates, teaching style matrices, and preferred fee scales.',
    },
    {
      id: 'verification-check',
      title: '2. Verification Check',
      description:
        'Our administrative system cross-checks credential profiles to award a high-visibility verified seal.',
    },
    {
      id: 'class-management',
      title: '3. Class Management',
      description:
        'Accept batch student match allocations, track active logs, and enjoy automated nodal settlements.',
    },
  ],
};

export const INTERACTIVE_FLOW_GUIDES = [
  {
    id: 'student',
    label: 'Student & Parent Workflow',
    ctaLabel: 'Browse Verified Tutors',
    ctaTo: '/tutors',
    stages: [
      {
        stage: 'Stage 01',
        title: 'Filter by Class, Subject & Budget',
        summary: 'Narrow down verified home tutors, online classes, or coaching centers in seconds.',
      },
      {
        stage: 'Stage 02',
        title: 'Inspect Verified Credentials',
        summary: 'Review teaching experience, syllabus compatibility, and schedule availability.',
      },
      {
        stage: 'Stage 03',
        title: 'Lock Batch & Ledger Plan',
        summary: 'Confirm timelines securely without sharing raw personal phone sheets upfront.',
      },
      {
        stage: 'Stage 04',
        title: 'Track Milestones & Balances',
        summary: 'Follow real-time installment alignment alongside syllabus progress.',
      },
    ],
  },
  {
    id: 'educator',
    label: 'Tutor & Institute Workflow',
    ctaLabel: 'Register or Contact Desk',
    ctaTo: '/contact',
    stages: [
      {
        stage: 'Stage 01',
        title: 'Create Academic Profile',
        summary: 'Add your subjects, certifications, teaching mode, and monthly fee bands.',
      },
      {
        stage: 'Stage 02',
        title: 'Complete Credential Screening',
        summary: 'Receive the Verified Educator badge after administrative verification.',
      },
      {
        stage: 'Stage 03',
        title: 'Receive Matched Student Queries',
        summary: 'Appear directly where students in your zone and track are searching.',
      },
      {
        stage: 'Stage 04',
        title: 'Manage Batches & Settlements',
        summary: 'Keep clean attendance logs and receive automated nodal fee clearing.',
      },
    ],
  },
];
