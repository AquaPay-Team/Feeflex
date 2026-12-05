import { FileBadge2, FileCheck2, ShieldCheck } from 'lucide-react';

const CREDENTIAL_STYLES = {
  navy: {
    border: 'border-indigo-200/80 bg-indigo-50/45 hover:border-indigo-300 hover:bg-indigo-50/80',
    iconBg: 'bg-indigo-600 text-white',
    icon: FileBadge2,
  },
  emerald: {
    border: 'border-emerald-200/80 bg-emerald-50/45 hover:border-emerald-300 hover:bg-emerald-50/80',
    iconBg: 'bg-emerald-600 text-white',
    icon: ShieldCheck,
  },
  amber: {
    border: 'border-amber-200/80 bg-amber-50/45 hover:border-amber-300 hover:bg-amber-50/80',
    iconBg: 'bg-amber-500 text-white',
    icon: FileCheck2,
  },
};

/**
 * Light-tinted editorial Quality Standards & Required Credentials split showcase.
 */
export default function TutorQualityStandardsCard({
  qualitySection,
  credentials,
}) {
  const words = qualitySection.heading.split(' ');
  const firstWord = words[0];
  const restWords = words.slice(1).join(' ');

  return (
    <section
      aria-label="Maintaining Quality Standards and Required Credentials"
      className="animate-card-reveal rounded-2xl border border-slate-200/80 bg-white/85 p-6 shadow-[0_8px_32px_rgb(15,23,42,0.04)] backdrop-blur-xl sm:p-8 lg:p-10"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Maintaining Quality Standards */}
        <div className="lg:col-span-6">
          <h2 className="font-display text-[24px] leading-[1.25] font-bold tracking-tight text-slate-900 sm:text-[28px]">
            <span className="border-b-2 border-indigo-600 pb-1">{firstWord}</span>{' '}
            {restWords}
          </h2>

          <div className="mt-6 space-y-6 text-[15px] leading-[1.8] text-slate-600 sm:text-[16px]">
            {qualitySection.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Right: Required Credentials */}
        <div className="lg:col-span-6 lg:border-l lg:border-slate-200/70 lg:pl-8">
          <h2 className="font-display text-[18px] font-bold text-slate-900 sm:text-[20px]">
            {credentials.heading}
          </h2>

          <div className="mt-5 space-y-3.5">
            {credentials.items.map((item) => {
              const style = CREDENTIAL_STYLES[item.accent] || CREDENTIAL_STYLES.navy;
              const Icon = style.icon;

              return (
                <article
                  key={item.id}
                  className={`flex items-start gap-3.5 rounded-xl border p-4 transition-all duration-200 ${style.border}`}
                >
                  <span
                    aria-hidden="true"
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg shadow-2xs ${style.iconBg}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>

                  <div>
                    <h3 className="font-display text-[15px] font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
