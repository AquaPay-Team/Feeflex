
import Reveal from '@/components/common/Reveal.jsx';
import { REVIEWS } from '@/data/landingData.js';

export default function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="py-12 px-3 sm:px-5 max-w-[1440px] mx-auto"
    >
      {/* Section Heading */}
      <Reveal variant="blur-in">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#012954]">
            Community Voices
          </span>

          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
            Reviews for Parents, Students, Tutor
          </h2>

          <div className="animate-line-expand w-14 h-1 rounded-full bg-[#012954] mx-auto mt-3" />
        </div>
      </Reveal>

      {/* Reviews Marquee */}
      <div className="
        reviews-marquee-wrapper relative overflow-hidden py-5
        [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)]
      ">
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
                  className="
                    relative flex flex-col justify-between
                    w-[280px] sm:w-[330px] lg:w-[380px]
                    shrink-0 overflow-hidden
                    rounded-3xl bg-white
                    border border-slate-200
                    p-4
                    shadow-[0_8px_25px_rgba(15,23,42,0.05)]
                  "
                >


                  <div className="relative">
                    {/* Profile Header */}
                    <div className="flex items-center gap-3">
                      <div className="
                        h-14 w-14 shrink-0 overflow-hidden
                        rounded-full border-2 border-slate-100
                        bg-slate-100 shadow-sm
                      ">
                        <img
                          src={rev.avatar}
                          onError={(e) => {
                            e.currentTarget.src = rev.fallbackAvatar;
                          }}
                          alt={rev.name}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="
                          font-display font-bold text-base
                          text-slate-900 truncate
                        ">
                          {rev.name}
                        </h3>

                        <p className="text-xs font-medium text-slate-500 truncate mt-0.5">
                          {rev.org}
                        </p>
                      </div>

                      {/* Role Badge */}
                      <span className="
                        px-3 py-1.5 rounded-full
                        bg-[#012954]/[0.06]
                        border border-[#012954]/10
                        text-[#012954] text-[10px]
                        font-bold shrink-0
                      ">
                        {rev.role}
                      </span>
                    </div>

                    {/* Rating */}
                    <div className="
                      flex items-center gap-0.5
                      text-amber-400 text-base
                      mt-5 mb-4
                    ">
                      {Array.from({ length: rev.fullStars }).map((_, idx) => (
                        <span key={idx}>★</span>
                      ))}

                      {rev.halfStar && (
                        <span className="relative inline-block text-slate-300">
                          ★
                          <span className="
                            absolute inset-0 overflow-hidden
                            w-1/2 text-amber-400
                          ">
                            ★
                          </span>
                        </span>
                      )}
                    </div>

                    {/* Review Text */}
                    <p className="
                      text-slate-600 text-sm
                      leading-7
                      relative z-10
                    ">
                      {rev.text}
                    </p>
                  </div>

                  {/* Card Footer */}
                  <div className="
                    mt-6 pt-4
                    border-t border-slate-100
                    flex items-center justify-between
                  ">
                    <div className="flex items-center gap-2">
                      <span className="
                        flex items-center justify-center
                        w-5 h-5 rounded-full
                        bg-[#012954]/10
                        text-[#012954]
                      ">
                        <svg
                          className="w-3 h-3"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          strokeWidth="2.5"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </span>

                      <span className="
                        text-[11px] font-semibold
                        text-slate-400
                      ">
                        Verified FeeFlex Review
                      </span>
                    </div>

                    {/* Quote Icon */}
                    <svg
                      className="w-5 h-5 text-[#012954]/20"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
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
