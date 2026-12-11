import { CheckCircle2, Compass, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { SurfaceCard } from '@/features/compliance/ComplianceSections';

const PILLAR_ICONS = {
  blue: Compass,
  emerald: Layers,
  amber: CheckCircle2,
  rose: ShieldCheck,
};

/**
 * 2x2 grid for "Four Structural Pillars of Growth" styled with the Privacy & Compliance SurfaceCard theme.
 */
export default function WhyGrowthPillars({ heading, pillars }) {
  return (
    <section aria-label={heading} className="space-y-8 pt-2">
      <div className="mx-auto max-w-2xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-slate-700 uppercase shadow-2xs">
          <Sparkles size={13} className="text-slate-900" aria-hidden="true" />
          <span>Academic Impact Drivers</span>
        </div>
        <h2 className="mt-3.5 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
          {heading}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {pillars.map((pillar, idx) => {
          const Icon = PILLAR_ICONS[pillar.accent] || Compass;

          return (
            <SurfaceCard
              key={pillar.id}
              interactive
              className="flex h-full flex-col justify-between bg-gradient-to-b from-white to-slate-50/70 p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200/90 bg-slate-50 text-slate-900 shadow-2xs transition-[transform,border-color,background-color,color] duration-300 ease-out group-hover:scale-105 group-hover:-rotate-3 group-hover:border-transparent group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-blue-500 group-hover:text-white motion-reduce:transition-none">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <span className="inline-flex items-center rounded-full border border-slate-200/90 bg-white px-2.5 py-1 font-mono text-[11px] font-bold tracking-widest text-slate-500 shadow-2xs transition-colors duration-200 group-hover:border-indigo-200 group-hover:bg-indigo-50/70 group-hover:text-blue-600">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-slate-900 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none">
                  {pillar.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-200/75 pt-3.5">
                <span className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase transition-colors duration-200 group-hover:text-slate-700">
                  Growth Pillar
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-6 rounded-full bg-slate-200 transition-all duration-300 group-hover:w-10 group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-blue-500 motion-reduce:transition-none"
                />
              </div>
            </SurfaceCard>
          );
        })}
      </div>
    </section>
  );
}
