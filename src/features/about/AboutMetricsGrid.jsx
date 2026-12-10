import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Clock,
  BadgeIndianRupee,
  Landmark,
  ArrowUpRight,
} from 'lucide-react';

const BENCHMARK_ITEMS = [
  {
    id: 'verified-tutors',
    indexLabel: '01',
    stat: '100%',
    numericTarget: 100,
    suffix: '%',
    label: 'Verified Tutors',
    description:
      'Every educator and institute completes credential, identity, and subject-expertise screening before listing.',
    icon: ShieldCheck,
    topBar: 'from-blue-600 to-indigo-600',
    iconIdle: 'bg-blue-50 text-blue-700 border-blue-200/80',
    iconHover: 'group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600',
    statHover: 'group-hover:text-blue-700',
    linkLabel: 'Browse Tutors',
    linkTo: '/tutors',
  },
  {
    id: 'ledger-tracking',
    indexLabel: '02',
    stat: '24/7',
    numericTarget: null,
    label: 'Ledger Tracking',
    description:
      'Paid installments, upcoming due dates, and downloadable digital receipts stay synced for families and tutors.',
    icon: Clock,
    topBar: 'from-violet-600 to-purple-600',
    iconIdle: 'bg-violet-50 text-violet-700 border-violet-200/80',
    iconHover: 'group-hover:bg-violet-600 group-hover:text-white group-hover:border-violet-600',
    statHover: 'group-hover:text-violet-700',
    linkLabel: 'See Process',
    linkTo: '/tutor-process',
  },
  {
    id: 'zero-hidden',
    indexLabel: '03',
    stat: '₹0',
    numericTarget: 0,
    prefix: '₹',
    label: 'Hidden Charges',
    description:
      'Upfront fee breakdowns with zero undisclosed processing markups or surprise convenience add-ons.',
    icon: BadgeIndianRupee,
    topBar: 'from-blue-600 to-violet-600',
    iconIdle: 'bg-slate-100 text-slate-800 border-slate-200/90',
    iconHover: 'group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900',
    statHover: 'group-hover:text-indigo-700',
    linkLabel: 'Fee Clarity',
    linkTo: '/tutor-process',
  },
  {
    id: 'direct-settlement',
    indexLabel: '04',
    stat: 'Direct',
    numericTarget: null,
    label: 'Fee Settlement',
    description:
      'Seamless digital fee payments via UPI, cards, and net banking with instant ledger confirmation.',
    icon: Landmark,
    topBar: 'from-indigo-600 to-blue-600',
    iconIdle: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
    iconHover: 'group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600',
    statHover: 'group-hover:text-indigo-700',
    linkLabel: 'Institute Flow',
    linkTo: '/tutor-process',
  },
];

function AnimatedNumber({ item, isVisible }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible || item.numericTarget === null || item.numericTarget === 0) {
      return;
    }

    let current = 0;
    const end = item.numericTarget;
    const stepTime = 18;
    const increment = Math.max(1, Math.ceil(end / (850 / stepTime)));

    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isVisible, item.numericTarget]);

  if (item.numericTarget === null || item.numericTarget === 0) {
    return <span>{item.stat}</span>;
  }

  return (
    <span>
      {item.prefix ?? ''}
      {isVisible ? count : 0}
      {item.suffix ?? ''}
    </span>
  );
}

export default function AboutMetricsGrid() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="platform-benchmarks-heading"
      className="border-b border-slate-200/80 bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Clean Editorial Section Header (Matches Rest of Page) */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-8 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-0.5 w-7 rounded-full bg-gradient-to-r from-blue-600 to-violet-600"
              />
              <span className="text-xs font-bold uppercase tracking-widest text-blue-700">
                Platform Benchmarks
              </span>
            </div>
            <h2
              id="platform-benchmarks-heading"
              className="mt-2.5 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
            >
              Built around trust &amp; fee clarity
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            Four core standards designed to keep tutor discovery, fee schedules, and academic continuity predictable.
          </p>
        </div>

        {/* 4-Column Architectural Cards with Smooth Staggered Entrance & Hover Motion */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BENCHMARK_ITEMS.map((item, idx) => {
            const IconComp = item.icon;

            return (
              <article
                key={item.id}
                style={{ transitionDelay: `${idx * 90}ms` }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50/50 p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-violet-300/90 hover:bg-white hover:shadow-[0_18px_38px_-14px_rgba(79,70,229,0.16)] ${
                  isVisible
                    ? 'translate-y-0 opacity-100'
                    : 'translate-y-6 opacity-0'
                }`}
              >
                {/* Animated Top Gradient Accent Line on Hover */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r ${item.topBar} transition-transform duration-500 ease-out group-hover:scale-x-100`}
                />

                <div>
                  {/* Top Row: Icon + Subtle Index */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-300 group-hover:scale-105 group-hover:-rotate-3 ${item.iconIdle} ${item.iconHover}`}
                    >
                      <IconComp className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <span className="font-mono text-xs font-semibold text-slate-400 transition-colors duration-300 group-hover:text-violet-600">
                      {item.indexLabel}
                    </span>
                  </div>

                  {/* Animated Big Stat */}
                  <div
                    className={`mt-7 font-display text-4xl font-extrabold tracking-tight text-slate-950 transition-colors duration-300 sm:text-[2.6rem] ${item.statHover}`}
                  >
                    <AnimatedNumber item={item} isVisible={isVisible} />
                  </div>

                  <h3 className="mt-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                    {item.label}
                  </h3>

                  <p className="mt-3.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Interactive Link Reveal on Hover */}
                <div className="mt-6 border-t border-slate-200/70 pt-3.5">
                  <Link
                    to={item.linkTo}
                    className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 transition-colors duration-300 group-hover:text-blue-700"
                  >
                    <span>{item.linkLabel}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}