/**
 * Reusable glassmorphic split section card for Student Journey and Educator Pipeline,
 * with balanced H2/body sizing to match column height cleanly and rich dark hover transitions.
 */
export default function HowItWorksSplitCard({
  section,
  sidePosition = 'right',
  accentColor = 'blue',
  animationIndex = 0,
}) {
  const delayStyle = { animationDelay: `${animationIndex * 80}ms` };
  const headingParts = section.heading.split(' ');
  const firstWord = headingParts[0];
  const restHeading = headingParts.slice(1).join(' ');

  const underlineClass =
    accentColor === 'indigo' ? 'border-indigo-600' : 'border-blue-600';
  const hoverBarClass =
    accentColor === 'indigo'
      ? 'group-hover:bg-indigo-500'
      : 'group-hover:bg-blue-500';

  const narrativeColumn = (
    <div className="flex flex-col justify-center lg:col-span-7">
      <h2 className="font-display text-[26px] leading-[1.25] font-bold tracking-tight text-slate-900 sm:text-[32px]">
        <span className={`border-b-2 pb-1 ${underlineClass}`}>{firstWord}</span>{' '}
        {restHeading}
      </h2>

      <div className="mt-6 space-y-6 text-[16px] leading-[1.8] text-slate-600 sm:text-[18px]">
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
          ? 'lg:border-r lg:border-slate-200/70 lg:pr-8'
          : 'lg:border-l lg:border-slate-200/70 lg:pl-8'
      }`}
    >
      <h2 className="font-display text-[18px] font-bold text-slate-900 sm:text-[20px]">
        {section.sideHeading}
      </h2>

      <div className="mt-5 space-y-3.5">
        {section.steps.map((step) => (
          <article
            key={step.id}
            className="group relative overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50/80 p-4 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-slate-800 hover:bg-slate-900 hover:shadow-[0_14px_28px_-10px_rgba(15,23,42,0.45)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <span
              aria-hidden="true"
              className={`absolute inset-y-0 left-0 w-1 bg-slate-300 transition-colors duration-300 ${hoverBarClass}`}
            />

            <div className="pl-2.5">
              <h3 className="font-display text-[15px] font-semibold text-slate-900 transition-colors duration-200 group-hover:text-white">
                {step.title}
              </h3>

              <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600 transition-colors duration-200 group-hover:text-slate-300">
                {step.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );

  return (
    <section
      aria-label={section.heading}
      style={delayStyle}
      className="animate-card-reveal rounded-2xl border border-white/90 bg-white/80 p-6 shadow-[0_8px_32px_rgb(15,23,42,0.04)] ring-1 ring-slate-900/5 backdrop-blur-xl sm:p-8 lg:p-10"
    >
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
    </section>
  );
}
