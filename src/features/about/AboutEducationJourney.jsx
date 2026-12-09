import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  GraduationCap,
  Building2,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

import groupStudyImg from '@/assets/images/group-study.png';
import studentTeacherImg from '@/assets/images/student-with-teacher.png';
import aboutEcosystemImg from '@/assets/images/about-ecosystem.jpg';
import { STAKEHOLDER_JOURNEYS } from '@/data/aboutData';

const STAKEHOLDER_PRESETS = [
  {
    key: 'students-parents',
    matchWords: ['student', 'parent', 'family', 'learner'],
    defaultLabel: 'Students & Parents',
    icon: Users,
    image: groupStudyImg,
    imageAlt:
      'Parents and children completing transparent online tuition fee payment together on FeeFlex',
    imagePosition: 'object-center',
    accentBadge: 'bg-teal-900 text-white',
    stepCircle: 'bg-teal-900 text-white border-teal-900',
    ctaTo: '/tutors',
    ctaLabel: 'Find Verified Tutors',
  },
  {
    key: 'educators-tutors',
    matchWords: ['educator', 'tutor', 'mentor', 'teacher'],
    defaultLabel: 'Educators & Tutors',
    icon: GraduationCap,
    image: studentTeacherImg,
    imageAlt:
      'Educator mentoring a student with structured sessions and clear fee tracking',
    imagePosition: 'object-top',
    accentBadge: 'bg-amber-900 text-white',
    stepCircle: 'bg-amber-900 text-white border-amber-900',
    ctaTo: '/tutor-process',
    ctaLabel: 'View Tutor Onboarding',
  },
  {
    key: 'coaching-institutes',
    matchWords: ['institute', 'coaching', 'academy', 'center', 'centre'],
    defaultLabel: 'Coaching Institutes',
    icon: Building2,
    image: aboutEcosystemImg,
    imageAlt:
      'Coaching institute ecosystem coordinating batches, learners, and transparent fee cycles',
    imagePosition: 'object-center',
    accentBadge: 'bg-slate-900 text-white',
    stepCircle: 'bg-slate-900 text-white border-slate-900',
    ctaTo: '/tutor-process',
    ctaLabel: 'Explore Institute Flow',
  },
];

const FALLBACK_JOURNEYS = [
  {
    id: 'students-parents',
    tabLabel: 'Students & Parents',
    roleTag: 'For Learners & Families',
    summary:
      'Discover verified mentors and structured programs while keeping fee schedules, milestones, and payment clarity in one place.',
    steps: [
      {
        title: 'Compare Verified Options',
        description:
          'Review clear subject focus, teaching approach, and fee details before committing.',
      },
      {
        title: 'Follow Transparent Fee Cycles',
        description:
          'Track upcoming schedules, fee milestones, and records without guesswork.',
      },
      {
        title: 'Stay Aligned on Progress',
        description:
          'Keep steady momentum across study sessions while parents stay informed.',
      },
    ],
    ctaLabel: 'Find Verified Tutors',
    ctaTo: '/tutors',
  },
  {
    id: 'educators-tutors',
    tabLabel: 'Educators & Tutors',
    roleTag: 'For Independent Tutors & Mentors',
    summary:
      'Connect with motivated students and manage clear fee expectations so your focus stays on quality teaching.',
    steps: [
      {
        title: 'Build a Trusted Profile',
        description:
          'Present verified teaching credentials, subjects, and session structure clearly.',
      },
      {
        title: 'Set Clear Fee Terms',
        description:
          'Avoid informal follow-ups with structured fee cycles and transparent records.',
      },
      {
        title: 'Grow Long-Term Cohorts',
        description:
          'Retain students smoothly across terms with predictable academic continuity.',
      },
    ],
    ctaLabel: 'View Tutor Process',
    ctaTo: '/tutor-process',
  },
  {
    id: 'coaching-institutes',
    tabLabel: 'Coaching Institutes',
    roleTag: 'For Multi-Batch Academies',
    summary:
      'Streamline student-parent communication and fee visibility across batches with a unified, dependable workflow.',
    steps: [
      {
        title: 'Onboard Batches & Programs',
        description:
          'Organize courses, schedules, and fee structures cleanly for prospective families.',
      },
      {
        title: 'Maintain Fee Transparency',
        description:
          'Give parents clear visibility into fee schedules, dues, and payment status.',
      },
      {
        title: 'Scale With Trust',
        description:
          'Strengthen institutional credibility through consistent delivery and clarity.',
      },
    ],
    ctaLabel: 'See How It Works',
    ctaTo: '/tutor-process',
  },
];

function safeText(val, fallback = '') {
  return typeof val === 'string' && val.trim().length > 0 ? val : fallback;
}

function resolvePreset(item, index) {
  const safeItem = item && typeof item === 'object' ? item : {};
  const labelCandidate = String(
    safeItem.tabLabel ?? safeItem.label ?? safeItem.stakeholder ?? safeItem.title ?? ''
  ).toLowerCase();

  const matched = STAKEHOLDER_PRESETS.find((preset) =>
    preset.matchWords.some((word) => labelCandidate.includes(word))
  );

  return matched ?? STAKEHOLDER_PRESETS[index % STAKEHOLDER_PRESETS.length];
}

function normalizeSteps(rawSteps, fallbackSteps) {
  const source =
    Array.isArray(rawSteps) && rawSteps.length > 0 ? rawSteps : fallbackSteps;

  return source.slice(0, 3).map((step, idx) => {
    if (typeof step === 'string') {
      return {
        stepNumber: `0${idx + 1}`,
        title: step,
        description: '',
      };
    }
    const safeStep = step && typeof step === 'object' ? step : {};
    return {
      stepNumber: safeText(safeStep.stepNumber ?? safeStep.number, `0${idx + 1}`),
      title: safeText(
        safeStep.title ?? safeStep.heading ?? safeStep.label,
        `Step ${idx + 1}`
      ),
      description: safeText(
        safeStep.description ?? safeStep.detail ?? safeStep.summary,
        ''
      ),
    };
  });
}

export default function AboutEducationJourney({ journeys }) {
  const rawList =
    Array.isArray(journeys) && journeys.length > 0
      ? journeys
      : Array.isArray(STAKEHOLDER_JOURNEYS) && STAKEHOLDER_JOURNEYS.length > 0
        ? STAKEHOLDER_JOURNEYS
        : FALLBACK_JOURNEYS;

  const normalizedTabs = rawList
    .filter((item) => item && typeof item === 'object')
    .map((item, idx) => {
      const preset = resolvePreset(item, idx);
      const fallback = FALLBACK_JOURNEYS[idx % FALLBACK_JOURNEYS.length];

      const tabLabel = safeText(
        item.tabLabel ?? item.label ?? item.stakeholder ?? item.title,
        preset.defaultLabel
      );
      const roleTag = safeText(
        item.roleTag ?? item.eyebrow ?? item.subtitle,
        fallback.roleTag
      );
      const summary = safeText(
        item.summary ?? item.description ?? item.overview,
        fallback.summary
      );
      const steps = normalizeSteps(item.steps ?? item.journeySteps, fallback.steps);
      const ctaLabel = safeText(
        item.ctaLabel ?? item.ctaText,
        preset.ctaLabel
      );
      const ctaTo = safeText(
        item.ctaTo ?? item.to ?? item.href,
        preset.ctaTo
      );

      return {
        id: safeText(item.id, `${preset.key}-${idx}`),
        tabLabel,
        roleTag,
        summary,
        steps,
        ctaLabel,
        ctaTo,
        preset,
      };
    });

  const tabs =
    normalizedTabs.length > 0
      ? normalizedTabs
      : FALLBACK_JOURNEYS.map((item, idx) => ({
          ...item,
          preset: resolvePreset(item, idx),
        }));

  const [activeIndex, setActiveIndex] = useState(0);

  const safeActiveIndex =
    activeIndex >= 0 && activeIndex < tabs.length ? activeIndex : 0;
  const currentTab = tabs[safeActiveIndex] ?? tabs[0];
  const CurrentIcon = currentTab.preset.icon;

  return (
    <section
      aria-labelledby="about-journey-heading"
      className="bg-stone-50 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-800">
              Education Journey
            </p>
            <h2
              id="about-journey-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
            >
              How FeeFlex works across every role
            </h2>
          </div>

          {/* Interactive Stakeholder Tabs */}
          <div
            role="tablist"
            aria-label="Stakeholder perspectives"
            className="inline-flex flex-wrap gap-2 rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-2xs"
          >
            {tabs.map((tab, idx) => {
              const IconComp = tab.preset.icon;
              const isActive = idx === safeActiveIndex;

              return (
                <button
                  key={tab.id}
                  id={`journey-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`journey-panel-${tab.id}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all duration-200 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                    isActive
                      ? `${tab.preset.accentBadge} shadow-xs`
                      : 'text-slate-700 hover:bg-stone-100 hover:text-slate-950'
                  }`}
                >
                  <IconComp className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{tab.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stakeholder Panel */}
        <div
          key={currentTab.id}
          id={`journey-panel-${currentTab.id}`}
          role="tabpanel"
          aria-labelledby={`journey-tab-${currentTab.id}`}
          className="mt-10 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-8 lg:p-10 motion-safe:animate-[fadeIn_0.25s_ease-out]"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Stakeholder Visual */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={currentTab.preset.image}
                    alt={currentTab.preset.imageAlt}
                    className={`h-full w-full scale-[1.07] origin-top-left object-cover ${currentTab.preset.imagePosition} transition-transform duration-700 hover:scale-[1.1]`}
                  />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-700">
                <CurrentIcon className="h-4 w-4 text-teal-800" aria-hidden="true" />
                <span>{currentTab.roleTag}</span>
              </div>
            </div>

            {/* Right: Summary + Connected 3-Step Progression + CTA */}
            <div className="lg:col-span-7">
              <h3 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                {currentTab.tabLabel}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {currentTab.summary}
              </p>

              {/* Connected Journey Steps */}
              <ol
                aria-label={`${currentTab.tabLabel} journey steps`}
                className="relative mt-7 space-y-5"
              >
                {currentTab.steps.map((step, stepIdx) => {
                  const isLast = stepIdx === currentTab.steps.length - 1;

                  return (
                    <li
                      key={`${currentTab.id}-step-${stepIdx}`}
                      className="relative flex items-start gap-4"
                    >
                      {!isLast ? (
                        <span
                          aria-hidden="true"
                          className="absolute left-4 top-9 -bottom-4 w-px bg-slate-200"
                        />
                      ) : null}

                      <span
                        className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-display text-xs font-bold ${currentTab.preset.stepCircle}`}
                      >
                        {step.stepNumber}
                      </span>

                      <div className="pt-0.5">
                        <div className="flex items-center gap-1.5">
                          <h4 className="font-display text-base font-bold text-slate-900">
                            {step.title}
                          </h4>
                          <CheckCircle2
                            className="h-4 w-4 text-teal-700 shrink-0"
                            aria-hidden="true"
                          />
                        </div>
                        {step.description ? (
                          <p className="mt-1 text-sm leading-relaxed text-slate-600">
                            {step.description}
                          </p>
                        ) : null}
                      </div>
                    </li>
                  );
                })}
              </ol>

              {/* Stakeholder CTA */}
              <div className="mt-8 pt-2">
                <Link
                  to={currentTab.ctaTo}
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                >
                  <span>{currentTab.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}