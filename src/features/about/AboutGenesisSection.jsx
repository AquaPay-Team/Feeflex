import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Receipt,
  CalendarRange,
  ChevronDown,
  ArrowRight,
  Compass,
} from 'lucide-react';

import aboutEcosystemImg from '@/assets/images/about-ecosystem.jpg';
import { GENESIS_STRATEGY, FEEFLEX_PILLARS } from '@/data/aboutData';

const PILLAR_CONFIG = [
  {
    id: 'absolute-verification',
    badge: 'Verification & Trust',
    icon: ShieldCheck,
    surface:
      'border-blue-200/90 bg-gradient-to-r from-blue-50/70 via-white to-white',
    hoverBorder: 'hover:border-blue-500/60',
    iconBox: 'bg-blue-600 text-white',
    badgeStyle: 'bg-blue-100/80 text-blue-800',
    ctaTo: '/tutors',
    ctaLabel: 'Explore Verified Tutors',
  },
  {
    id: 'financial-clarity',
    badge: 'Transparent Ledgers',
    icon: Receipt,
    surface:
      'border-violet-200/90 bg-gradient-to-r from-violet-50/70 via-white to-white',
    hoverBorder: 'hover:border-violet-500/60',
    iconBox: 'bg-violet-600 text-white',
    badgeStyle: 'bg-violet-100/80 text-violet-800',
    ctaTo: '/tutor-process',
    ctaLabel: 'See Fee & Process Flow',
  },
  {
    id: 'structured-continuity',
    badge: 'Academic Continuity',
    icon: CalendarRange,
    surface:
      'border-slate-200/90 bg-gradient-to-r from-slate-100/75 via-white to-white',
    hoverBorder: 'hover:border-slate-500/60',
    iconBox: 'bg-slate-900 text-white',
    badgeStyle: 'bg-slate-200/80 text-slate-800',
    ctaTo: '/tutor-process',
    ctaLabel: 'View Institute & Tutor Flow',
  },
];

export default function AboutGenesisSection() {
  const genesis = GENESIS_STRATEGY ?? {};
  const pillarsConfig = FEEFLEX_PILLARS ?? {};

  const sectionHeading = genesis.heading ?? 'Our Genesis Strategy';
  const paragraphs = Array.isArray(genesis.paragraphs)
    ? genesis.paragraphs.filter((p) => typeof p === 'string' && p.trim().length > 0)
    : [];
  const pillarsHeading = pillarsConfig.heading ?? 'The FeeFlex Pillars';
  const rawItems = Array.isArray(pillarsConfig.items)
    ? pillarsConfig.items
    : Array.isArray(FEEFLEX_PILLARS)
      ? FEEFLEX_PILLARS
      : [];

  const pillars = rawItems
    .filter((item) => item && typeof item === 'object')
    .map((item, idx) => {
      const preset = PILLAR_CONFIG[idx % PILLAR_CONFIG.length];
      return {
        id: item.id ?? preset.id,
        title: item.title ?? item.heading ?? `Pillar ${idx + 1}`,
        description: item.description ?? item.summary ?? '',
        preset,
      };
    });

  const [openIndex, setOpenIndex] = useState(0);
  const [sectionVisible, setSectionVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setSectionVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSectionVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="genesis-story"
      aria-labelledby="about-genesis-heading"
      className="scroll-mt-20 border-b border-slate-200/80 bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-700">
              <Compass className="h-4 w-4 text-violet-600" aria-hidden="true" />
              <span>Why FeeFlex Exists</span>
            </div>

            <h2
              id="about-genesis-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
            >
              {sectionHeading}
            </h2>

            <div className="mt-6 space-y-5 border-l-2 border-violet-500/40 pl-5">
              {paragraphs.map((text, idx) => (
                <p
                  key={`genesis-p-${idx}`}
                  className="text-sm leading-relaxed text-slate-600 sm:text-base"
                >
                  {text}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-100 shadow-md">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={aboutEcosystemImg}
                  alt="Students and mentors collaborating in a modern coaching institute space"
                  className="h-full w-full scale-[1.07] origin-top-left object-cover object-center transition-transform duration-700 hover:scale-[1.1]"
                />
              </div>
              <figcaption className="border-t border-slate-200/80 bg-slate-50 px-4 py-3 text-xs text-slate-600">
                Connecting students, parents, verified tutors, and coaching institutes with transparent fee workflows.
              </figcaption>
            </figure>
          </div>
        </div>

        {pillars.length > 0 ? (
          <div
            className={`mt-14 border-t border-slate-200/80 pt-10 transition-all duration-700 motion-reduce:transition-none ${
              sectionVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-6 opacity-0'
            }`}
          >
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-violet-700">
                  Core Foundations
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                  {pillarsHeading}
                </h3>
              </div>
              <p className="text-xs text-slate-500 sm:text-sm">
                Hover over a pillar to expand
              </p>
            </div>

            <div className="mt-6 space-y-3.5">
              {pillars.map((pillar, idx) => {
                const isOpen = openIndex === idx;
                const IconComp = pillar.preset.icon;
                const panelId = `genesis-pillar-panel-${pillar.id}`;

                return (
                  <div
                    key={pillar.id}
                    id={pillar.id}
                    onMouseEnter={() => setOpenIndex(idx)}
                    onFocus={() => setOpenIndex(idx)}
                    className={`group scroll-mt-24 rounded-2xl border transition-all duration-300 ${pillar.preset.surface} ${pillar.preset.hoverBorder} ${
                      isOpen ? 'shadow-md' : 'shadow-2xs'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() =>
                        setOpenIndex((prev) => (prev === idx ? -1 : idx))
                      }
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
                    >
                      <div className="flex items-center gap-3.5 sm:gap-4">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 motion-safe:group-hover:scale-105 ${pillar.preset.iconBox}`}
                        >
                          <IconComp className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <span
                            className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${pillar.preset.badgeStyle}`}
                          >
                            {pillar.preset.badge}
                          </span>
                          <h4 className="mt-1 font-display text-lg font-bold text-slate-950 sm:text-xl">
                            {pillar.title}
                          </h4>
                        </div>
                      </div>

                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-violet-700' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      id={panelId}
                      className={`grid transition-all duration-300 ease-out motion-reduce:transition-none ${
                        isOpen
                          ? 'grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="border-t border-slate-200/70 px-5 pb-5 pt-3.5 sm:px-6 sm:pl-[4.75rem]">
                          <p className="max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-base">
                            {pillar.description}
                          </p>
                          <div className="mt-4">
                            <Link
                              to={pillar.preset.ctaTo}
                              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 transition hover:text-violet-700"
                            >
                              <span>{pillar.preset.ctaLabel}</span>
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}