
import Reveal from '@/components/common/Reveal.jsx';
import { ARTICLES } from '@/data/landingData.js';

const ARTICLE_STYLES = [
  {
    alt: 'Success Mantra',
    overlay: 'absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/35 to-transparent flex flex-col justify-center items-end pr-6 text-right',
    content: (
      <>
        <span className="font-display font-extrabold text-white text-xl tracking-wide leading-tight drop-shadow-sm">
          SUCCESS
          <br />
          MANTRA
        </span>
        <span className="text-[11px] italic text-amber-200 mt-1">
          that every student should follow
        </span>
      </>
    ),
  },
  {
    alt: 'Soft Skills',
    overlay: 'absolute inset-0 bg-gradient-to-br from-teal-900/75 via-slate-900/45 to-amber-900/65 flex flex-col items-center justify-center p-4 text-center',
    content: (
      <>
        <span className="font-display font-extrabold text-amber-300 text-2xl tracking-[0.14em]">
          SOFT SKILLS
        </span>
        <span className="text-[11px] tracking-[0.2em] text-white/90 uppercase mt-1.5 font-medium">
          Enable To Express Yourself
        </span>
      </>
    ),
  },
  {
    alt: 'Preparatory Leaves',
    overlay: 'absolute inset-0 bg-slate-900/45 flex flex-col items-center justify-center p-4',
    content: (
      <div className="px-4 py-3 rounded-xl bg-amber-400/90 backdrop-blur-sm text-slate-950 text-center shadow-md">
        <p className="font-display font-extrabold text-sm sm:text-base tracking-wide uppercase">
          PREPARATORY LEAVES :
        </p>
        <p className="text-xs font-medium mt-0.5">
          how to make the best use of it !
        </p>
      </div>
    ),
  },
];

export default function TuitionZoneSection({ onOpenArticle }) {
  return (
    <section
      id="tuition-zone"
      className="py-10 px-3 sm:px-5 max-w-[1440px] mx-auto"
    >
      {/* Heading */}
      <Reveal variant="fade-up">
        <div className="text-center max-w-2xl mx-auto mb-12">

          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#012954]">
            Articles &amp; Study Insights
          </span>

          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-2">
            Tuition Zone
          </h2>

          <div className="animate-line-expand w-14 h-1 rounded-full bg-[#012954] mx-auto mt-3" />
        </div>
      </Reveal>

      {/* Article Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-7">

        {ARTICLES.slice(0, 3).map((article, index) => {
          const style = ARTICLE_STYLES[index];

          return (
            <Reveal
              key={article.cardTitle}
              variant="fade-up"
              delay={index * 100}
            >
              <article
                className="
                  group relative h-full
                  flex flex-col overflow-hidden
                  rounded-3xl bg-white
                  border border-slate-200/80
                  shadow-[0_8px_25px_rgba(15,23,42,0.05)]
                  transition-all duration-500 ease-out
                  hover:-translate-y-2
                  hover:border-[#012954]/35
                  hover:shadow-[0_22px_45px_rgba(1,41,84,0.15)]
                "
              >

                {/* Image */}
                <div className="relative h-52 overflow-hidden">

                  <img
                    src={article.img}
                    onError={(e) => {
                      if (e.currentTarget.src !== article.fallbackImg) {
                        e.currentTarget.src = article.fallbackImg;
                      }
                    }}
                    alt={style.alt}
                    loading="lazy"
                    className="
                      w-full h-full object-cover
                      transition-transform duration-700 ease-out
                      group-hover:scale-110
                    "
                  />

                  {/* Image Overlay */}
                  <div className={style.overlay}>
                    <div className="
                      transition-all duration-500
                      group-hover:-translate-y-1
                    ">
                      {style.content}
                    </div>
                  </div>

                  {/* Hover Shine */}
                  <div className="
                    absolute inset-0 pointer-events-none
                    -translate-x-full
                    bg-gradient-to-r
                    from-transparent via-white/15 to-transparent
                    transition-transform duration-1000
                    group-hover:translate-x-full
                  " />

                  {/* Top Accent */}
                  <div className="
                    absolute top-0 left-0 h-1 w-0
                    bg-amber-400
                    transition-all duration-500
                    group-hover:w-full
                  " />

                </div>

                {/* Card Content */}
                <div className="relative px-6 pt-7 pb-6 flex-1 flex flex-col">

                  {/* Date Badge */}
                  <span className="
                    absolute -top-4 left-1/2 -translate-x-1/2
                    px-4 py-1.5 rounded-full
                    bg-[#012954] text-white
                    border border-white/40
                    text-xs font-semibold whitespace-nowrap
                    shadow-md
                    transition-all duration-300
                    group-hover:-translate-y-1
                    group-hover:shadow-lg
                    group-hover:bg-[#023870]
                  ">
                    {article.date}
                  </span>

                  {/* Title */}
                  <h3 className="
                    font-display font-bold text-base
                    text-slate-900 mb-2.5
                    transition-colors duration-300
                    group-hover:text-[#012954]
                  ">
                    {article.cardTitle}
                  </h3>

                  {/* Description */}
                  <p className="
                    text-sm text-slate-600 leading-relaxed
                    mb-5 flex-1
                  ">
                    {article.cardExcerpt}
                  </p>

                  {/* Read More */}
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article)}
                    className="
                      inline-flex items-center gap-1.5
                      text-xs font-bold text-[#012954]
                      hover:text-[#023870]
                      self-start cursor-pointer
                      transition-all duration-300
                    "
                  >
                    <span>Read Full Insight</span>

                    <svg
                      className="
                        w-4 h-4
                        transition-transform duration-300
                        group-hover:translate-x-1.5
                      "
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </button>

                </div>

              </article>
            </Reveal>
          );
        })}

      </div>
    </section>
  );
}
