import { Sparkles } from 'lucide-react';
import { SurfaceCard } from '@/features/compliance/ComplianceSections';

/**
 * Editorial narrative card for "The Supplementary Education Reality" styled with the Privacy & Compliance theme.
 */
export default function WhyRealitySection({ reality }) {
  const words = reality.heading.split(' ');
  const firstWord = words[0];
  const restWords = words.slice(1).join(' ');

  return (
    <SurfaceCard className="animate-card-reveal flex h-full flex-col justify-between p-6 sm:p-9 lg:p-10">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-slate-50 px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-slate-600 uppercase">
          <Sparkles size={13} className="text-slate-900" aria-hidden="true" />
          <span>India Market Context</span>
        </div>

        <h2 className="mt-4 font-display text-2xl leading-tight font-bold tracking-tight text-slate-900 sm:text-3xl">
          <span className="border-b-2 border-blue-500 pb-1">{firstWord}</span>{' '}
          {restWords}
        </h2>

        <div className="mt-6 space-y-4 text-sm leading-7 text-slate-600 sm:text-base">
          {reality.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-slate-200/80 pt-4 text-xs font-medium text-slate-500">
        <span>K-12 Boards (CBSE • ICSE • State)</span>
        <span aria-hidden="true">•</span>
        <span>Personalized Pacing</span>
        <span aria-hidden="true">•</span>
        <span>Verified Subject Experts</span>
      </div>
    </SurfaceCard>
  );
}
