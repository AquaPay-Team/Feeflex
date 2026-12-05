import { useEffect } from 'react';
import {
  Clock,
  Cookie,
  EyeOff,
  FileEdit,
  FileText,
  Lock,
  Mail,
  Phone,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  UserCheck,
  UserCog,
} from 'lucide-react';
import Reveal from '@/components/common/Reveal.jsx';

const TRUST_METRICS = [
  { value: '256-Bit', label: 'SSL Encryption', icon: Lock },
  { value: '100%', label: 'GDPR Compliant', icon: ShieldCheck },
  { value: 'Zero', label: 'Data Selling', icon: EyeOff },
  { value: 'Secure', label: 'User Control', icon: SlidersHorizontal },
];

const PRIVACY_SAFEGUARDS = [
  {
    title: 'Identity Anonymity',
    description:
      'Initial connection steps conceal precise personal details from standard visitors until explicitly authorized by you.',
    icon: UserCheck,
  },
  {
    title: 'Information Rectification',
    description:
      'Users maintain complete system rights to update, extract, or request total removal of profile files at any point via dashboard tools.',
    icon: FileEdit,
  },
  {
    title: 'Cookie Minimization',
    description:
      'We trace basic functional configuration parameters simply to preserve portal state layers, never following user actions outside our domain.',
    icon: Cookie,
  },
];

const GRIEVANCE_DETAILS = [
  {
    label: 'DESIGNATED DESK',
    value: 'Grievance & Compliance Officer',
    icon: UserCog,
  },
  {
    label: 'TARGET RESOLUTION TIME',
    value: 'Within 24 to 48 Hours',
    icon: Clock,
  },
  {
    label: 'GRIEVANCE EMAIL ID',
    value: 'support@nexasofttechnology.com',
    href: 'mailto:support@nexasofttechnology.com',
    icon: Mail,
  },
  {
    label: 'DIRECT ESCALATION HELPLINE',
    value: '+91 7567574758',
    href: 'tel:+917567574758',
    icon: Phone,
  },
];

/**
 * FeeFlex Privacy Policy & Compliance page styled consistently with the rest of the application.
 */
export default function PrivacyPolicyPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="pt-4 pb-12 px-3 sm:px-5 max-w-[1440px] mx-auto space-y-6">
      {/* Glassmorphic Header Card matching Home sections */}
      <Reveal variant="fade-up">
        <section className="rounded-1xl bg-white/75 backdrop-blur-2xl border border-slate-200/90 shadow-[0_18px_48px_-16px_rgba(1,41,84,0.1)] p-8 sm:p-12 lg:p-14 text-center relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-[#012954]/50 to-transparent"
          />

          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFFFFF]/[0.06] border border-[#FFFFFF]/15 text-[#012954] text-xs font-semibold mb-4">
            <ShieldCheck size={15} strokeWidth={2} aria-hidden="true" />
            <span>Legal &amp; Data Protection</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Privacy Policy
          </h1>

          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Your privacy is paramount. Learn how FeeFlex Education, managed by{' '}
            <span className="font-semibold text-slate-800">Nexasoft Technologies Pvt Ltd</span>,
            gathers, manages, safeguards, and respects your data parameters across our portal.
          </p>
        </section>
      </Reveal>

      {/* 4 Security & Trust Highlight Cards with crisp borders */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-3">
        {TRUST_METRICS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <Reveal key={item.label} variant="fade-scale" delay={idx * 70}>
              <div className="group h-full rounded-2xl bg-white/75 backdrop-blur-xl border border-slate-90/90 hover:border-[#012954]/30 shadow-[0_10px_28px_-12px_rgba(15,23,42,0.07)] hover:shadow-[0_18px_40px_-14px_rgba(1,41,84,0.14)] p-6 sm:p-7 text-center flex flex-col items-center justify-center transition-all duration-200 hover:-translate-y-1 hover:bg-white">
                <span className="w-10 h-10 rounded-xl bg-[#FFFFFF]/[0.07] text-[#012954] flex items-center justify-center mb-3.5 transition-colors duration-100 group-hover:bg-[#012954] group-hover:text-white">
                  <Icon size={18} strokeWidth={1.9} aria-hidden="true" />
                </span>
                <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#012954] tracking-tight">
                  {item.value}
                </p>
                <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
                  {item.label}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>

      {/* Data Protection Philosophy & Privacy Safeguards */}
      <Reveal variant="fade-up" delay={80}>
        <section className="rounded-3xl bg-white/75 backdrop-blur-2xl border border-slate-200/90 shadow-[0_18px_48px_-16px_rgba(1,41,84,0.08)] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-10 h-10 rounded-xl bg-[#012954]/[0.07] text-[#012954] flex items-center justify-center shrink-0">
                    <FileText size={18} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                    Data Protection Philosophy
                  </h2>
                </div>
                <div className="w-12 h-1 rounded-full bg-[#012954] mb-6" />

                <div className="space-y-4 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                  <p>
                    At FeeFlex Education (a brand of Nexasoft Technologies Pvt Ltd), we recognize that academic directory platforms handle deeply personal parameters—including identity credentials, qualification sheets, contact maps, and explicit tuition ledger logs. We treat this data as highly confidential operational assets that belong entirely to the user.
                  </p>
                  <p>
                    We exclusively collect details required to establish clean matches between students and verified instructional centers. This includes name, educational requirements, communication lines, and localized geography details. No transactional or billing card logs are directly structured onto our baseline hardware nodes; everything handles through bank-grade settlement partners managed by Nexasoft Technologies Pvt Ltd.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-2.5 mb-2">
                <Shield size={18} strokeWidth={2} className="text-[#012954]" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-[#012954]">
                  Privacy Safeguards
                </h3>
              </div>

              {PRIVACY_SAFEGUARDS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group rounded-2xl bg-slate-50/80 hover:bg-white border border-slate-200/90 hover:border-[#012954]/30 p-4 sm:p-5 transition-all duration-200"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="w-9 h-9 rounded-xl bg-[#012954]/[0.07] text-[#012954] flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-200 group-hover:bg-[#012954] group-hover:text-white">
                        <Icon size={16} strokeWidth={1.9} aria-hidden="true" />
                      </span>
                      <div>
                        <h4 className="font-display text-sm sm:text-base font-bold text-slate-900">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Grievance Redressal Mechanism */}
      <Reveal variant="fade-up" delay={120}>
        <section className="rounded-3xl bg-white/75 backdrop-blur-2xl border border-slate-200/90 shadow-[0_18px_48px_-16px_rgba(1,41,84,0.08)] p-6 sm:p-10 lg:p-12">
          <div className="max-w-3xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#012954]/80">
              Compliance &amp; Support
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1.5">
              Grievance Redressal Mechanism
            </h2>
            <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
              In accordance with applicable Information Technology Rules and Data Protection Regulations, if you have any questions, concerns, or complaints regarding data privacy, account security, or platform compliance, you may directly contact the Grievance Officer at Nexasoft Technologies Pvt Ltd.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {GRIEVANCE_DETAILS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="group rounded-2xl bg-slate-50/75 hover:bg-white border border-slate-200/90 hover:border-[#012954]/30 p-5 flex items-center gap-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-12px_rgba(1,41,84,0.12)]"
                >
                  <span className="w-11 h-11 rounded-xl bg-[#012954]/[0.07] text-[#012954] flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:bg-[#012954] group-hover:text-white">
                    <Icon size={18} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-1 inline-block font-display text-sm sm:text-base font-bold text-[#012954] hover:underline break-all"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-1 font-display text-sm sm:text-base font-bold text-[#012954]">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </Reveal>
    </div>
  );
}
