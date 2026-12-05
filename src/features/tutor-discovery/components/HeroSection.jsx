import { useEffect, useState } from 'react';
import { HERO_SLIDES } from '@/data/landingData.js';

const SLIDE_INTERVAL_MS = 2000;

/**
 * Clean 5-image animated hero slideshow with simple centered typography and marquee ticker.
 */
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
    setCurrentHeroIndex((prev) => (prev + delta + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  return (
    <section id="home" className="pt-3 pb-6 px-3 sm:px-5 max-w-[1440px] mx-auto">
      <div
        className="relative rounded-2xl overflow-hidden glass-card-elevated p-1.5 sm:p-2"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="relative rounded-xl overflow-hidden min-h-[380px] sm:min-h-[440px] flex items-center justify-center">
          {/* 5 Crossfading & Gently Zooming Background Images */}
          {HERO_SLIDES.map((item, idx) => {
            const isActive = idx === currentHeroIndex;
            return (
              <img
                key={item.title}
                src={item.img}
                onError={(e) => {
                  e.currentTarget.src = item.fallbackImg;
                }}
                alt={item.title}
                aria-hidden={!isActive}
                className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-[1200ms] ease-out ${
                  isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                }`}
              />
            );
          })}

          {/* Subtle Dark Atmospheric Gradient for Text Legibility */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/55 via-slate-900/45 to-slate-900/65" />

          {/* Previous / Next Slider Controls */}
          <button
            type="button"
            onClick={() => changeHeroSlide(-1)}
            aria-label="Previous Slide"
            className="hidden sm:flex absolute left-4 z-20 w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 backdrop-blur-md border border-white/30 text-white items-center justify-center transition-all cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => changeHeroSlide(1)}
            aria-label="Next Slide"
            className="hidden sm:flex absolute right-4 z-20 w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 backdrop-blur-md border border-white/30 text-white items-center justify-center transition-all cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Simple Animated Centered Texts */}
          <div
            key={currentHeroIndex}
            className="relative z-10 max-w-4xl mx-auto px-6 sm:px-14 py-10 text-center"
          >
            <p className="animate-hero-badge font-display text-sm sm:text-base font-bold italic tracking-wide text-sky-200 drop-shadow-sm mb-3">
              {slide.badge}
            </p>

            <h1 className="animate-hero-title font-display text-2xl sm:text-4xl lg:text-[2.85rem] font-extrabold text-white leading-[1.18] tracking-tight mb-3 drop-shadow-md">
              {slide.title}
            </h1>

            <div
              aria-hidden="true"
              className="animate-line-expand mx-auto mb-3 h-[2px] w-20 rounded-full bg-gradient-to-r from-transparent via-white/80 to-transparent"
            />

            <p className="animate-hero-sub text-white/90 text-sm sm:text-base font-semibold max-w-2xl mx-auto leading-relaxed drop-shadow-sm">
              {slide.subtitle}
            </p>
          </div>

          {/* 5 Slide Dots */}
          <div className="absolute bottom-5 inset-x-0 z-20 flex items-center justify-center gap-2.5">
            {HERO_SLIDES.map((item, idx) => {
              const isActive = idx === currentHeroIndex;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setCurrentHeroIndex(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={
                    isActive
                      ? 'w-3.5 h-3.5 rounded-full bg-white shadow-sm transition-all cursor-pointer'
                      : 'w-2.5 h-2.5 rounded-full border border-white/85 bg-transparent hover:bg-white/40 transition-all cursor-pointer'
                  }
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Frosted Glass Animated Ticker Banner */}
      <div className="mt-3 relative overflow-hidden glass-card rounded-2xl px-4 py-3">
        {/* Subtle Glass Sheen Sweep */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/55 to-transparent animate-glass-sheen"
        />

        {/* Continuous Marquee with Edge Fade Mask (Pauses on Hover) */}
        <div className="ticker-wrapper relative z-10 w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
          <div className="animate-ticker items-center gap-10 text-sm whitespace-nowrap">
            {[0, 1].map((dupIndex) => (
              <div key={dupIndex} className="flex items-center gap-10 pr-10" aria-hidden={dupIndex === 1}>
                <span className="font-semibold text-emerald-800">
                  Book Free Demo Class:{' '}
                  <span className="font-medium text-slate-700">
                    Better marks is our Responsibility.
                  </span>
                </span>
                <span className="text-indigo-300">✦</span>
                <span className="font-semibold text-indigo-800">
                  Verified Educators:{' '}
                  <span className="font-medium text-slate-700">
                    1-on-1 Home &amp; Online Tuition across 10 Cities
                  </span>
                </span>
                <span className="text-indigo-300">✦</span>
                <span className="font-semibold text-sky-800">
                  Zero Commitment:{' '}
                  <span className="font-medium text-slate-700">
                    Get matched with a tutor within 2 hours
                  </span>
                </span>
                <span className="text-indigo-300">✦</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
