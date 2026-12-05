import {
  ArrowRight,
  Compass,
  Home,
  Landmark,
  Laptop,
  ShieldCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const ICON_MAP = {
  home: Home,
  laptop: Laptop,
  building: Landmark,
  shield: ShieldCheck,
};

/**
 * Compact left sidebar for Services page sized to fit cleanly above the fold alongside Card 01.
 */
export default function ServiceSidebar({
  services,
  activeSectionId,
  onJumpToSection,
}) {
  return (
    <div className="space-y-3">
      <section
        aria-label="Services table of contents"
        className="rounded-2xl border border-white/80 bg-white/75 p-4 shadow-[0_8px_28px_rgb(15,23,42,0.04)] ring-1 ring-slate-900/5 backdrop-blur-xl"
      >
        <div className="flex items-center gap-2 border-b border-slate-200/70 pb-2.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-blue-50 text-blue-600">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <h2 className="font-display text-[14px] font-semibold text-slate-900">
            On This Page
          </h2>
        </div>

        <nav aria-label="Jump to service section" className="mt-2.5 space-y-1">
          {services.map((service) => {
            const Icon = ICON_MAP[service.iconKey] || Home;
            const isActive = activeSectionId === service.id;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => onJumpToSection(service.id)}
                className={`flex h-9 w-full items-center justify-between gap-2 rounded-lg px-2.5 text-left text-[13px] font-medium transition-all ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-700 hover:bg-white/90 hover:text-blue-700'
                }`}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{service.shortLabel}</span>
                </span>
                <span className="text-[11px] opacity-65 tabular-nums">{service.stepNumber}</span>
              </button>
            );
          })}
        </nav>
      </section>

      <section
        aria-label="Browse tutors directory"
        className="rounded-2xl border border-white/80 bg-white/75 p-4 shadow-[0_8px_28px_rgb(15,23,42,0.04)] ring-1 ring-slate-900/5 backdrop-blur-xl"
      >
        <h2 className="font-display text-[14px] font-semibold text-slate-900">
          Looking for Verified Tutors?
        </h2>
        <p className="mt-1 text-[12px] leading-relaxed text-slate-600">
          Browse educators by class, subject, mode, and city.
        </p>
        <Link
          to="/tutors"
          className="group mt-3 inline-flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-3 text-[13px] font-medium text-white transition-colors hover:bg-blue-600"
        >
          <span>Browse Tutors</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </section>
    </div>
  );
}
