import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  GraduationCap,
  Users,
} from 'lucide-react';
import { STAKEHOLDER_JOURNEYS } from '@/data/aboutData';

const TAB_ICONS = {
  'students-parents': Users,
  tutors: GraduationCap,
  institutes: Building2,
};

/**
 * Interactive education ecosystem walkthrough showing how FeeFlex works for each stakeholder.
 */
export default function AboutEducationJourney() {
  const [activeTabId, setActiveTabId] = useState(STAKEHOLDER_JOURNEYS[0].id);

  const activeJourney =
    STAKEHOLDER_JOURNEYS.find((j) => j.id === activeTabId) ||
    STAKEHOLDER_JOURNEYS[0];

  return (
    <section
      aria-label="How FeeFlex works across the education ecosystem"
      className="rounded-2xl border border-white/90 bg-white/80 p-6 shadow-[0_8px_32px_rgb(15,23,42,0.04)] ring-1 ring-slate-900/5 backdrop-blur-xl sm:p-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200/70 pb-5 lg:flex-row lg:items-center">
        <div>
          <p className="text-[11px] font-semibold tracking-wider text-indigo-600 uppercase">
            Ecosystem Experience
          </p>
          <h2 className="mt-1 font-display text-[20px] font-bold text-slate-900 sm:text-[22px]">
            Built for Every Role in Education
          </h2>
          <p className="mt-1 text-[13px] text-slate-600">
            {activeJourney.summary}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Education roles"
          className="inline-flex flex-wrap gap-1.5 rounded-xl border border-slate-200/80 bg-slate-100/80 p-1"
        >
          {STAKEHOLDER_JOURNEYS.map((journey) => {
            const Icon = TAB_ICONS[journey.id] || Users;
            const isSelected = journey.id === activeTabId;
            return (
              <button
                key={journey.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTabId(journey.id)}
                className={`inline-flex h-9 items-center gap-2 rounded-lg px-3.5 text-[13px] font-medium transition-all ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                <span>{journey.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        key={activeJourney.id}
        className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3"
      >
        {activeJourney.steps.map((item, idx) => (
          <div
            key={item.step}
            style={{ animationDelay: `${idx * 60}ms` }}
            className="animate-card-reveal rounded-xl border border-slate-200/80 bg-slate-50/75 p-5 transition-colors hover:bg-white"
          >
            <span className="inline-flex h-7 items-center rounded-md bg-blue-50 px-2 font-display text-[12px] font-bold text-blue-700 tabular-nums">
              Step {item.step}
            </span>
            <h3 className="mt-3 font-display text-[16px] font-semibold text-slate-900">
              {item.title}
            </h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">
              {item.detail}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-5">
        <p className="text-[13px] text-slate-600">
          Ready to explore verified educators or services?
        </p>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/services"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-[13px] font-medium text-slate-800 transition-colors hover:bg-slate-50"
          >
            Explore Services
          </Link>
          <Link
            to="/tutors"
            className="group inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 text-[13px] font-medium text-white transition-colors hover:bg-blue-600"
          >
            <span>Browse Verified Tutors</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
