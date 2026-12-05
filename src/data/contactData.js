export const CONTACT_HERO = {
  eyebrow: 'FeeFlex Support Desk',
  title: 'Connect With FeeFlex Support',
  subtitle:
    'Have questions about tutor verifications, enrollment status, or tuition billing structures? Our administrative desk is standing by to assist you.',
};

export const SUPPORT_DESKS = [
  {
    id: 'student-parent-support',
    iconKey: 'student',
    accent: 'blue',
    title: 'Student & Parent Support',
    description:
      'Reach out for real-time clarity regarding open tutor matching requests, specific syllabus mapping profiles, or structural payment setup tracking.',
    footerLabel: 'Response Scope: Within 12-24 Business Hours',
    defaultCategory: 'Student & Parent Support',
  },
  {
    id: 'educator-institute-panel',
    iconKey: 'educator',
    accent: 'indigo',
    title: 'Educator & Institute Panel',
    description:
      'Dedicated channel for background check updates, system ledger verification, payout schedules, or updating institutional batch slots profiles.',
    footerLabel: 'Response Scope: Mon to Sat (9:00 AM - 6:00 PM)',
    defaultCategory: 'Educator & Institute Panel',
  },
  {
    id: 'ecosystem-trust-security',
    iconKey: 'trust',
    accent: 'emerald',
    title: 'Ecosystem Trust & Security',
    description:
      'Direct administrative desk evaluating payment installment tracking rules, encrypted gateway ledger settlement status, or transactional security reports.',
    footerLabel: 'Priority Gateway Level Protocols Active',
    defaultCategory: 'Ecosystem Trust & Security',
  },
];

export const DIRECT_CHANNELS = {
  email: {
    label: 'OFFICIAL EMAIL SUPPORT',
    value: 'support@nexasofttechnology.com',
    href: 'mailto:support@nexasofttechnology.com',
  },
  phone: {
    label: 'DIRECT PHONE LINE',
    value: '+91 7567574758',
    telHref: 'tel:+917567574758',
    hours: 'Mon to Sat (9:00 AM - 6:00 PM)',
  },
};

export const TICKET_CATEGORIES = [
  'Student & Parent Support',
  'Educator & Institute Panel',
  'Ecosystem Trust & Security',
  'Tutor Verification & Onboarding',
  'Enrollment & Batch Mapping',
  'Tuition Billing & Fee Ledger',
  'General Inquiry',
];

export const HELPDESK_FORM_COPY = {
  title: 'Transmit Secure Helpdesk Request',
  subtitle:
    'Fill out the parameters below to log your administrative record directly onto the FeeFlex database queue.',
  fields: {
    fullName: {
      label: 'YOUR REGISTERED FULL NAME',
      placeholder: 'e.g., Amit Kumar',
    },
    email: {
      label: 'ACTIVE COMMUNICATION EMAIL ADDRESS',
      placeholder: 'e.g., amit.kumar@domain.com',
    },
    mobile: {
      label: 'ASSOCIATED PRIMARY MOBILE NUMBER',
      placeholder: '10-Digit Mobile',
    },
    category: {
      label: 'PRIMARY TICKET CLASSIFICATION AREA',
      placeholder: 'Select Category',
    },
    narrative: {
      label: 'COMPREHENSIVE NARRATIVE OF REQUEST / DISCREPANCY',
      placeholder:
        'Please detail your platform context or transactional ID records here so our engineers can trace logs efficiently...',
    },
  },
  submitLabel: 'Dispatch Secure Ticket to Desk',
  verificationNote: {
    title: 'Important Verification Rule Note',
    body: 'To safeguard institutional and personal account privacy parameters, FeeFlex will only process ledger details or profile modifications matching verification metadata linked explicitly to your registered phone records.',
  },
};

export const QUICK_SUPPORT_FAQS = [
  {
    id: 'faq-verification',
    question: 'How long does tutor profile verification take?',
    answer:
      'Submitted educator profiles are reviewed within 24–48 business hours after validating identity and academic credentials.',
    category: 'Tutor Verification & Onboarding',
  },
  {
    id: 'faq-matching',
    question: 'How quickly will I get a response on tutor matching?',
    answer:
      'Student & Parent Support queries are answered within 12–24 business hours via your registered email or phone.',
    category: 'Student & Parent Support',
  },
  {
    id: 'faq-ledger',
    question: 'What details should I include for fee ledger queries?',
    answer:
      'Include your registered mobile number, educator or institute name, and transaction reference so our desk can verify metadata securely.',
    category: 'Tuition Billing & Fee Ledger',
  },
];
