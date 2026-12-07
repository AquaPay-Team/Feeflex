import { ArrowUpRight, MapPin, Star, UserCheck } from 'lucide-react';
import Reveal from '@/components/common/Reveal.jsx';
import { RECENT_TUTORS } from '@/data/landingData.js';

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

/**
 * Static 6-column vertical grid of recently joined educators with 1px hairline
 * cards, squircle avatars, and logo-matched gradient accents.
 *
 * @param {object} props
 * @param {(subjectLabel: string) => void} props.onOpenEnquiryModal
 */
export default function RecentTutorsSection({ onOpenEnquiryModal }) {
  const openEnquiry = (tutor) => {
    onOpenEnquiryModal(
      `${tutor.modalSubject} (${tutor.name} - ${tutor.city})`
    );
  };

  return (
    <section
      id="recent-tutors"
      aria-labelledby="recent-tutors-heading"
      className="relative mx-auto max-w-[1440px] px-3 py-12 sm:px-5 lg:px-8"
    >
      {/* Section Header */}
      <Reveal variant="blur-in">
        <div className="mx-auto mb-11 max-w-xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-600 shadow-2xs">
            <UserCheck
              size={13}
              strokeWidth={2}
              className="text-sky-600"
              aria-hidden="true"
            />
            <span>Verified Educators</span>
          </div>

          <h2
            id="recent-tutors-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Recently Joined{' '}
            <span className="bg-gradient-to-r from-[#0284C7] via-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">
              Tutors
            </span>
          </h2>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-500 sm:text-base">
            Meet our new and talented tutors ready to help you learn and grow.
          </p>
        </div>
      </Reveal>

      {/* Static Vertical Grid */}
      <div className="grid grid-cols-1 justify-items-center gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {RECENT_TUTORS.map((tutor, idx) => {
          const ratingCount = Number(tutor.stars) || 0;

          return (
            <Reveal
              key={`${tutor.name}-${idx}`}
              variant="blur-in"
              delay={idx * 50}
              className="w-full max-w-[260px]"
            >
              <article
                onClick={() => openEnquiry(tutor)}
                role="button"
                tabIndex={0}
                aria-label={`Book a free demo with ${tutor.name} from ${tutor.city}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openEnquiry(tutor);
                  }
                }}
                className="group relative flex h-full w-full cursor-pointer flex-col items-center overflow-hidden rounded-[22px] border border-slate-200/90 bg-white px-5 py-6 text-center shadow-[0_10px_28px_-14px_rgba(15,23,42,0.08)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_18px_36px_-14px_rgba(15,23,42,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                {/* Top Logo-Gradient Accent Rule */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-sky-500/60 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Squircle Avatar Frame */}
                <div className="relative mb-4 flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-slate-200/90 bg-slate-50 text-slate-700 transition-all duration-300 group-hover:scale-105 group-hover:border-sky-200 group-hover:bg-sky-50/50">
                  {tutor.img ? (
                    <img
                      src={tutor.img}
                      alt={tutor.name}
                      loading="lazy"
                      className="h-full w-full rounded-2xl object-cover"
                    />
                  ) : (
                    <span className="font-display text-xl font-extrabold tracking-tight bg-gradient-to-br from-[#0284C7] via-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">
                      {getInitials(tutor.name)}
                    </span>
                  )}
                </div>

                {/* Location Pill */}
                <span className="mb-2.5 inline-flex items-center gap-1 rounded-full border border-slate-200/80 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
                  <MapPin
                    size={11}
                    strokeWidth={2}
                    className="text-sky-600"
                    aria-hidden="true"
                  />
                  <span>{tutor.city}</span>
                </span>

                {/* Tutor Name */}
                <h3 className="w-full truncate font-display text-base font-bold tracking-tight text-slate-900 transition-colors duration-200 group-hover:text-[#2563EB]">
                  {tutor.name}
                </h3>

                {/* Subject */}
                <p className="mt-1 mb-3.5 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-500">
                  {tutor.shortSubject}
                </p>

                {/* Star Rating */}
                <div
                  className="flex items-center justify-center gap-1"
                  aria-label={`${ratingCount} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, starIdx) => {
                    const filled = starIdx < ratingCount;
                    return (
                      <Star
                        key={starIdx}
                        size={13}
                        strokeWidth={2}
                        aria-hidden="true"
                        className={
                          filled
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-200'
                        }
                      />
                    );
                  })}
                </div>

                {/* Action Cue */}
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-slate-700 transition-colors duration-200 group-hover:text-[#2563EB]">
                  <span>Book a Free Demo</span>
                  <ArrowUpRight
                    size={13}
                    strokeWidth={2.2}
                    className="text-sky-600 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
