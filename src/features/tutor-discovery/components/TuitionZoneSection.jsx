
import { ArrowUpRight, BookOpen, Calendar } from 'lucide-react';
import Reveal from '@/components/common/Reveal.jsx';
import { ARTICLES } from '@/data/landingData.js';

const ARTICLE_STYLES = [
  {
    alt: 'Success Mantra',
    overlay:
      'absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/35 to-transparent flex flex-col justify-center items-end pr-6 text-right',
    content: (
      <>
        <span className="font-display text-xl font-extrabold leading-tight tracking-wide text-white drop-shadow-sm">
          SUCCESS
          <br />
          MANTRA
        </span>
        <span className="mt-1 text-[11px] italic text-sky-200">
          that every student should follow
        </span>
      </>
    ),
  },
  {
    alt: 'Soft Skills',
    overlay:
      'absolute inset-0 bg-gradient-to-br from-slate-950/75 via-indigo-950/55 to-slate-900/65 flex flex-col items-center justify-center p-4 text-center',
    content: (
      <>
        <span className="font-display text-2xl font-extrabold tracking-[0.14em] text-sky-300">
          SOFT SKILLS
        </span>
        <span className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-white/90">
          Enable To Express Yourself
        </span>
      </>
    ),
  },
  {
    alt: 'Preparatory Leaves',
    overlay:
      'absolute inset-0 bg-slate-950/45 flex flex-col items-center justify-center p-4',
    content: (
      <div className="rounded-xl border border-white/25 bg-slate-950/75 px-4 py-3 text-center text-white shadow-sm backdrop-blur-md">
        <p className="font-display text-sm font-extrabold uppercase tracking-wide text-sky-200 sm:text-base">
          PREPARATORY LEAVES :
        </p>
        <p className="mt-0.5 text-xs font-medium text-white/90">
          how to make the best use of it !
        </p>
      </div>
    ),
  },
];

/**
 * Swap to the fallback image once.
 *
 * @param {import('react').SyntheticEvent<HTMLImageElement>} event
 * @param {string | undefined} fallbackImg
 */
function handleImageError(event, fallbackImg) {
  const img = event.currentTarget;

  if (!fallbackImg || img.dataset.fallbackApplied === 'true') return;

  img.dataset.fallbackApplied = 'true';
  img.src = fallbackImg;
}

/**
 * Articles section with inset-image cards and subtle interactive hover effects.
 *
 * @param {object} props
 * @param {(article: object) => void} props.onOpenArticle
 */
export default function TuitionZoneSection({ onOpenArticle }) {
  return (
    <section
      id="tuition-zone"
      aria-labelledby="tuition-zone-heading"
      className="mx-auto max-w-[1440px] px-3 py-12 sm:px-5 lg:px-8"
    >
      {/* Section Header */}
      <Reveal variant="fade-up">
        <div className="mx-auto mb-11 max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-600 shadow-2xs">
            <BookOpen
              size={13}
              strokeWidth={2}
              className="text-sky-600"
              aria-hidden="true"
            />
            <span>Articles &amp; Study Insights</span>
          </div>

          <h2
            id="tuition-zone-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Tuition{' '}
            <span className="bg-gradient-to-r from-[#0284C7] via-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">
              Zone
            </span>
          </h2>

          <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-slate-500">
            Practical study strategies, exam preparation guides, and skill-building insights for learners.
          </p>
        </div>
      </Reveal>

      {/* Article Cards */}
      <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {ARTICLES.slice(0, 3).map((article, index) => {
          const style = ARTICLE_STYLES[index];
          if (!style) return null;

          return (
            <li key={article.cardTitle} className="flex">
              <Reveal
                variant="fade-up"
                delay={index * 90}
                className="flex w-full"
              >
                <article
                  className="group relative flex w-full flex-col rounded-[22px] bg-white p-2.5 ring-1 ring-slate-200 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:ring-blue-200 hover:shadow-[0_22px_45px_-20px_rgba(37,99,235,0.25)] focus-within:ring-2 focus-within:ring-[#2563EB] motion-reduce:transform-none motion-reduce:transition-none"
                >
                  {/* Inset Media Frame */}
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-slate-100">
                    <img
                      src={article.img}
                      onError={(e) =>
                        handleImageError(e, article.fallbackImg)
                      }
                      alt={style.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />

                    {/* Image Overlay */}
                    <div
                      className={`${style.overlay} transition-all duration-500 group-hover:backdrop-brightness-90`}
                    >
                      <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                        {style.content}
                      </div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col px-3.5 pb-3 pt-5">
                    {/* Date */}
                    <p className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Calendar
                        size={13}
                        strokeWidth={2}
                        className="text-indigo-600"
                        aria-hidden="true"
                      />
                      <time>{article.date}</time>
                    </p>

                    {/* Title */}
                    <h3 className="mt-2.5 font-display text-xl font-bold leading-snug tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-blue-700">
                      {article.cardTitle}
                    </h3>

                    {/* Excerpt */}
                    <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">
                      {article.cardExcerpt}
                    </p>

                    {/* Action Row */}
                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                      <button
                        type="button"
                        onClick={() => onOpenArticle(article)}
                        aria-label={`Read article: ${article.cardTitle}`}
                        className="cursor-pointer text-sm font-semibold text-slate-900 outline-none after:absolute after:inset-0 after:rounded-[22px] after:content-['']"
                      >
                        Read article
                      </button>

                      {/* Animated Arrow Chip */}
                      <span
                        aria-hidden="true"
                        className="flex size-9 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-all duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-6 group-hover:bg-gradient-to-br group-hover:from-[#0284C7] group-hover:to-[#7C3AED] group-hover:text-white motion-reduce:transform-none motion-reduce:transition-none"
                      >
                        <ArrowUpRight
                          size={16}
                          strokeWidth={2.2}
                        />
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
