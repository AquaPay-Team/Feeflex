import { useEffect, useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import faqArtwork from '@/assets/images/FAQPage.png';
import Reveal from '@/components/common/Reveal';
import { FAQ_CATEGORIES, PRIVACY_POLICY_DATA } from '@/data/complianceData';
import { COMPLIANCE_ICONS } from '@/features/compliance/complianceIcons';
import {
  ComplianceHero,
  GrievanceRedressalCard,
} from '@/features/compliance/ComplianceSections';

const FAQ_PILLARS = [
  { iconKey: 'users', label: 'Students & Parents' },
  { iconKey: 'graduationCap', label: 'Tutors & Institutes' },
  { iconKey: 'shieldCheck', label: 'Payments & Security' },
];

/**
 * FeeFlex Frequently Asked Questions page matching the HomePage theme and modern card design.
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
    <main className="min-h-screen overflow-x-clip bg-[#F1F5F9] font-sans text-slate-900">
      <ComplianceHero
        headingId="faq-hero-heading"
        eyebrow="Help & Knowledge Base"
        title="Frequently Asked"
        titleAccent="Questions"
        subtitle="Find rapid, transparent answers regarding FeeFlex profile matching, background validation rules, and transactional ledger routing protocols."
        trustPillars={FAQ_PILLARS}
        imageSrc={faqArtwork}
        imageAlt="FeeFlex frequently asked questions and help center"
        secondaryCta={{ href: '#faq-directory', label: 'Browse Questions' }}
      />

      <section
        id="faq-directory"
        aria-label="Frequently asked questions directory"
        className="mx-auto max-w-[1440px] scroll-mt-20 px-3 py-8 sm:px-5 lg:px-8"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          {/* Ecosystem Filters Sidebar */}
          <aside
            aria-label="Ecosystem filters"
            className="w-full shrink-0 lg:sticky lg:top-24 lg:w-[290px] xl:w-[320px]"
          >
            <div className="relative overflow-hidden rounded-[22px] border border-slate-200/90 bg-white/85 p-5 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.08)] backdrop-blur-xl">
              <h2 className="text-[11px] font-semibold tracking-[0.16em] text-slate-500 uppercase">
                Ecosystem Filters
              </h2>

              <nav className="mt-3 flex flex-col gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className={`flex cursor-pointer items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-colors duration-150 ${
                    selectedCategory === 'all'
                      ? 'bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-xs'
                      : 'text-[#5E554A] hover:bg-[#EFE9DF]/60 hover:text-[#1F1B16]'
                  }`}
                >
                  <span>All topics</span>
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      selectedCategory === 'all' ? 'text-white/80' : 'text-[#7B7266]'
                    }`}
                  >
                    {FAQ_CATEGORIES.reduce((acc, c) => acc + c.items.length, 0)}
                  </span>
                </button>

                {FAQ_CATEGORIES.map((category) => {
                  const Icon = COMPLIANCE_ICONS[category.iconKey] || HelpCircle;
                  const active = selectedCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => setSelectedCategory(category.id)}
                      className={`flex cursor-pointer items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-colors duration-150 ${
                        active
                          ? 'bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-xs'
                          : 'text-[#5E554A] hover:bg-[#EFE9DF]/60 hover:text-[#1F1B16]'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Icon className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                        <span>{category.label}</span>
                      </span>
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          active ? 'text-white/80' : 'text-[#7B7266]'
                        }`}
                      >
                        {category.items.length}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Right Accordion Sections */}
          <div className="min-w-0 flex-1 space-y-6">
            {visibleCategories.map((category, catIdx) => {
              const Icon = COMPLIANCE_ICONS[category.iconKey] || HelpCircle;
              return (
                <Reveal key={category.id} variant="fade-up" delay={catIdx * 60}>
                  <section
                    aria-labelledby={`faq-heading-${category.id}`}
                    className="group relative overflow-hidden rounded-[22px] border border-slate-200/90 bg-white/85 p-6 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.08)] backdrop-blur-xl transition-all duration-300 hover:border-slate-300 hover:bg-white sm:p-8"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-0 transition-all duration-700 ease-out group-hover:left-[120%] group-hover:opacity-100 motion-reduce:hidden"
                    />

                    <div className="flex items-center gap-3 border-b border-slate-200/80 pb-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h2
                        id={`faq-heading-${category.id}`}
                        className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl"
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
                            className={`overflow-hidden rounded-2xl border transition-colors ${
                              isOpen
                                ? 'border-sky-200 bg-sky-50/40'
                                : 'border-slate-200/90 bg-slate-50/70 hover:border-slate-300 hover:bg-white'
                            }`}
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
                                className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                                  isOpen ? 'rotate-180 text-slate-900' : ''
                                }`}
                                aria-hidden="true"
                              />
                            </button>

                            {isOpen && (
                              <div className="animate-fadeIn border-t border-slate-200/70 bg-white px-5 pt-3 pb-4 text-sm leading-relaxed text-slate-600">
                                {item.answer}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </section>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <GrievanceRedressalCard grievance={PRIVACY_POLICY_DATA.grievance} />
    </main>
  );
}
