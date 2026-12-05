import { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  Languages,
} from 'lucide-react';
import Reveal from '@/components/common/Reveal.jsx';
import { SUBJECT_CATEGORIES } from '@/data/landingData.js';

const CATEGORY_ICONS = {
  'home-tuition': BookOpen,
  language: Languages,
  'test-prep': Award,
};

/**
 * Clean inset-media card with structured 2-column interactive subject items.
 */
function SubjectCard({ category, selectedSubject, onSelectSubject }) {
  const Icon = CATEGORY_ICONS[category.id] || BookOpen;

  return (
    <article className="group h-full rounded-2xl bg-white/75 backdrop-blur-xl border border-slate-200/85 p-5 flex flex-col justify-between shadow-[0_8px_24px_-12px_rgba(15,23,42,0.06)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:bg-white hover:border-[#012954]/20 hover:shadow-[0_18px_40px_-14px_rgba(1,41,84,0.12)]">
      <div>
        {/* Clean Card Header */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-[#012954]/[0.07] text-[#012954] flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:bg-[#012954] group-hover:text-white">
              <Icon size={17} strokeWidth={1.9} aria-hidden="true" />
            </span>
            <h3 className="font-display text-lg font-bold text-slate-900 tracking-tight truncate">
              {category.title}
            </h3>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-[11px] font-medium shrink-0">
            {category.badge}
          </span>
        </div>

        {/* Unobstructed Inset Image Frame */}
        <div className="mt-4 h-44 rounded-xl overflow-hidden border border-slate-200/70 bg-slate-100">
          <img
            src={category.img}
            onError={(e) => {
              if (category.fallbackImg) {
                e.currentTarget.src = category.fallbackImg;
              }
            }}
            alt={category.title}
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </div>

        {/* Structured 2-Column Subject Grid */}
        <div className="mt-5 grid grid-cols-2 gap-2">
          {category.subjects.map((item) => {
            const label = typeof item === 'string' ? item : item.label;
            const value = typeof item === 'string' ? item : item.value;
            const isSelected = selectedSubject === value;
            const isWide = label.length > 15;

            return (
              <button
                key={label}
                type="button"
                onClick={() => onSelectSubject(value)}
                className={`group/item flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-left text-xs font-medium border transition-all duration-150 active:scale-[0.98] cursor-pointer ${
                  isWide ? 'col-span-2' : ''
                } ${
                  isSelected
                    ? 'bg-[#012954] text-white border-[#012954] shadow-xs'
                    : 'bg-slate-50/70 hover:bg-[#012954]/[0.06] text-slate-700 hover:text-[#012954] border-slate-200/70 hover:border-[#012954]/25'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span
                    aria-hidden="true"
                    className={`w-1.5 h-1.5 rounded-full shrink-0 transition-transform duration-150 ${
                      isSelected
                        ? 'bg-white scale-110'
                        : 'bg-[#012954]/30 group-hover/item:bg-[#012954] group-hover/item:scale-125'
                    }`}
                  />
                  <span className="truncate">{label}</span>
                </span>
                {isSelected ? (
                  <Check size={13} strokeWidth={2.2} className="shrink-0 text-white" aria-hidden="true" />
                ) : (
                  <ChevronRight
                    size={13}
                    strokeWidth={2}
                    aria-hidden="true"
                    className="shrink-0 text-[#012954] opacity-0 -translate-x-1 transition-all duration-150 group-hover/item:opacity-100 group-hover/item:translate-x-0"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Minimal Footer Hint */}
      <div className="mt-5 pt-3.5 border-t border-slate-200/60 flex items-center justify-between text-[11px] font-medium text-slate-400">
        <span>Click any subject to book</span>
        <span className="inline-flex items-center gap-0.5 text-[#012954] font-semibold">
          Explore
          <ArrowUpRight
            size={13}
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </article>
  );
}

/**
 * Tutoring Subject section with clean minimalistic inset-media cards and structured subject rows.
 *
 * @param {object} props
 * @param {(subjectName: string) => void} [props.onSelectSubject]
 */
export default function SubjectsSection({ onSelectSubject }) {
  const { homeTuition, language, testPrep } = SUBJECT_CATEGORIES;
  const [activeSubject, setActiveSubject] = useState(null);

  const handleSelect = (subjectValue) => {
    setActiveSubject(subjectValue);
    if (typeof onSelectSubject === 'function') {
      onSelectSubject(subjectValue);
    }
  };

  return (
    <section id="subjects" className="relative py-12 px-3 sm:px-5 max-w-[1440px] mx-auto">
      {/* Section Header */}
      <Reveal variant="fade-up">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#012954]/80">
            Comprehensive Curriculum
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mt-2">
            Tutoring Subject
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Pick a subject or exam track to connect with a verified mentor.
          </p>
        </div>
      </Reveal>

      {/* Clean 3-Card Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Reveal variant="fade-up" delay={0}>
          <SubjectCard
            category={homeTuition}
            selectedSubject={activeSubject}
            onSelectSubject={handleSelect}
          />
        </Reveal>

        <Reveal variant="fade-up" delay={90}>
          <SubjectCard
            category={language}
            selectedSubject={activeSubject}
            onSelectSubject={handleSelect}
          />
        </Reveal>

        <Reveal variant="fade-up" delay={180}>
          <SubjectCard
            category={testPrep}
            selectedSubject={activeSubject}
            onSelectSubject={handleSelect}
          />
        </Reveal>
      </div>

      {/* Interactive Selection Feedback Pill */}
      {activeSubject && (
        <div className="mt-7 flex justify-center animate-fadeIn">
          <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-sm text-xs sm:text-sm text-slate-700">
            <CheckCircle2 size={16} className="text-emerald-600 shrink-0" aria-hidden="true" />
            <span>
              Selected Subject:{' '}
              <strong className="text-[#012954] font-semibold">{activeSubject}</strong>
            </span>
            <button
              type="button"
              onClick={() => setActiveSubject(null)}
              className="ml-2 text-xs font-medium text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              Clear
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
