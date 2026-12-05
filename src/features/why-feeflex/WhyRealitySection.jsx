import { Sparkles } from 'lucide-react';

/**
 * Editorial glass narrative card for "The Supplementary Education Reality".
 */
export default function WhyRealitySection({ reality }) {
  const words = reality.heading.split(' ');
  const firstWord = words[0];
  const restWords = words.slice(1).join(' ');

  return (
    <article className="animate-card-reveal flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white/85 p-6 shadow-[0_8px_32px_rgb(15,23,42,0.04)] backdrop-blur-xl sm:p-8 lg:p-10">
      <div>
        <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-wider text-blue-700 uppercase">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>India Market Context</span>
        </div>

        <h2 className="mt-2 font-display text-[24px] leading-[1.25] font-bold tracking-tight text-slate-900 sm:text-[28px]">
          <span className="border-b-2 border-blue-600 pb-1">{firstWord}</span>{' '}
          {restWords}
        </h2>

        <div className="mt-6 space-y-5 text-[15px] leading-[1.8] text-slate-600 sm:text-[16px]">
          {reality.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-slate-200/70 pt-4 text-[12px] font-medium text-slate-500">
        <span>K-12 Boards (CBSE • ICSE • State)</span>
        <span aria-hidden="true">•</span>
        <span>Personalized Pacing</span>
        <span aria-hidden="true">•</span>
        <span>Verified Subject Experts</span>
      </div>
    </article>
  );
}
