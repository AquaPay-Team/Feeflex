import { useState } from 'react';
import {
  BadgeCheck,
  BookOpenCheck,
  MapPin,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  UserPlus,
} from 'lucide-react';
import {
  CLASS_OPTIONS,
  MODE_OPTIONS,
  PROFILE_TYPE_OPTIONS,
  SUBJECT_OPTIONS,
  ZONE_OPTIONS,
} from '@/data/tutorsData';

const POPULAR_SUBJECTS = [
  'Data Analytics & BI',
  'Mathematics',
  'Science & Physics',
  'Accounts & Commerce',
  'Computer Science',
  'Cybersecurity',
  'Database & Security',
];

/**
 * Frosted-glass left sidebar with compact tutor filters, Add New Tutor starter,
 * Popular Subjects, and Verification Standards.
 */
export default function TutorFiltersSidebar({
  filters,
  onFilterChange,
  onResetFilters,
  activeFilterCount,
  onOpenAddTutor,
}) {
  const [quickName, setQuickName] = useState('');
  const [quickEmail, setQuickEmail] = useState('');

  const handleQuickAddSubmit = (event) => {
    event.preventDefault();
    onOpenAddTutor({
      name: quickName.trim(),
      email: quickEmail.trim(),
    });
    setQuickName('');
    setQuickEmail('');
  };

  return (
    <div className="space-y-4">
      <section
        aria-label="Find your tutor filters"
        className="rounded-2xl border border-white/80 bg-white/75 p-5 shadow-[0_8px_28px_rgb(15,23,42,0.04)] ring-1 ring-slate-900/5 backdrop-blur-xl"
      >
        <div className="flex items-center justify-between gap-2 border-b border-slate-200/70 pb-3">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2 className="font-display text-[15px] font-semibold text-slate-900">
              Find Your Tutor
            </h2>
          </div>

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex h-7 items-center gap-1 rounded-lg px-2 text-[12px] font-medium text-blue-600 transition-colors hover:bg-blue-50/80"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Reset ({activeFilterCount})</span>
            </button>
          )}
        </div>

        <div className="mt-4 space-y-3">
          <div>
            <label
              htmlFor="sidebar-search"
              className="mb-1 block text-[12px] font-medium text-slate-700"
            >
              Search Tutor or Skill
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="sidebar-search"
                type="search"
                value={filters.searchQuery}
                onChange={(e) => onFilterChange('searchQuery', e.target.value)}
                placeholder="Name, Tally, Maths, SQL..."
                className="h-10 w-full rounded-lg border border-slate-200/90 bg-white/90 pr-3 pl-9 text-[13px] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <div>
              <label
                htmlFor="sidebar-profile-type"
                className="mb-1 block text-[12px] font-medium text-slate-700"
              >
                Educator Type
              </label>
              <select
                id="sidebar-profile-type"
                value={filters.profileType}
                onChange={(e) => onFilterChange('profileType', e.target.value)}
                className="h-10 w-full rounded-lg border border-slate-200/90 bg-white/90 px-2.5 text-[13px] text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
              >
                {PROFILE_TYPE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="sidebar-mode"
                className="mb-1 block text-[12px] font-medium text-slate-700"
              >
                Class Mode
              </label>
              <select
                id="sidebar-mode"
                value={filters.mode}
                onChange={(e) => onFilterChange('mode', e.target.value)}
                className="h-10 w-full rounded-lg border border-slate-200/90 bg-white/90 px-2.5 text-[13px] text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
              >
                {MODE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="sidebar-class"
              className="mb-1 block text-[12px] font-medium text-slate-700"
            >
              Class / Track
            </label>
            <select
              id="sidebar-class"
              value={filters.classLevel}
              onChange={(e) => onFilterChange('classLevel', e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-200/90 bg-white/90 px-3 text-[13px] text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
            >
              {CLASS_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="sidebar-subject"
              className="mb-1 block text-[12px] font-medium text-slate-700"
            >
              Subject / Domain
            </label>
            <select
              id="sidebar-subject"
              value={filters.subject}
              onChange={(e) => onFilterChange('subject', e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-200/90 bg-white/90 px-3 text-[13px] text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
            >
              {SUBJECT_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <div>
              <label
                htmlFor="sidebar-zone"
                className="mb-1 block text-[12px] font-medium text-slate-700"
              >
                Zone / Region
              </label>
              <select
                id="sidebar-zone"
                value={filters.zone}
                onChange={(e) => onFilterChange('zone', e.target.value)}
                className="h-10 w-full rounded-lg border border-slate-200/90 bg-white/90 px-2.5 text-[13px] text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
              >
                {ZONE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="sidebar-location"
                className="mb-1 block text-[12px] font-medium text-slate-700"
              >
                City / Location
              </label>
              <div className="relative">
                <MapPin
                  className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  id="sidebar-location"
                  type="text"
                  value={filters.locationQuery}
                  onChange={(e) => onFilterChange('locationQuery', e.target.value)}
                  placeholder="Delhi, Kakinada..."
                  className="h-10 w-full rounded-lg border border-slate-200/90 bg-white/90 pr-2.5 pl-8 text-[13px] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          <label
            htmlFor="sidebar-verified-only"
            className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2 text-[13px] font-medium text-slate-700 transition-colors hover:bg-slate-100/80"
          >
            <span>Verified tutors only</span>
            <input
              id="sidebar-verified-only"
              type="checkbox"
              checked={filters.verifiedOnly}
              onChange={(e) => onFilterChange('verifiedOnly', e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
            />
          </label>
        </div>
      </section>

      <section
        aria-label="Add new tutor"
        className="rounded-2xl border border-white/80 bg-white/75 p-5 shadow-[0_8px_28px_rgb(15,23,42,0.04)] ring-1 ring-slate-900/5 backdrop-blur-xl"
      >
        <div className="flex items-center gap-2 border-b border-slate-200/70 pb-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <UserPlus className="h-4 w-4" aria-hidden="true" />
          </span>
          <h2 className="font-display text-[15px] font-semibold text-slate-900">
            Add New Tutor
          </h2>
        </div>

        <p className="mt-2.5 text-[12px] leading-relaxed text-slate-600">
          Are you an educator? Enter your name and email to submit your profile.
        </p>

        <form onSubmit={handleQuickAddSubmit} className="mt-3 space-y-2.5">
          <div>
            <label htmlFor="quick-tutor-name" className="sr-only">
              Full Name
            </label>
            <input
              id="quick-tutor-name"
              type="text"
              value={quickName}
              onChange={(e) => setQuickName(e.target.value)}
              placeholder="Full Name"
              className="h-10 w-full rounded-lg border border-slate-200/90 bg-white/90 px-3 text-[13px] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="quick-tutor-email" className="sr-only">
              Tutor Email Address
            </label>
            <input
              id="quick-tutor-email"
              type="email"
              value={quickEmail}
              onChange={(e) => setQuickEmail(e.target.value)}
              placeholder="Tutor Email Address"
              className="h-10 w-full rounded-lg border border-slate-200/90 bg-white/90 px-3 text-[13px] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 text-[13px] font-medium text-white transition-colors hover:bg-blue-600"
          >
            <UserPlus className="h-4 w-4" aria-hidden="true" />
            <span>Continue Registration</span>
          </button>
        </form>
      </section>

      <section
        aria-label="Popular subjects"
        className="rounded-2xl border border-white/80 bg-white/75 p-5 shadow-[0_8px_28px_rgb(15,23,42,0.04)] ring-1 ring-slate-900/5 backdrop-blur-xl"
      >
        <div className="flex items-center gap-2 border-b border-slate-200/70 pb-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
          </span>
          <h2 className="font-display text-[15px] font-semibold text-slate-900">
            Popular Subjects
          </h2>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {POPULAR_SUBJECTS.map((subject) => {
            const isSelected = filters.subject === subject;
            return (
              <button
                key={subject}
                type="button"
                onClick={() =>
                  onFilterChange('subject', isSelected ? 'All Subjects' : subject)
                }
                className={`inline-flex h-7 items-center rounded-lg px-2.5 text-[12px] font-medium transition-colors ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'border border-slate-200/80 bg-white/80 text-slate-700 hover:border-blue-200 hover:bg-blue-50/70 hover:text-blue-700'
                }`}
              >
                {subject}
              </button>
            );
          })}
        </div>
      </section>

      <section
        aria-label="Tutor verification standards"
        className="rounded-2xl border border-white/80 bg-white/65 p-4 ring-1 ring-slate-900/5 backdrop-blur-lg"
      >
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          <h2 className="font-display text-[14px] font-semibold text-slate-900">
            Verification Standards
          </h2>
        </div>

        <ul className="mt-2.5 space-y-2 text-[12px] text-slate-600">
          <li className="flex items-start gap-2">
            <BadgeCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
            <span>ID & academic credentials checked for Verified badge.</span>
          </li>
          <li className="flex items-start gap-2">
            <BadgeCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
            <span>Indicative ₹ monthly fee listed transparently upfront.</span>
          </li>
        </ul>
      </section>
    </div>
  );
}
