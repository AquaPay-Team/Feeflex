/**
 * Centralized compliance, legal, and FAQ content for FeeFlex public pages.
 * Structured to be easily replaced or hydrated from a backend CMS / API in the future.
 */

export const PRIVACY_POLICY_DATA = {
  eyebrow: 'Legal & Data Protection',
  title: 'Privacy Policy',
  subtitle:
    'Your privacy is paramount. Learn how FeeFlex Education, managed by Nexasoft Technologies Pvt Ltd, gathers, manages, safeguards, and respects your data parameters across our portal.',
  metrics: [
    { value: '256-Bit', label: 'SSL Encryption', iconKey: 'lock', accent: 'blue' },
    { value: '100%', label: 'GDPR Compliant', iconKey: 'shieldCheck', accent: 'emerald' },
    { value: 'Zero', label: 'Data Selling', iconKey: 'eyeOff', accent: 'indigo' },
    { value: 'Secure', label: 'User Control', iconKey: 'sliders', accent: 'sky' },
  ],
  philosophy: {
    heading: 'Data Protection Philosophy',
    subheading: 'Minimal collection, strict confidentiality, and bank-grade settlement isolation',
    paragraphs: [
      'At FeeFlex Education (a brand of Nexasoft Technologies Pvt Ltd), we recognize that academic directory platforms handle deeply personal parameters—including identity credentials, qualification sheets, contact maps, and explicit tuition ledger logs. We treat this data as highly confidential operational assets that belong entirely to the user.',
      'We exclusively collect details required to establish clean matches between students and verified instructional centers. This includes name, educational requirements, communication lines, and localized geography details. No transactional or billing card logs are directly structured onto our baseline hardware nodes; everything handles through bank-grade settlement partners managed by Nexasoft Technologies Pvt Ltd.',
    ],
  },
  safeguardsHeading: 'Privacy Safeguards',
  safeguards: [
    {
      title: 'Identity Anonymity',
      description:
        'Initial connection steps conceal precise personal details from standard visitors until explicitly authorized by you.',
      iconKey: 'userCheck',
    },
    {
      title: 'Information Rectification',
      description:
        'Users maintain complete system rights to update, extract, or request total removal of profile files at any point via dashboard tools.',
      iconKey: 'fileEdit',
    },
    {
      title: 'Cookie Minimization',
      description:
        'We trace basic functional configuration parameters simply to preserve portal state layers, never following user actions outside our domain.',
      iconKey: 'cookie',
    },
  ],
  grievance: {
    heading: 'Grievance Redressal Mechanism',
    subheading: 'Dedicated compliance escalation & user support channel',
    description:
      'In accordance with applicable Information Technology Rules and Data Protection Regulations, if you have any questions, concerns, or complaints regarding data privacy, account security, or platform compliance, you may directly contact the Grievance Officer at Nexasoft Technologies Pvt Ltd.',
    items: [
      { label: 'Designated Desk', value: 'Grievance & Compliance Officer', iconKey: 'userCog' },
      { label: 'Target Resolution Time', value: 'Within 24 to 48 Hours', iconKey: 'clock' },
      {
        label: 'Grievance Email ID',
        value: 'support@nexasofttechnology.com',
        href: 'mailto:support@nexasofttechnology.com',
        iconKey: 'mail',
      },
      {
        label: 'Direct Escalation Helpline',
        value: '+91 7567574758',
        href: 'tel:+917567574758',
        iconKey: 'phone',
      },
    ],
  },
};

export const TERMS_OF_SERVICE_DATA = {
  eyebrow: 'Legal & Platform Terms',
  title: 'Terms of Service',
  subtitle:
    'Operating framework parameters governing user actions, authentication rules, and systemic responsibilities on FeeFlex Education, owned and operated by Nexasoft Technologies Pvt Ltd.',
  metrics: [
    { value: 'Valid', label: 'User Framework', iconKey: 'fileCheck', accent: 'blue' },
    { value: 'Fair', label: 'Listing Parameters', iconKey: 'scale', accent: 'emerald' },
    { value: 'Verified', label: 'Account Security', iconKey: 'badgeCheck', accent: 'indigo' },
    { value: 'Transparent', label: 'Usage Integrity', iconKey: 'eye', accent: 'sky' },
  ],
  rules: {
    heading: 'Platform Participation Rules',
    subheading: 'Standards for educator listings, student interactions, and account conduct',
    paragraphs: [
      'By logging into FeeFlex Education (a brand of Nexasoft Technologies Pvt Ltd), users accept explicit structural terms designed to preserve professional interaction across our community. This portal serves as an interactive bridge matching students to registered local institutes and freelance subject tutors.',
      'All registered educators are required to display accurate professional backgrounds, certification metrics, and fee plans. Misrepresentation of execution standards, fake background files, or disruptive platform actions will result in immediate termination of account nodes from our discovery index by Nexasoft Technologies Pvt Ltd.',
    ],
  },
  coreTermsHeading: 'Core Terms Overview',
  coreTerms: [
    {
      title: 'Account Integrity',
      description:
        'Users must shield account access keys and assume entire operational liability for all activities logged through their terminal panels.',
      iconKey: 'keyRound',
    },
    {
      title: 'Intermediation Boundaries',
      description:
        'FeeFlex Education structures the infrastructure to check, map, and view details but does not directly supervise private remote or physical sessions.',
      iconKey: 'sliders',
    },
    {
      title: 'Content Parameters',
      description:
        'Reviews, comments, or data posted through community portals must not violate regional regulations or contain abusive text strings.',
      iconKey: 'messageWarning',
    },
  ],
  grievance: {
    heading: 'Dispute Resolution & Grievance Redressal',
    subheading: 'Statutory compliance & nodal escalation channel',
    description:
      'In accordance with statutory mandates under the Consumer Protection and Information Technology Acts, users may escalate service discrepancies, terms violations, or account disputes directly to the Grievance Officer at Nexasoft Technologies Pvt Ltd.',
    items: [
      { label: 'Nodal Desk', value: 'Grievance & Terms Nodal Desk', iconKey: 'userCog' },
      { label: 'Resolution SLA', value: 'Within 24 to 48 Hours', iconKey: 'clock' },
      {
        label: 'Official Escalation Email',
        value: 'support@nexasofttechnology.com',
        href: 'mailto:support@nexasofttechnology.com',
        iconKey: 'mail',
      },
      {
        label: 'Direct Support Line',
        value: '+91 7567574758',
        href: 'tel:+917567574758',
        iconKey: 'phone',
      },
    ],
  },
};

export const REFUND_CANCELLATION_DATA = {
  eyebrow: 'Billing & Settlement Policy',
  title: 'Refund & Cancellation',
  subtitle:
    'Clear cancellation rules, prorated fee accounting, and refund timelines for tuition transactions on FeeFlex Education, owned and operated by Nexasoft Technologies Pvt Ltd.',
  tracking: {
    heading: 'Financial Transaction Tracking',
    subheading: 'Digital accountability, milestone timelines, and settlement turnaround',
    paragraphs: [
      'FeeFlex Education (a brand owned and operated by Nexasoft Technologies Pvt Ltd) structures digital accountability tools across all tuition transactions. Since academic allocations involve batch reservations within local institutes or specific slot parameters for private tutors, clear balance timelines are required.',
      'Subscription plans or profile promotion options handling directly on our administrative terminal can be cancelled at any point, becoming effective at the end of the current accounting run. Tuition transactions track explicitly based on specific milestone timelines defined prior to matching.',
    ],
    tatTitle: 'Refund Turnaround Time (TAT)',
    tatDescription:
      'Upon approval of a cancellation or dispute request, all eligible refunds will be processed and credited back to the original payment source within 5 to 7 business days by Nexasoft Technologies Pvt Ltd.',
  },
  rulesHeading: 'Settlement Rules',
  rules: [
    {
      title: 'Batch Cancellations',
      description:
        'Terminating a session mapping before the official start window triggers a full credit return, minus applicable gateway processor fees.',
      iconKey: 'calendarX',
    },
    {
      title: 'Prorated Processing',
      description:
        'Discontinuing an ongoing class trajectory mid-month recalculates account logs using actual executed hours, resolving balances fairly.',
      iconKey: 'calculator',
    },
    {
      title: 'Dispute Resolution',
      description:
        'If an instructional profile fails to show up or meet mapped syllabus milestones, clients can file balance disputes through their logs within 48 hours.',
      iconKey: 'alertCircle',
    },
  ],
};

export const DISCLAIMER_DATA = {
  eyebrow: 'Legal Boundaries',
  title: 'Disclaimer Notice',
  subtitle:
    'Legal boundaries clarifying directory data liability, validation scopes, and independent match tracking parameters.',
  metrics: [
    { value: 'Directory', label: 'Information Scope', iconKey: 'folderSearch', accent: 'blue' },
    { value: 'As-Is', label: 'Data Provision', iconKey: 'database', accent: 'emerald' },
    { value: 'Third-Party', label: 'Content Hosting', iconKey: 'globe', accent: 'indigo' },
    { value: 'User', label: 'Verification Responsibility', iconKey: 'userCheck', accent: 'sky' },
  ],
  limitations: {
    heading: 'Platform Information Limitations',
    subheading: 'Discovery scope, independent evaluations, and service availability baseline',
    paragraphs: [
      'The info displayed across the FeeFlex Education portal serves general discovery and match-mapping purposes only. While we apply strict validation logic to cross-examine certificate numbers, qualification entries, and local school records, we cannot guarantee total accuracy.',
      'FeeFlex disclaims all liability for real-world interactions, academic outcomes, or performance variances within independent private tutoring circles. Users should perform direct evaluations before completing financial settlements or sharing long-term scheduling requirements.',
    ],
  },
  boundsHeading: 'Liability Bounds',
  bounds: [
    {
      title: 'No Result Guarantees',
      description:
        'We map profile tools and index track metrics but do not promise explicit improvements in academic grades or institutional exams.',
      iconKey: 'alertTriangle',
    },
    {
      title: 'External Link Infrastructure',
      description:
        'Our platform blocks unverified tracking scripts, but we assume no liability for third-party landing pages or payment vendor portals.',
      iconKey: 'externalLink',
    },
    {
      title: 'Continuous Service Availability',
      description:
        'Portal access parameters are provided on an "as-available" logic baseline. We are not liable for accidental data outages during server maintenance windows.',
      iconKey: 'serverCrash',
    },
  ],
};

export const FAQ_CATEGORIES = [
  {
    id: 'students-parents',
    label: 'Students & Parents',
    heading: 'For Students & Parents',
    iconKey: 'users',
    items: [
      {
        question: 'How does FeeFlex verify tutor backgrounds?',
        answer:
          'Every tutor profile undergoes identity and PAN verification along with academic qualification checks before being listed in our discovery directory.',
      },
      {
        question: 'Are there any hidden matchmaking platform charges?',
        answer:
          'No. Browsing verified tutors, filtering by location or subject, and submitting tuition enquiries are completely transparent with no hidden matchmaking fees.',
      },
      {
        question: 'What happens if a tutor drops a batch mid-way?',
        answer:
          'Discontinuing an ongoing class mid-month triggers prorated fee accounting based on actual executed hours, and you can also file a balance dispute within 48 hours.',
      },
    ],
  },
  {
    id: 'tutors-institutes',
    label: 'Tutors & Institutes',
    heading: 'For Tutors & Institutes',
    iconKey: 'graduationCap',
    items: [
      {
        question: 'How long does the profile authorization baseline take?',
        answer:
          'Once you submit your Tutor Registration with valid PAN and qualification details, initial verification and dashboard activation typically complete within 24 to 48 hours.',
      },
      {
        question: 'How are active tuition funds routed to my account?',
        answer:
          'All tuition fee settlements are processed through bank-grade settlement partners managed by Nexasoft Technologies Pvt Ltd according to your agreed milestone schedule.',
      },
    ],
  },
  {
    id: 'payments-security',
    label: 'Payments & Security',
    heading: 'Payments & Security',
    iconKey: 'shieldCheck',
    items: [
      {
        question: 'How are tuition payments and refunds processed?',
        answer:
          'Upon approval of an eligible cancellation or dispute request, refunds are credited back to the original payment source within 5 to 7 business days.',
      },
      {
        question: 'Is my personal and financial data protected?',
        answer:
          'Yes. Portal sessions use 256-bit SSL encryption, card credentials are never stored on our baseline hardware nodes, and we enforce zero data selling.',
      },
    ],
  },
];
