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
        title: "Elite Home Tutoring",
        subtitle: "1-on-1 Personalized Mentorship at Your Doorstep",
        image: "/images/services/home-tutoring.png",
        floatingStat: "+35% Exam Retention",
        dockBg: "bg-blue-600",
        dockHover: "hover:bg-blue-500",
        accentColor: "blue",
        ctaText: "Find a Home Tutor",
        ctaLink: "/tutors?mode=home",
        description:
          "Vetted subject specialists who adapt to your child's exact learning speed with weekly progress milestones and zero commute fatigue.",
        highlights: [
          "Background-verified & demo-tested educators",
          "Customized weekly study plans & parent reports",
          "Flexible evening and weekend home slots",
        ],
        subjects: ["Mathematics", "Physics & Chemistry", "Coding", "English", "Boards Prep"],
      },
      {
        id: "online-education",
        number: "02",
        shortTitle: "Online Education",
        title: "Interactive Online Education",
        subtitle: "Live Two-Way Digital Classrooms Anywhere",
        image: "/images/services/online-education.png",
        floatingStat: "HD Whiteboard & Recordings",
        dockBg: "bg-emerald-500",
        dockHover: "hover:bg-emerald-400",
        accentColor: "emerald",
        ctaText: "Explore Online Classes",
        ctaLink: "/tutors?mode=online",
        description:
          "High-engagement live sessions with shared digital whiteboards, instant doubt resolution, and automatic class recordings for exam revision.",
        highlights: [
          "Real-time collaborative canvas & screen sharing",
          "Auto-archived session recordings & PDF notes",
          "Learn from top educators across India",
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
      "Discover audited coaching centers and pay tuition fees with milestone-backed escrow security.",
    services: [
      {
        id: "coaching-directories",
        number: "03",
        shortTitle: "Coaching Directories",
        title: "Verified Coaching Directories",
        subtitle: "Transparent Discovery for Local Academies",
        image: "/images/services/coaching-directories.png",
        floatingStat: "100% Audited Batches",
        dockBg: "bg-rose-500",
        dockHover: "hover:bg-rose-400",
        accentColor: "rose",
        ctaText: "Browse Coaching Centers",
        ctaLink: "/institutes",
        description:
          "Compare neighborhood coaching institutes with verified student reviews, real batch sizes, and upfront fee breakdowns before enrolling.",
        highlights: [
          "Verified batch strength & faculty credentials",
          "Side-by-side fee & scholarship comparison",
          "Book free trial classes directly online",
        ],
        liveMetrics: [
          { label: "Fee Transparency", value: "Zero Hidden Charges" },
          { label: "Reviews", value: "Enrolled Students Only" },
        ],
      },
      {
        id: "smart-payment",
        number: "04",
        shortTitle: "Smart Fee & PG",
        title: "Smart Fee & Payment Gateway",
        subtitle: "Milestone-Protected Tuition Escrow Engine",
        image: "/images/services/smart-payment.png",
        floatingStat: "Zero-Risk Escrow Lock",
        dockBg: "bg-amber-500",
        dockHover: "hover:bg-amber-400",
        accentColor: "amber",
        ctaText: "Explore Fee Protection",
        ctaLink: "/about#fee-protection",
        description:
          "Never pay an entire year's fee upfront blindly. Funds stay protected in escrow and release automatically as classes are delivered.",
        highlights: [
          "Instant UPI, Card & NetBanking receipts",
          "Flexible monthly or milestone installments",
          "Automated pro-rata refund guarantee",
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