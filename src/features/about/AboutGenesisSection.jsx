/**
 * Glassmorphic Genesis Strategy & FeeFlex Pillars section preserving exact copy,
 * balanced typography to eliminate bottom gap, and sleek dark hover transitions on Pillars.
 */
export default function AboutGenesisSection({ strategy, pillars }) {
  return (
    <section
      aria-label="Our Genesis Strategy and FeeFlex Pillars"
      className="animate-card-reveal rounded-2xl border border-white/90 bg-white/80 p-6 shadow-[0_8px_32px_rgb(15,23,42,0.04)] ring-1 ring-slate-900/5 backdrop-blur-xl sm:p-8 lg:p-10"
    >
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Our Genesis Strategy with balanced Body-Large typography */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <h2 className="font-display text-[26px] font-bold tracking-tight text-slate-900 sm:text-[28px]">
              <span className="border-b-2 border-blue-600 pb-1">Our</span> Genesis Strategy
            </h2>

            <div className="mt-6 space-y-6 text-[16px] leading-[1.75] text-slate-600">
              {strategy.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Right: The FeeFlex Pillars with dark modern hover effect */}
        <div className="lg:col-span-5 lg:border-l lg:border-slate-200/70 lg:pl-8">
          <h2 className="font-display text-[18px] font-bold text-slate-900 sm:text-[20px]">
            {pillars.heading}
          </h2>

          <div className="mt-5 space-y-3.5">
            {pillars.items.map((pillar) => (
              <article
                key={pillar.id}
                className="group relative overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50/80 p-4 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-slate-800 hover:bg-slate-900 hover:shadow-[0_14px_28px_-10px_rgba(15,23,42,0.45)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1 bg-slate-300 transition-colors duration-300 group-hover:bg-blue-500"
                />

                <div className="pl-2.5">
                  <h3 className="font-display text-[15px] font-semibold text-slate-900 transition-colors duration-200 group-hover:text-white">
                    {pillar.title}
                  </h3>

                  <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600 transition-colors duration-200 group-hover:text-slate-300">
                    {pillar.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
