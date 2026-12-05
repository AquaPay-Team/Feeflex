
import { MapPin } from 'lucide-react';
import Reveal from '@/components/common/Reveal.jsx';
import { RECENT_TUTORS } from '@/data/landingData.js';

const DEFAULT_TUTOR_IMAGE = '/images/tutor-placeholder.webp';

export default function RecentTutorsSection({ onOpenEnquiryModal }) {

  const openEnquiry = (tutor) => {
    onOpenEnquiryModal(
      `${tutor.modalSubject} (${tutor.name} - ${tutor.city})`
    );
  };

  return (
    <section
      id="recent-tutors"
      className="relative mx-auto max-w-[1440px] overflow-hidden bg-slate-50 px-4 py-14 sm:px-6 lg:py-16"
    >
      {/* Background Decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-64 w-64 rounded-full bg-sky-100/50 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-blue-100/40 blur-3xl"
      />

      {/* Section Heading */}
      <Reveal variant="blur-in">
        <div className="relative mb-12 text-center">

          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#012954]">
            Verified Educators
          </span>

          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Recently Joined Tutors
          </h2>

          <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-[#012954]" />

          <p className="mx-auto mt-4 max-w-xl text-sm text-slate-500 sm:text-base">
            Meet our new and talented tutors ready to help you learn and grow.
          </p>

        </div>
      </Reveal>

      {/* Static Tutor Grid */}
      <div className="relative grid grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">

        {RECENT_TUTORS.map((tutor, idx) => (
          <Reveal
            key={`${tutor.name}-${idx}`}
            variant="blur-in"
          >
            <article
              onClick={() => openEnquiry(tutor)}
              role="button"
              tabIndex={0}
              aria-label={`Book a demo with ${tutor.name}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openEnquiry(tutor);
                }
              }}
              className="
                group flex w-full max-w-[260px] cursor-pointer
                flex-col items-center rounded-3xl
                border border-slate-200 bg-white
                px-10 py-7 text-center
                shadow-[0_8px_25px_rgba(15,23,42,0.05)]
                transition-all duration-300
                hover:-translate-y-1
                hover:border-[#012954]/30
                hover:shadow-[0_16px_35px_rgba(1,41,84,0.12)]
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-[#012954]
              "
            >

              {/* Round Profile Image */}

              {/* Default Round Profile Avatar */}
              <div className="relative mb-5 h-32 w-32 shrink-0">
                <div className="
    flex h-full w-full items-end justify-center
    overflow-hidden rounded-full
    border-4 border-slate-100
    bg-[#F0F4F8]
    shadow-sm
    transition-all duration-300
    group-hover:border-blue-100
  ">
                  <svg
                    className="h-24 w-24 text-[#C8D3E0]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                  </svg>
                </div>

                {/* City Badge */}
                <span className="
    absolute -right-5 bottom-1
    flex items-center gap-1
    rounded-full border border-slate-200
    bg-white px-2.5 py-1
    text-[10px] font-semibold
    text-[#012954] shadow-sm
  ">
                  <MapPin size={11} />
                  {tutor.city}
                </span>
              </div>


              {/* Tutor Name */}
              <h3 className="
                font-display text-base font-bold
                text-[#012954]
                transition-colors
                group-hover:text-blue-700
              ">
                {tutor.name}
              </h3>

              {/* Subject */}
              <p className="mb-4 mt-1 text-xs text-slate-500">
                {tutor.shortSubject}
              </p>

              {/* Rating */}
              <div
                className="flex items-center gap-0.5 text-sm text-amber-400"
                aria-label={`${tutor.stars} out of 5 stars`}
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className={
                      i < tutor.stars
                        ? ''
                        : 'text-slate-300'
                    }
                  >
                    ★
                  </span>
                ))}
              </div>

              {/* Click Hint */}
              <p className="
                mt-4 text-[11px] font-semibold
                text-slate-400
                transition-colors
                group-hover:text-[#012954]
              ">
                Book a Free Demo →
              </p>

            </article>
          </Reveal>
        ))}

      </div>
    </section>
  );
}
