import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  ReceiptText,
  GraduationCap,
} from 'lucide-react';

import groupStudyImg from '@/assets/images/group-study.png';
import feePaymentImg from '@/assets/images/Education-fee-payment-mobile.png';
import studentTeacherImg from '@/assets/images/student-with-teacher.png';

import { ABOUT_HERO } from '@/data/aboutData';
import AboutMetricsGrid from '@/features/about/AboutMetricsGrid';
import AboutGenesisSection from '@/features/about/AboutGenesisSection';
import AboutEducationJourney from '@/features/about/AboutEducationJourney';

/**
 * Glassmorphic FeeFlex About Company page preserving exact Genesis Strategy,
 * Metrics, and Pillars copy alongside light animations and an interactive education journey.
 */
export default function AboutPage() {
  return (
    <main className="animate-page-enter relative min-h-screen overflow-x-clip bg-[#F1F5F9] pb-16">
      {/* Subtle ambient washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-indigo-200/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-56 -left-24 h-96 w-96 rounded-full bg-violet-200/25 blur-3xl"
      />

export default function AboutPage() {
  const heroData = ABOUT_HERO ?? {};

  const eyebrow = heroData.eyebrow ?? 'About FeeFlex Company';
  const headline =
    heroData.title ??
    heroData.headline ??
    'The Driving Force Behind FeeFlex';
  const subtitle =
    heroData.subtitle ??
    'Reimagining how modern student segments discover verified educational profiles and navigate academic tuition payment tracking seamlessly.';

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 font-sans overflow-x-clip">
      {/* SECTION 1: HERO */}
      <section
        aria-labelledby="about-hero-heading"
        className="relative isolate border-b border-slate-200/80 bg-gradient-to-br from-blue-50/80 via-slate-50 to-violet-50/75 py-12 sm:py-16 lg:py-20"
      >
        {/* Subtle Ambient Accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[-5rem] h-80 w-80 rounded-full bg-violet-400/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 left-[-4rem] h-72 w-72 rounded-full bg-blue-400/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
            {/* Left: Copy, CTAs & Trust Indicators */}
            <div className="lg:col-span-5 motion-safe:transition-all motion-safe:duration-500">
              {/* Clean Editorial Eyebrow (No Rounded Pill) */}
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-0.5 w-7 rounded-full bg-gradient-to-r from-blue-600 to-violet-600"
                />
                <span className="text-xs font-bold uppercase tracking-widest text-blue-700">
                  {eyebrow}
                </span>
              </div>

              <h1
                id="about-hero-heading"
                className="mt-3.5 font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.15rem] lg:leading-[1.08]"
              >
                {headline}
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {subtitle}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to="/tutors"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:from-blue-700 hover:to-violet-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600"
                >
                  <span>Explore Verified Tutors</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href="#genesis-story"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-violet-400 hover:bg-violet-50/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-700"
                >
                  <span>Our Genesis Story</span>
                </a>

                <Link
                  to="/tutor-process"
                  className="inline-flex items-center gap-1.5 px-2.5 py-2.5 text-sm font-semibold text-blue-700 underline-offset-4 transition hover:text-violet-700 hover:underline"
                >
                  <span>How Verification Works</span>
                </Link>
              </div>

              <ul
                aria-label="Core platform principles"
                className="mt-8 grid grid-cols-1 gap-3 border-t border-slate-200/90 pt-5 sm:grid-cols-3"
              >
                {TRUST_PILLARS.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="flex items-start gap-2.5 text-xs font-medium leading-snug text-slate-700 sm:text-[13px]"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600/12 to-violet-600/15 text-violet-700">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{label}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Expanded Visual Weight Layered Photography & Clarity Card */}
            <div className="relative lg:col-span-7">
              <div
                aria-hidden="true"
                className="absolute -inset-x-2 -inset-y-2 rounded-3xl bg-gradient-to-tr from-blue-600/10 via-violet-500/10 to-transparent sm:-inset-3"
              />

              <div className="relative grid grid-cols-12 items-end gap-4">
                <div className="relative col-span-8 overflow-hidden rounded-2xl border border-white bg-slate-200 shadow-lg">
                  <div className="aspect-[4/4.6] w-full overflow-hidden">
                    <img
                      src={groupStudyImg}
                      alt="Parents and children managing transparent online tuition fee payments together on FeeFlex"
                      className="h-full w-full scale-[1.07] origin-top-left object-cover object-center transition-transform duration-700 hover:scale-[1.1]"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/65 to-transparent" />
                  <div className="absolute bottom-3 left-3.5 right-3.5">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                      Family-First Fee Transparency
                    </span>
                  </div>
                </div>

                <div className="col-span-4 flex flex-col gap-3.5">
                  <div className="rounded-2xl border border-violet-200/80 bg-white p-3.5 shadow-md sm:p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-violet-700">
                      Fee Clarity
                    </p>
                    <p className="mt-1 font-display text-sm font-bold leading-snug text-slate-950 sm:text-base">
                      Clear ledgers &amp; zero hidden surprises
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Every cycle, milestone, and payment record stays visible.
                    </p>
                  </div>

                  <div className="relative overflow-hidden rounded-2xl border border-white bg-slate-200 shadow-md">
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <img
                        src={feePaymentImg}
                        alt="Parent and student verifying digital tuition receipt on mobile"
                        className="h-full w-full scale-[1.07] origin-top-left object-cover object-top transition-transform duration-700 hover:scale-[1.1]"
                      />
                    </div>
                  </div>

                  <div className="relative hidden overflow-hidden rounded-2xl border border-white bg-slate-200 shadow-md sm:block">
                    <div className="aspect-[16/9] w-full overflow-hidden">
                      <img
                        src={studentTeacherImg}
                        alt="Dedicated 1-on-1 educator mentorship session"
                        className="h-full w-full scale-[1.07] origin-top-left object-cover object-top transition-transform duration-700 hover:scale-[1.1]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AboutMetricsGrid />
      <AboutGenesisSection />
      <AboutEducationJourney />
    </main>
  );
}