
import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { HERO_SLIDES } from '@/data/landingData.js';

const SLIDE_INTERVAL_MS = 2000;

export default function HeroSection() {
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slide = HERO_SLIDES[currentHeroIndex];

  useEffect(() => {
    if (isPaused) return undefined;

    const timer = window.setInterval(() => {
      setCurrentHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const changeHeroSlide = (delta) => {
    setCurrentHeroIndex(
      (prev) => (prev + delta + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  return (
    <section
      id="home"
      className="mx-auto max-w-[1600px] px-3 pt-4 pb-8 sm:px-5 lg:px-8"
    >
      {/* Main Hero */}
      <div
        className="group relative isolate overflow-hidden rounded-[24px] bg-slate-950 shadow-[0_20px_60px_rgba(15,23,42,0.14)] sm:rounded-[32px]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Background Images */}
        <div className="absolute inset-0">
          {HERO_SLIDES.map((item, idx) => {
            const isActive = idx === currentHeroIndex;

            return (
              <img
                key={item.title}
                src={item.img}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = item.fallbackImg;
                }}
                alt={item.title}
                aria-hidden={!isActive}
                className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-[1400ms] ease-in-out ${
                  isActive
                    ? 'scale-100 opacity-100'
                    : 'scale-110 opacity-0'
                }`}
              />
            );
          })}
        </div>

        {/* Cinematic Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-slate-950/15" />

        {/* Subtle Decorative Glow */}
        <div className="pointer-events-none absolute -top-32 left-1/3 h-72 w-72 rounded-full bg-blue-500/15 blur-[100px]" />

        {/* Hero Content */}
        <div
          key={currentHeroIndex}
          className="relative z-10 flex min-h-[420px] items-center px-6 py-20 sm:min-h-[480px] sm:px-14 lg:min-h-[550px] lg:px-24"
        >
          <div className="w-full max-w-3xl text-center sm:text-left">

            {/* Badge */}
            <div className="animate-hero-badge mb-6 inline-flex items-center gap-2 rounded border border-white/5 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-sky-100 shadow-lg backdrop-blur-xl sm:text-sm">
              {/* <Sparkles className="h-4 w-4 text-sky-300" /> */}
              <span>{slide.badge}</span>
            </div>

            {/* Heading */}
            <h1 className="animate-hero-title max-w-3xl font-display text-[2rem] font-extrabold leading-[1.15] tracking-tight text-white drop-shadow-lg sm:text-5xl lg:text-[3.7rem]">
              {slide.title}
            </h1>

            {/* Accent */}
            <div className="animate-line-expand my-6 h-1 w-20 rounded-full bg-gradient-to-r from-sky-300 to-blue-500" />

            {/* Description */}
            <p className="animate-hero-sub mx-auto max-w-xl text-sm font-medium leading-7 text-white/85 drop-shadow-sm sm:mx-0 sm:text-base lg:text-lg lg:leading-8">
              {slide.subtitle}
            </p>

            {/* Slide Counter */}
            <div className="mt-9 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white/90 backdrop-blur-xl">
              <span className="text-sky-300 tabular-nums">
                {String(currentHeroIndex + 1).padStart(2, '0')}
              </span>
              <span className="h-px w-7 bg-white/40" />
              <span className="text-white/60 tabular-nums">
                {String(HERO_SLIDES.length).padStart(2, '0')}
              </span>
              <span className="ml-1 text-white/70">Explore FeeFlex</span>
            </div>
          </div>
        </div>

        {/* Previous / Next Controls */}
        <div className="absolute right-5 bottom-20 z-20 hidden items-center gap-2 sm:flex lg:right-8 lg:bottom-24">
          <button
            type="button"
            onClick={() => changeHeroSlide(-1)}
            aria-label="Previous slide"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white shadow-lg backdrop-blur-xl transition-all duration-300 hover:border-white/50 hover:bg-white/25"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => changeHeroSlide(1)}
            aria-label="Next slide"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white shadow-lg backdrop-blur-xl transition-all duration-300 hover:border-white/50 hover:bg-white/25"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>

        {/* Modern Slide Indicators */}
        <div className="absolute right-0 bottom-7 left-0 z-20 flex items-center justify-center gap-2 sm:bottom-8 sm:justify-start sm:px-14 lg:px-24">
          {HERO_SLIDES.map((item, idx) => {
            const isActive = idx === currentHeroIndex;

            return (
              <button
                key={item.title}
                type="button"
                onClick={() => setCurrentHeroIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                aria-current={isActive ? 'true' : undefined}
                className={`h-1.5 overflow-hidden rounded-full transition-all duration-500 ${
                  isActive
                    ? 'w-10 bg-white shadow-[0_0_12px_rgba(255,255,255,0.5)]'
                    : 'w-2.5 bg-white/40 hover:bg-white/75'
                }`}
              />
            );
          })}
        </div>

        {/* Bottom Glass Detail */}
        <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
      </div>

      {/* Modern Glass Ticker */}
      <div className="relative mt-4 overflow-hidden rounded-2xl border border-white/80 bg-white/65 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur-2xl">
        {/* Sheen */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent animate-glass-sheen"
        />

        <div className="ticker-wrapper relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
          <div className="animate-ticker flex w-max items-center gap-8 py-4 text-[13px] sm:gap-12 sm:text-sm">
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12"
                aria-hidden={dupIndex === 1}
              >
                <div className="flex items-center gap-2.5 whitespace-nowrap">
                  {/* <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]" /> */}
                  <span className="font-bold text-slate-800">
                    Book Free Demo Class
                  </span>
                  <span className="text-slate-500">
                    Better marks is our Responsibility.
                  </span>
                </div>

                {/* <span className="text-blue-400">*</span> */}

                <div className="flex items-center gap-2.5 whitespace-nowrap">
                  {/* <span className="h-2 w-2 rounded-full bg-indigo-500" /> */}
                  <span className="font-bold text-slate-800">
                    Verified Educators
                  </span>
                  <span className="text-slate-500">
                    1-on-1 Home & Online Tuition across 10 Cities
                  </span>
                </div>

                {/* <span className="text-blue-400">✦</span> */}

                <div className="flex items-center gap-2.5 whitespace-nowrap">
                  {/* <span className="h-2 w-2 rounded-full bg-sky-500" /> */}
                  <span className="font-bold text-slate-800">
                    Zero Commitment
                  </span>
                  <span className="text-slate-500">
                    Get matched with a tutor within 2 hours
                  </span>
                </div>

                {/* <span className="text-blue-400">✦</span> */}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
