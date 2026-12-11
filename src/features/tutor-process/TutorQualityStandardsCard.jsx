import { FileBadge2, FileCheck2, ShieldCheck } from 'lucide-react';
import { SurfaceCard } from '@/features/compliance/ComplianceSections';

const CREDENTIAL_ICONS = {
  navy: FileBadge2,
  emerald: ShieldCheck,
  amber: FileCheck2,
};

/**
 * Quality Standards & Required Credentials split showcase styled with the Privacy & Compliance theme.
 */
export default function TutorQualityStandardsCard({
  qualitySection,
  credentials,
}) {
  const words = qualitySection.heading.split(' ');
  const firstWord = words[0];
  const restWords = words.slice(1).join(' ');

  return (
    <section aria-label="Maintaining Quality Standards and Required Credentials">
      <SurfaceCard className="animate-card-reveal p-6 sm:p-9 lg:p-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Maintaining Quality Standards */}
          <div className="lg:col-span-6">
            <h2 className="font-display text-2xl leading-tight font-bold tracking-tight text-slate-900 sm:text-3xl">
              <span className="border-b-2 border-blue-500 pb-1">{firstWord}</span>{' '}
              {restWords}
            </h2>

            <div className="mt-6 space-y-5 text-sm leading-7 text-slate-600 sm:text-base">
              {qualitySection.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Right: Required Credentials */}
          <div className="lg:col-span-6 lg:border-l lg:border-slate-200/80 lg:pl-8">
            <h3 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
              {credentials.heading}
            </h3>

            <div className="mt-5 space-y-3">
              {credentials.items.map((item) => {
                const Icon = CREDENTIAL_ICONS[item.accent] || FileBadge2;

                return (
                  <article
                    key={item.id}
                    className="group/item flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 transition-[transform,border-color,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-indigo-200/80 hover:bg-gradient-to-r hover:from-sky-50/60 hover:to-indigo-50/40 hover:shadow-2xs motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200/90 bg-white text-slate-900 transition-colors duration-200 group-hover/item:border-transparent group-hover/item:bg-gradient-to-r group-hover/item:from-purple-600 group-hover/item:to-blue-500 group-hover/item:text-white"
                    >
                      <Icon className="h-4 w-4" />
                    </span>

                    <div>
                      <h4 className="font-display text-sm font-bold text-slate-900 sm:text-[15px]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {item.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </SurfaceCard>
    </section>
  );
}
