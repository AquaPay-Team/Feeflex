import {
  MessageSquareQuote,
  Quote,
  ShieldCheck,
  Star,
} from 'lucide-react';
import Reveal from '@/components/common/Reveal.jsx';
import { REVIEWS } from '@/data/landingData.js';

/**
 * Renders full stars and an optional half star using crisp Lucide icons.
 */
function StarRating({ fullStars = 5, halfStar = false }) {
  const safeFull = Math.max(0, Math.min(5, Number(fullStars) || 0));

  return (
    <div
      className="mt-4 mb-3.5 flex items-center gap-1"
      aria-label={`${safeFull + (halfStar ? 0.5 : 0)} out of 5 stars`}
    >
      {Array.from({ length: safeFull }).map((_, idx) => (
        <Star
          key={`full-${idx}`}
          size={14}
          strokeWidth={2}
          aria-hidden="true"
          className="fill-amber-400 text-amber-400"
        />
      ))}

      {halfStar && safeFull < 5 && (
        <span className="relative inline-flex h-[14px] w-[14px]" aria-hidden="true">
          <Star size={14} strokeWidth={2} className="text-slate-200" />
          <span className="absolute inset-y-0 left-0 w-1/2 overflow-hidden">
            <Star size={14} strokeWidth={2} className="fill-amber-400 text-amber-400" />
          </span>
        </span>
      )}

      {Array.from({
        length: Math.max(0, 5 - safeFull - (halfStar ? 1 : 0)),
      }).map((_, idx) => (
        <Star
          key={`empty-${idx}`}
          size={14}
          strokeWidth={2}
          aria-hidden="true"
          className="text-slate-200"
        />
      ))}
    </div>
  );
}

/**
 * Modern community reviews marquee featuring 1px hairline white cards,
 * squircle avatars, and logo-matched gradient accents.
 */
export default function ReviewsSection() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="mx-auto max-w-[1440px] px-3 py-12 sm:px-5 lg:px-8"
    >
      {/* Section Heading */}
      <Reveal variant="blur-in">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-600 shadow-2xs">
            <MessageSquareQuote
              size={13}
              strokeWidth={2}
              className="text-sky-600"
              aria-hidden="true"
            />
            <span>Community Voices</span>
          </div>

          <h2
            id="reviews-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Reviews from Parents, Students &amp;{' '}
            <span className="bg-gradient-to-r from-[#0284C7] via-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">
              Tutors
            </span>
          </h2>

          <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-slate-500">
            Real feedback from families, learners, and verified educators across FeeFlex.
          </p>
        </div>
      </Reveal>

      {/* Reviews Marquee */}
      <div className="reviews-marquee-wrapper relative overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)]">
        <div className="animate-reviews-marquee items-stretch">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              className="flex items-stretch gap-6 pr-6"
              aria-hidden={dupIndex === 1}
            >
              {REVIEWS.map((rev) => (
                <article
                  key={`${dupIndex}-${rev.name}`}
                  className="group relative flex w-[290px] shrink-0 flex-col justify-between overflow-hidden rounded-[24px] border border-slate-200/90 bg-white p-5 shadow-[0_10px_30px_-14px_rgba(15,23,42,0.08)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_18px_38px_-14px_rgba(15,23,42,0.12)] sm:w-[340px] lg:w-[380px]"
                >
                  {/* Subtle Top Gradient Accent on Hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] w-0 bg-gradient-to-r from-[#0284C7] via-[#2563EB] to-[#7C3AED] transition-all duration-500 group-hover:w-full"
                  />

                  <div>
                    {/* Profile Header */}
                    <div className="flex items-center gap-3">
                      <div className="h-13 w-13 shrink-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 transition-transform duration-300 group-hover:scale-105">
                        <img
                          src={rev.avatar}
                          onError={(e) => {
                            if (
                              rev.fallbackAvatar &&
                              e.currentTarget.src !== rev.fallbackAvatar
                            ) {
                              e.currentTarget.src = rev.fallbackAvatar;
                            }
                          }}
                          alt={rev.name}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="truncate font-display text-base font-bold tracking-tight text-slate-900 transition-colors duration-200 group-hover:text-[#2563EB]">
                          {rev.name}
                        </h3>

                        <p className="mt-0.5 truncate text-xs font-medium text-slate-500">
                          {rev.org}
                        </p>
                      </div>

                      {/* Role Badge */}
                      <span className="shrink-0 rounded-full border border-sky-200/70 bg-sky-50/80 px-3 py-1 text-[10px] font-semibold text-sky-700">
                        {rev.role}
                      </span>
                    </div>

                    {/* Rating */}
                    <StarRating
                      fullStars={rev.fullStars}
                      halfStar={rev.halfStar}
                    />

                    {/* Review Quote */}
                    <p className="relative z-10 text-sm leading-7 text-slate-600">
                      {rev.text}
                    </p>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                    <div className="flex items-center gap-1.5">
                      <ShieldCheck
                        size={15}
                        strokeWidth={2}
                        className="text-indigo-600"
                        aria-hidden="true"
                      />
                      <span className="text-[11px] font-semibold text-slate-500">
                        Verified FeeFlex Review
                      </span>
                    </div>

                    <Quote
                      size={18}
                      strokeWidth={1.8}
                      className="text-slate-300 transition-colors duration-200 group-hover:text-sky-500/50"
                      aria-hidden="true"
                    />
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
