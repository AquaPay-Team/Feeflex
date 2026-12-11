import { ArrowRight, Home, Landmark, Laptop, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const ICON_MAP = {
  home: Home,
  laptop: Laptop,
  building: Landmark,
  shield: ShieldCheck,
};

const FILTER_TABS = [
  { id: 'all', label: 'All Pillars' },
  { id: 'learning', label: 'For Students' },
  { id: 'infrastructure', label: 'Institutes & Fees' },
];

export default function ServiceNavBar({
  services,
  activeSectionId,
  activeFilter,
  onFilterChange,
  onJumpToSection,
}) {
  return (
    <div className="sticky top-[84px] z-30 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        
        {/* 1. Audience Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter services by category"
          className="inline-flex items-center gap-1 rounded-xl border border-slate-200/80 bg-slate-100/80 p-1"
        >
          {FILTER_TABS.map((tab) => {
            const isSelected = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onFilterChange(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-[12px] font-semibold transition-all ${
                  isSelected
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 2. Quick-Jump Section Pills (Horizontal scrollable on mobile via no-scrollbar) */}
        <nav
          aria-label="Jump to service pillar"
          className="no-scrollbar flex items-center gap-1.5 overflow-x-auto"
        >
          {services.map((service) => {
            const Icon = ICON_MAP[service.iconKey] || Home;
            const isActive = activeSectionId === service.id;

            return (
              <button
                key={service.id}
                type="button"
                onClick={() => onJumpToSection(service.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-medium transition-all ${
                  isActive
                    ? 'border-blue-200 bg-blue-50 text-blue-700 shadow-2xs'
                    : 'border-transparent text-slate-600 hover:border-slate-200 hover:bg-white hover:text-slate-900'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{service.shortLabel}</span>
                <span className="text-[10px] opacity-60 tabular-nums">
                  {service.stepNumber}
                </span>
              </button>
            );
          })}
        </nav>

        {/* 3. Direct Tutors Directory CTA */}
        <Link
          to="/tutors"
          className="group hidden items-center gap-1.5 rounded-full bg-slate-900 px-3.5 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-blue-600 md:inline-flex"
        >
          <span>Browse Tutors</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
  );
}