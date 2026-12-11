import { SurfaceCard } from '@/features/compliance/ComplianceSections';

/**
 * Reusable split section card for Student Journey and Educator Pipeline,
 * styled with the Privacy & Compliance SurfaceCard theme.
 */
export default function HowItWorksSplitCard({
  section,
  sidePosition = 'right',
  animationIndex = 0,
}) {
  const delayStyle = { animationDelay: `${animationIndex * 80}ms` };
  const headingParts = section.heading.split(' ');
  const firstWord = headingParts[0];
  const restHeading = headingParts.slice(1).join(' ');

  const narrativeColumn = (
    <div className="flex flex-col justify-center lg:col-span-7">
      <h2 className="font-display text-2xl leading-tight font-bold tracking-tight text-slate-900 sm:text-3xl">
        <span className="border-b-2 border-blue-500 pb-1">{firstWord}</span>{' '}
        {restHeading}
      </h2>

      <div className="mt-6 space-y-5 text-sm leading-7 text-slate-600 sm:text-base">
        {section.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>
    </div>
  );

  const stepsColumn = (
    <div
      className={`lg:col-span-5 ${
        sidePosition === 'left'
          ? 'lg:border-r lg:border-slate-200/80 lg:pr-8'
          : 'lg:border-l lg:border-slate-200/80 lg:pl-8'
      }`}
    >
      <h3 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
        {section.sideHeading}
      </h3>

      <div className="mt-5 space-y-3">
        {section.steps.map((step) => (
          <article
            key={step.id}
            className="group/item relative overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50/60 p-4 transition-[transform,border-color,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-indigo-200/80 hover:bg-gradient-to-r hover:from-sky-50/60 hover:to-indigo-50/40 hover:shadow-2xs motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-1 bg-slate-200 transition-colors duration-200 group-hover/item:bg-gradient-to-b group-hover/item:from-purple-600 group-hover/item:to-blue-500"
            />

            <div className="pl-2.5">
              <h4 className="font-display text-sm font-bold text-slate-900 sm:text-[15px]">
                {step.title}
              </h4>

              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {step.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );

  return (
    <section aria-label={section.heading} style={delayStyle}>
      <SurfaceCard className="animate-card-reveal p-6 sm:p-9 lg:p-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {sidePosition === 'left' ? (
            <>
              {stepsColumn}
              {narrativeColumn}
            </>
          ) : (
            <>
              {narrativeColumn}
              {stepsColumn}
            </>
          )}
        </div>
      </SurfaceCard>
    </section>
  );
}
