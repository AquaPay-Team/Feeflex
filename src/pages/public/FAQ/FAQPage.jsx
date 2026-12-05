import { useEffect, useState } from 'react';
import {
  ChevronDown,
  GraduationCap,
  HelpCircle,
  ShieldCheck,
  Users,
} from 'lucide-react';

const FAQ_CATEGORIES = [
  {
    id: 'students-parents',
    label: 'Students & Parents',
    heading: 'For Students & Parents',
    icon: Users,
    items: [
      {
        question: 'How does FeeFlex verify tutor backgrounds?',
        answer:
          'Every instructor listing undergoes strict internal administrative screening. We cross-verify government ID metrics, academic degree logs, and stated domain credentials before awarding the platforms high-visibility verification seal.',
      },
      {
        question: 'Are there any hidden matchmaking platform charges?',
        answer:
          'No. FeeFlex prioritizes complete structural pricing transparency. Searching the regional educational index and submitting match criteria requests is completely free for parents and students.',
      },
      {
        question: 'What happens if a tutor drops a batch mid-way?',
        answer:
          'Our secure payment ledger log acts as an escrow-like mechanism. Installment milestones clear dynamically according to verified syllabus progression. If continuity breaks, unserviced balances are held securely for reallocation or exit rules.',
      },
    ],
  },
  {
    id: 'tutors-institutes',
    label: 'Tutors & Institutes',
    heading: 'For Tutors & Institutes',
    icon: GraduationCap,
    items: [
      {
        question: 'How long does the profile authorization baseline take?',
        answer:
          'Once you upload clear qualification credentials and structural identity sheets, our data review node processes compliance verification within 48 to 72 business hours.',
      },
      {
        question: 'How are active tuition funds routed to my account?',
        answer:
          'When student milestone logs register as fulfilled, our automated clearing matrix executes instant ledger settlements directly to your registered bank account via safe automated clearing channels.',
      },
    ],
  },
];

/**
 * FeeFlex Frequently Asked Questions page with Ecosystem Filters sidebar and accordions,
 * matching the Services, Tutors, Privacy Policy, Terms of Service, and Disclaimer theme.
 */
export default function FAQPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [openKey, setOpenKey] = useState('students-parents-0');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const visibleCategories =
    selectedCategory === 'all'
      ? FAQ_CATEGORIES
      : FAQ_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  const toggleItem = (key) => {
    setOpenKey((prev) => (prev === key ? null : key));
  };

  return (
    <main className="animate-page-enter relative min-h-screen overflow-x-clip bg-gradient-to-br from-slate-100 via-blue-50/50 to-indigo-50/60 pb-16">
      {/* Subtle ambient mesh washes matching Services & Tutors pages */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-blue-200/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 right-0 h-[420px] w-[420px] rounded-full bg-indigo-200/30 blur-3xl"
      />

      {/* Light Glass Hero Banner */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white/75 backdrop-blur-xl">
        <img
          src="/images/tutors-hero-bg.svg"
          alt=""
          aria-hidden="true"
          className="animate-tutors-bg pointer-events-none absolute inset-0 h-full w-full object-cover object-right select-none motion-reduce:animate-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/75 to-transparent"
        />

        <div className="relative mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-wider text-indigo-700 uppercase">
              <span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-indigo-600" />
              <span>Help &amp; Knowledge Base</span>
            </div>

            <h1 className="mt-3 font-display text-[32px] leading-tight font-bold tracking-tight text-slate-900 sm:text-[40px]">
              Frequently Asked Questions
            </h1>

            <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600 sm:text-[16px]">
              Find rapid, transparent answers regarding FeeFlex profile matching, background
              validation rules, and transactional ledger routing protocols.
            </p>

            <div className="mt-5 inline-flex flex-wrap items-center divide-y divide-slate-300/70 rounded-lg border border-slate-300/70 bg-white/45 backdrop-blur-xs sm:divide-x sm:divide-y-0">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] text-slate-700">
                <HelpCircle className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                <span>3 Ecosystem Categories</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] text-slate-700">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                <span>Verified Platform Policies</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main 1440px Layout with Left Ecosystem Filters Sidebar + Right Accordions */}
      <div className="relative mx-auto max-w-[1440px] px-4 pt-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          {/* Ecosystem Filters Sidebar */}
          <aside aria-label="Ecosystem filters" className="w-full shrink-0 lg:sticky lg:top-24 lg:w-[290px] xl:w-[320px]">
            <div className="rounded-2xl border border-white/90 bg-white/80 p-5 shadow-[0_8px_28px_rgb(15,23,42,0.04)] ring-1 ring-slate-900/5 backdrop-blur-xl">
              <h2 className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                Ecosystem Filters
              </h2>

              <nav className="mt-3 flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-[14px] font-medium transition-colors ${
                    selectedCategory === 'all'
                      ? 'bg-blue-50 text-blue-700 ring-1 ring-blue-600/15'
                      : 'text-slate-700 hover:bg-slate-100/80 hover:text-slate-900'
                  }`}
                >
                  <span>All Topics</span>
                  <span className="text-[12px] text-slate-500 tabular-nums">
                    {FAQ_CATEGORIES.reduce((acc, c) => acc + c.items.length, 0)}
                  </span>
                </button>

                {FAQ_CATEGORIES.map((category) => {
                  const Icon = category.icon;
                  const active = selectedCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => setSelectedCategory(category.id)}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-[14px] font-medium transition-colors ${
                        active
                          ? 'bg-blue-50 text-blue-700 ring-1 ring-blue-600/15'
                          : 'text-slate-700 hover:bg-slate-100/80 hover:text-slate-900'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{category.label}</span>
                      </span>
                      <span className="text-[12px] text-slate-500 tabular-nums">
                        {category.items.length}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Right FAQ Sections */}
          <div className="min-w-0 flex-1 space-y-6">
            {visibleCategories.map((category) => {
              const Icon = category.icon;
              return (
                <section
                  key={category.id}
                  aria-labelledby={`faq-heading-${category.id}`}
                  className="animate-card-reveal relative overflow-hidden rounded-2xl border border-white/90 bg-white/80 p-6 shadow-[0_8px_28px_rgb(15,23,42,0.04)] ring-1 ring-slate-900/5 backdrop-blur-xl sm:p-8"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 opacity-75"
                  />

                  <div className="flex items-center gap-3 border-b border-slate-200/70 pb-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50/90 text-blue-600 ring-1 ring-blue-600/15">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h2
                      id={`faq-heading-${category.id}`}
                      className="font-display text-[20px] font-bold tracking-tight text-slate-900 sm:text-[22px]"
                    >
                      {category.heading}
                    </h2>
                  </div>

                  <div className="mt-5 space-y-3">
                    {category.items.map((item, idx) => {
                      const key = `${category.id}-${idx}`;
                      const isOpen = openKey === key;
                      return (
                        <div
                          key={item.question}
                          className="overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50/70 transition-colors hover:border-blue-200/80 hover:bg-white"
                        >
                          <button
                            type="button"
                            onClick={() => toggleItem(key)}
                            aria-expanded={isOpen}
                            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                          >
                            <span className="font-display text-[15px] font-semibold text-slate-900">
                              {item.question}
                            </span>
                            <ChevronDown
                              className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                                isOpen ? 'rotate-180 text-blue-600' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>

                          {isOpen && (
                            <div className="border-t border-slate-200/60 px-5 pt-3 pb-4 text-[14px] leading-relaxed text-slate-600">
                              {item.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
