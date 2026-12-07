import { useState } from 'react';
import {
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Languages,
  Plus,
  X,
} from 'lucide-react';
import Reveal from '@/components/common/Reveal.jsx';
import { SUBJECT_CATEGORIES } from '@/data/landingData.js';

const CATEGORY_META = {
  'home-tuition': {
    icon: BookOpen,
    iconClass: 'text-sky-600',
    tint: 'from-sky-950/55',
    chipHover: 'hover:border-sky-300 hover:bg-sky-50 hover:text-sky-800',
    dot: 'bg-sky-500',
  },
  language: {
    icon: Languages,
    iconClass: 'text-indigo-600',
    tint: 'from-indigo-950/55',
    chipHover: 'hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-800',
    dot: 'bg-indigo-500',
  },
  'test-prep': {
    icon: Award,
    iconClass: 'text-violet-600',
    tint: 'from-violet-950/55',
    chipHover: 'hover:border-violet-300 hover:bg-violet-50 hover:text-violet-800',
    dot: 'bg-violet-500',
  },
};

/**
 * Fallback descriptions, used only when a category has no `description`
 * in landingData. Edit freely, or move into the data file.
 */
const CATEGORY_COPY = {
  'home-tuition':
    'One-to-one lessons for school subjects, matched to your grade and syllabus.',
  language:
    'Build speaking, reading and writing confidence with a mentor, at your pace.',
  'test-prep':
    'Structured practice and feedback for entrance and competitive exams.',
};

/** Number of subject chips shown before "Show all". */
const COLLAPSED_COUNT = 6;

/**
 * Swap to the fallback image once. The dataset flag prevents an endless
 * error loop if the fallback itself fails to load.
 *
 * @param {import('react').SyntheticEvent<HTMLImageElement>} event
 * @param {string | undefined} fallbackImg
 */
function handleImageError(event, fallbackImg) {
  const img = event.currentTarget;
  if (!fallbackImg || img.dataset.fallbackApplied === 'true') return;
  img.dataset.fallbackApplied = 'true';
  img.src = fallbackImg;
}

/**
 * Subject category card: inset image carrying the category identity
 * (icon, title, badge), followed by wrapping subject chips.
 *
 * @param {object} props
 * @param {object} props.category
 * @param {string | null} props.selectedSubject
 * @param {(value: string) => void} props.onSelectSubject
 */
function SubjectCard({ category, selectedSubject, onSelectSubject }) {
  const meta = CATEGORY_META[category.id] || CATEGORY_META['home-tuition'];
  const Icon = meta.icon;
  const subjectCount = category.subjects.length;
  const description = category.description || CATEGORY_COPY[category.id];
  const [expanded, setExpanded] = useState(false);
  const canCollapse = subjectCount > COLLAPSED_COUNT;

  // A selected subject always stays visible, even when the list is collapsed.
  const visibleSubjects =
    expanded || !canCollapse
      ? category.subjects
      : category.subjects.filter((item, index) => {
          const value = typeof item === 'string' ? item : item.value;
          return index < COLLAPSED_COUNT || value === selectedSubject;
        });

  return (
    <article className="group flex h-full w-full flex-col rounded-[22px] bg-white p-2.5 ring-1 ring-slate-200 transition-shadow duration-300 hover:shadow-[0_20px_40px_-24px_rgba(37,99,235,0.3)] motion-reduce:transition-none">
      {/* Inset media with identity overlaid */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-slate-100">
        <img
          src={category.img}
          onError={(e) => handleImageError(e, category.fallbackImg)}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-gradient-to-t ${meta.tint} via-transparent to-transparent`}
        />

        <span className="absolute left-3 top-3 flex size-10 items-center justify-center rounded-xl bg-white/90 shadow-sm backdrop-blur-md">
          <Icon size={18} strokeWidth={2} className={meta.iconClass} aria-hidden="true" />
        </span>

        <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-slate-700 shadow-sm backdrop-blur-md">
          {category.badge}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col px-3 pb-2.5 pt-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-xl font-bold tracking-tight text-slate-900">
            {category.title}
          </h3>
          <span className="shrink-0 text-xs font-medium text-slate-400">
            {subjectCount} {subjectCount === 1 ? 'subject' : 'subjects'}
          </span>
        </div>

        {description && (
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{description}</p>
        )}

        <p className="mt-4 text-xs font-medium text-slate-400">
          Choose a subject to find a mentor
        </p>

        {/* Subject chips */}
        <ul className="mt-2 flex flex-wrap content-start gap-2">
          {visibleSubjects.map((item) => {
            const label = typeof item === 'string' ? item : item.label;
            const value = typeof item === 'string' ? item : item.value;
            const isSelected = selectedSubject === value;

            return (
              <li key={label}>
                <button
                  type="button"
                  onClick={() => onSelectSubject(value)}
                  aria-pressed={isSelected}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border py-1.5 pl-3 pr-2.5 text-[13px] font-medium outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 active:scale-[0.98] motion-reduce:transition-none ${
                    isSelected
                      ? 'border-transparent bg-gradient-to-r from-[#0284C7] via-[#2563EB] to-[#7C3AED] text-white shadow-[0_6px_16px_-6px_rgba(37,99,235,0.5)]'
                      : `border-slate-200 bg-white text-slate-700 ${meta.chipHover}`
                  }`}
                >
                  <span>{label}</span>
                  {isSelected ? (
                    <Check size={13} strokeWidth={2.6} aria-hidden="true" />
                  ) : (
                    <Plus size={13} strokeWidth={2.2} className="text-slate-400" aria-hidden="true" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {canCollapse && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="mt-4 inline-flex w-fit cursor-pointer items-center gap-1 rounded-md text-xs font-semibold text-slate-600 outline-none transition-colors hover:text-[#2563EB] focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
          >
            {expanded ? 'Show fewer' : `Show all ${subjectCount}`}
            <ChevronDown
              size={14}
              strokeWidth={2.2}
              aria-hidden="true"
              className={`transition-transform duration-200 motion-reduce:transition-none ${
                expanded ? 'rotate-180' : ''
              }`}
            />
          </button>
        )}
      </div>
    </article>
  );
}

/**
 * Tutoring subjects section.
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

  const categories = [homeTuition, language, testPrep];

  return (
    <section
      id="subjects"
      aria-labelledby="subjects-heading"
      className="relative mx-auto max-w-[1440px] px-3 py-12 sm:px-5 lg:px-8"
    >
      <Reveal variant="fade-up">
        <div className="mx-auto mb-11 max-w-xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-600 shadow-2xs">
            <BookOpen size={13} strokeWidth={2} className="text-sky-600" aria-hidden="true" />
            <span>Comprehensive Curriculum</span>
          </div>

          <h2
            id="subjects-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Tutoring{' '}
            <span className="bg-gradient-to-r from-[#0284C7] via-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">
              Subjects
            </span>
          </h2>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-500 sm:text-base">
            Pick a subject or exam track to connect with a verified mentor.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {categories.map((category, index) => (
          <Reveal
            key={category.id}
            variant="fade-up"
            delay={index * 90}
            className="flex w-full"
          >
            <SubjectCard
              category={category}
              selectedSubject={activeSubject}
              onSelectSubject={handleSelect}
            />
          </Reveal>
        ))}
      </div>

      {/* Active selection */}
      <div aria-live="polite" className="mt-8 flex min-h-[44px] justify-center">
        {activeSubject && (
          <div className="animate-fadeIn inline-flex items-center gap-2.5 rounded-full bg-white py-2 pl-4 pr-2 text-xs text-slate-700 shadow-[0_8px_24px_-10px_rgba(15,23,42,0.15)] ring-1 ring-slate-200 sm:text-sm">
            <CheckCircle2 size={16} className="shrink-0 text-emerald-600" aria-hidden="true" />
            <span>
              Selected subject:{' '}
              <strong className="font-semibold text-slate-900">{activeSubject}</strong>
            </span>
            <button
              type="button"
              onClick={() => setActiveSubject(null)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium text-slate-500 outline-none transition-colors hover:bg-slate-100 hover:text-slate-800 focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              <X size={13} aria-hidden="true" />
              <span>Clear</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
