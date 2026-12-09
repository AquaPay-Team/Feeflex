export const SERVICES_HERO = {
  eyebrow: 'FeeFlex Platform Overview',
  title: 'FeeFlex Ecosystem & Services',
  subtitle:
    'An all-in-one educational platform linking student ambitions with top-tier educators while handling complex tuition fee logistics safely and transparently.',
};

export const SERVICES_DATA = [
  {
    id: 'home-tutoring',
    stepNumber: '01',
    audience: 'learning',
    shortLabel: 'Home Tutoring',
    iconKey: 'home',
    accent: 'blue',
    title: 'Elite Home Tutoring Network',
    badge: 'Personalized 1-on-1 Learning',
    
    description:
      "Our premium Home Tutoring program bridges the gap between classrooms and customized care. We hand-select educational experts to teach directly at your residence, providing a secure, high-focus environment that helps students build profound conceptual clarity. This eliminates long travel times and allows tailored pacing built entirely around the student's unique learning curves.",
    listHeading: 'Operational Framework:',
    highlights: [
      {
        label: 'Strict Verification:',
        text: 'Every tutor undergoes thorough background screenings, academic credential evaluations, and teaching demo checks.',
      },
      {
        label: 'Syllabus Alignment:',
        text: 'Specialized matching for CBSE, ICSE, IGCSE, IB, and state-specific education boards.',
      },
      {
        label: 'Custom Progress Audits:',
        text: 'Continuous feedback loops through regular test metrics tracked accurately within the FeeFlex system.',
      },
    ],
    ctaLabel: 'Find a Home Tutor',
    ctaTo: '/tutors',

    rightSectionTitle: 'Popular Segments Covered',
    rightChips: [
      'Mathematics (K-12)',
      'Physics & Chemistry',
      'Biology & Life Sciences',
      'Commerce & Accountancy',
      'Early Foundation Years',
    ],
    callout: {
      title: 'Did You Know?',
      body: 'Students using verified one-on-one tutors report up to a 35% improvement in immediate classroom assessment outcomes within the first school term.',
    },
  },
  {
    id: 'online-education',
    stepNumber: '02',
    audience: 'learning',
    shortLabel: 'Online Education',
    iconKey: 'laptop',
    accent: 'indigo',
    title: 'Next-Generation Online Education',
    badge: 'Anywhere, Anytime Classrooms',
    description:
      'FeeFlex brings top-performing digital tutors right to your screens. By removing regional restrictions, students gain access to world-class subject educators regardless of location. The virtual classroom suite utilizes intelligent technology optimizations to preserve deep user engagement and maximize lesson absorption.',
    listHeading: 'Technological Integration:',
    highlights: [
      {
        label: 'High-Definition Streaming:',
        text: 'Zero-lag audio and crisp live video configurations built cleanly for remote learning environments.',
      },
      {
        label: 'Interactive Workspaces:',
        text: 'Real-time shared digital whiteboards, rapid screen-shares, and instant system asset exchanges.',
      },
      {
        label: 'Class Archives:',
        text: 'Automated system backups capturing your live sessions so students can review complex formulas anytime.',
      },
    ],
    ctaLabel: 'Explore Online Tutors',
    ctaTo: '/tutors',
    rightSectionTitle: 'Interactive Feature Matrix',
    rightBullets: [
      'In-class instant chat and voice polls',
      'Downloadable daily practice assignments',
      'Automated schedule sync & reminders',
      'Parent portal for attendance audits',
    ],
  },
  {
    id: 'coaching-directories',
    stepNumber: '03',
    audience: 'infrastructure',
    shortLabel: 'Coaching Directories',
    iconKey: 'building',
    accent: 'sky',
    title: 'Premium Coaching Center & Institute Directories',
    badge: 'Structured Competitive Preparation',
    description:
      'For students who thrive in structural group environments and competitive peer cycles, we aggregate elite local physical institutions and organized live batch modules. FeeFlex allows you to evaluate comprehensive center descriptions, actual teacher experience profiles, precise batch timing setups, and historical results data transparently.',
    listHeading: 'Core Directory Domains:',
    highlights: [
      {
        label: 'Competitive Portals:',
        text: 'Targeted preparation structures for national and state-level engineering, medical, and banking entrance streams.',
      },
      {
        label: 'Board Specialist Centers:',
        text: 'Dedicated coaching cohorts for secondary and higher secondary benchmark exams.',
      },
      {
        label: 'Skill Expansion Academies:',
        text: 'Professional institutes emphasizing coding, dynamic language skills, and test prep like IELTS/TOEFL.',
      },
    ],
    ctaLabel: 'Browse Coaching Centers',
    ctaTo: '/contact',
    rightSectionTitle: 'Verified Framework Metrics',
    rightMetrics: [
      {
        label: 'Batch Size Balance:',
        text: 'Transparent limits reported.',
      },
      {
        label: 'Faculty Transparency:',
        text: 'Direct background history logs.',
      },
      {
        label: 'Genuine Reviews:',
        text: 'Verified student feedback loops.',
      },
    ],
  },
  {
    id: 'smart-payment-gateway',
    stepNumber: '04',
    audience: 'infrastructure',
    shortLabel: 'Smart Fee & PG',
    iconKey: 'shield',
    accent: 'emerald',
    title: 'Smart Payment Gateway & Fee Architecture',
    badge: 'Encrypted & Seamless Ledger System',
    description:
      'The cornerstone of FeeFlex is our highly reliable, automated tuition fee architecture. We solve payment discrepancies by providing parents and academic centers with an unified digital billing ledger. No more awkward check handovers or missed dates—our system tracks balances down to the last decimal with immediate ledger tracking and itemized digital receipt generation.',
    listHeading: 'Financial Ecosystem Capabilities:',
    highlights: [
      {
        label: 'Omnichannel Methods:',
        text: 'Full operational integration for Unified Payments Interface (UPI), secure banking pathways, and verified cards.',
      },
      {
        label: 'Structured Installments:',
        text: 'Break massive lumpsum course fees down into effortless, manageable payment cycles.',
      },
      {
        label: 'Secure Milestone Escrow:',
        text: 'Funds are routed with transparent protection protocols, released perfectly in tune with scheduled educational delivery.',
      },
    ],
    ctaLabel: 'See How Fee Protection Works', 
    ctaTo: '/how-it-works',
    rightCalloutBlock: {
      title: 'Payment Safety Safeguards',
      body: 'All operational payment channels running through the FeeFlex engine comply strictly with standard processing protocols. Your sensitive information is safeguarded via encrypted network layers, guaranteeing that financial records and transaction logs stay fully protected round-the-clock.',
    },
    ctaLabel: 'Find a Home Tutor',
    ctaTo: '/tutors'
  },
];

// ============================================================================
// VISUAL SPLIT-CONTAINER SHOWCASE DATA (Used by Redesigned ServicesPage)
// ============================================================================

export const SERVICE_CONTAINERS = [
  {
    containerId: "learning-formats",
    badge: "Personal & Live Learning",
    heading: "Personalized Learning Formats",
    subheading:
      "Choose between dedicated one-on-one home mentorship or interactive digital classrooms built around your academic pace.",
    services: [
      {
        id: "home-tutoring",
        number: "01",
        shortTitle: "Home Tutoring",
        title: "Elite Home Tutoring Network",
        subtitle: "Personalized 1-on-1 Mentorship at Your Doorstep",
        image: "/images/services/smart-payment.png",
        dockBg: "bg-blue-600",
        dockHover: "hover:bg-blue-500",
        accentColor: "blue",
        ctaText: "Find a Home Tutor",
        ctaLink: "/tutors?mode=home",
        description:
          "Hand-selected educational experts teach directly at your residence—eliminating commute fatigue with tailored pacing built around your unique learning curve.",
        highlights: [
          "Strict background screenings & teaching demo checks",
          "Aligned with CBSE, ICSE, IGCSE, IB & State Boards",
          "Weekly progress audits & parent feedback reports",
        ],
        liveMetrics: [
          { label: "Learning Format", value: "1-on-1 at Home" },
          { label: "Assessment Impact", value: "+35% Retention" },
        ],
      },
      {
        id: "online-education",
        number: "02",
        shortTitle: "Online Education",
        title: "Next-Generation Online Education",
        subtitle: "Anywhere, Anytime Interactive Classrooms",
        image: "/images/services/coaching-directories.png",
        dockBg: "bg-indigo-600",
        dockHover: "hover:bg-indigo-500",
        accentColor: "indigo",
        ctaText: "Explore Online Tutors",
        ctaLink: "/tutors?mode=online",
        description:
          "Connect with top-performing subject educators across India through zero-lag live video, collaborative digital whiteboards, and auto-archived class recordings.",
        highlights: [
          "Real-time shared whiteboards & rapid screen-sharing",
          "Automated session recordings & downloadable notes",
          "In-class doubt resolution & parent attendance sync",
        ],
        liveMetrics: [
          { label: "Session Mode", value: "1:1 & Micro-Batch" },
          { label: "Revision Access", value: "24/7 Cloud Replay" },
        ],
      },
    ],
  },
  {
    containerId: "ecosystem-protection",
    badge: "Verified Institutes & FinTech",
    heading: "Verified Institutes & Smart Fee Protection",
    subheading:
      "Evaluate audited local coaching academies transparently and protect tuition payments with milestone escrow.",
    services: [
      {
        id: "coaching-directories",
        number: "03",
        shortTitle: "Coaching Directories",
        title: "Verified Coaching & Institute Directories",
        subtitle: "Structured Competitive & Board Preparation",
        image: "/images/services/online-education.png",
        dockBg: "bg-amber-500",
        dockHover: "hover:bg-amber-400",
        accentColor: "amber",
        ctaText: "Browse Coaching Centers",
        ctaLink: "/contact",
        description:
          "Compare neighborhood coaching centers with verified student reviews, real batch strength limits, faculty profiles, and transparent fee breakdowns.",
        highlights: [
          "Dedicated JEE, NEET, Banking & Board exam cohorts",
          "Transparent batch size limits & faculty logs",
          "Verified reviews strictly from enrolled students",
        ],
        liveMetrics: [
          { label: "Fee Transparency", value: "Zero Hidden Charges" },
          { label: "Batch Audit", value: "Verified Strength" },
        ],
      },
      {
        id: "smart-payment-gateway",
        number: "04",
        shortTitle: "Smart Fee & PG",
        title: "Smart Payment Gateway & Fee Architecture",
        subtitle: "Milestone-Protected Tuition Escrow Engine",
        image: "/images/services/home-tutoring.png",
        dockBg: "bg-emerald-600",
        dockHover: "hover:bg-emerald-500",
        accentColor: "emerald",
        ctaText: "See How Fee Protection Works",
        ctaLink: "/how-it-works",
        description:
          "Never pay a massive lumpsum fee upfront blindly. Route payments via UPI, cards, or installments into escrow—released only as classes are delivered.",
        highlights: [
          "Instant UPI, Card & NetBanking itemized receipts",
          "Flexible monthly or milestone installment cycles",
          "Encrypted ledger with automated refund protection",
        ],
        escrowSteps: [
          { step: "1", label: "Pay via UPI / Card" },
          { step: "2", label: "Held in Escrow" },
          { step: "3", label: "Released on Delivery" },
        ],
      },
    ],
  },
];

export const ALL_SERVICES = SERVICE_CONTAINERS.flatMap((group) =>
  group.services.map((service) => ({
    ...service,
    containerId: group.containerId,
  }))
);
