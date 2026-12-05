import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  BadgeCheck,
  Bookmark,
  GraduationCap,
  LayoutGrid,
  List,
  MapPin,
  SlidersHorizontal,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { CLASS_OPTIONS, SORT_OPTIONS, TUTORS_DATA } from '@/data/tutorsData';
import TutorFiltersSidebar from '@/features/tutor-discovery/TutorFiltersSidebar';
import TutorGrid from '@/features/tutor-discovery/TutorGrid';
import TutorDetailModal from '@/features/tutor-discovery/TutorDetailModal';
import AddTutorModal from '@/features/tutor-discovery/AddTutorModal';
import { useTutorDiscovery } from '@/features/tutor-discovery/useTutorDiscovery';
import Pagination from '@/components/ui/Pagination';
import Toast from '@/components/feedback/Toast';

/**
 * Glassmorphic FeeFlex Tutors directory page with light education hero artwork,
 * sticky left sidebar, Grid/List switcher, tutor shortlist bookmarking, and profile modal.
 */
export default function TutorsPage() {
  const [searchParams] = useSearchParams();
  const cityParam = searchParams.get('city') || '';

  const {
    totalTutorCount,
    filters,
    updateFilter,
    resetFilters,
    filteredTutors,
    paginatedTutors,
    currentPage,
    totalPages,
    pageSize,
    setCurrentPage,
    activeFilterCount,
    addTutor,
    savedIds,
    toggleSaved,
  } = useTutorDiscovery(TUTORS_DATA);

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [selectedTutor, setSelectedTutor] = useState(null);
  const [addTutorOpen, setAddTutorOpen] = useState(false);
  const [addTutorPrefill, setAddTutorPrefill] = useState(null);
  const [viewMode, setViewMode] = useState('grid');
  const [toastMessage, setToastMessage] = useState('');
  const gridTopRef = useRef(null);

  useEffect(() => {
    if (cityParam) {
      updateFilter('locationQuery', cityParam);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cityParam]);

  const handlePageChange = (nextPage) => {
    setCurrentPage(nextPage);
    gridTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleOpenAddTutor = (prefill = null) => {
    setAddTutorPrefill(prefill);
    setAddTutorOpen(true);
  };

  const handleAddTutor = (newTutor) => {
    addTutor(newTutor);
    setToastMessage(`Tutor profile for ${newTutor.name} added in Pending verification status.`);
  };

  const handleToggleSave = (tutorId) => {
    const wasSaved = savedIds.includes(tutorId);
    toggleSaved(tutorId);
    setToastMessage(
      wasSaved ? 'Removed tutor from your shortlist.' : 'Tutor saved to your shortlist.'
    );
  };

  const startIndex = filteredTutors.length === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endIndex = Math.min(currentPage * pageSize, filteredTutors.length);

  const activeChips = [
    filters.searchQuery.trim() && {
      key: 'searchQuery',
      label: `Search: "${filters.searchQuery.trim()}"`,
      resetValue: '',
    },
    filters.profileType !== 'All Profiles' && {
      key: 'profileType',
      label: filters.profileType,
      resetValue: 'All Profiles',
    },
    filters.classLevel !== 'All Classes' && {
      key: 'classLevel',
      label: filters.classLevel,
      resetValue: 'All Classes',
    },
    filters.subject !== 'All Subjects' && {
      key: 'subject',
      label: filters.subject,
      resetValue: 'All Subjects',
    },
    filters.zone !== 'All Zones' && {
      key: 'zone',
      label: filters.zone,
      resetValue: 'All Zones',
    },
    filters.locationQuery.trim() && {
      key: 'locationQuery',
      label: `Location: ${filters.locationQuery.trim()}`,
      resetValue: '',
    },
    filters.mode !== 'All Modes' && {
      key: 'mode',
      label: filters.mode,
      resetValue: 'All Modes',
    },
    filters.verifiedOnly && {
      key: 'verifiedOnly',
      label: 'Verified Only',
      resetValue: false,
    },
    filters.savedOnly && {
      key: 'savedOnly',
      label: 'Saved Shortlist',
      resetValue: false,
    },
  ].filter(Boolean);

  return (
    <main className="animate-page-enter relative min-h-screen overflow-x-clip bg-gradient-to-br from-slate-100 via-blue-50/50 to-indigo-50/60 pb-16">
      {/* Subtle soft ambient mesh washes for authentic frosted-glass depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-blue-200/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 right-0 h-[420px] w-[420px] rounded-full bg-indigo-200/30 blur-3xl"
      />

      {/* Light Glass Hero Banner with Darker Animated Education Background */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white/70 backdrop-blur-xl">
        <img
          src="/images/tutors-hero-bg.svg"
          alt=""
          aria-hidden="true"
          className="animate-tutors-bg pointer-events-none absolute inset-0 h-full w-full object-cover object-right select-none motion-reduce:animate-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/75 to-transparent"
        />

        <div className="relative mx-auto max-w-[1440px] px-4 pt-8 sm:px-6 lg:px-8 lg:pt-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-wider text-blue-700 uppercase">
              <span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-blue-600" />
              <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
              <span>FeeFlex Educator Directory</span>
            </div>

            <h1 className="mt-3 font-display text-[32px] leading-tight font-bold tracking-tight text-slate-900 sm:text-[40px]">
              Find Your Ideal Tutor
            </h1>

            <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600 sm:text-[16px]">
              Explore {totalTutorCount} educators across school classes, competitive exams, and industry skills — compare experience, subjects, locations, and monthly ₹ fee details.
            </p>

            {/* Bordered inline metric strip integrated directly into hero flow */}
            <div className="mt-5 inline-flex flex-wrap items-center divide-y divide-slate-300/70 rounded-lg border border-slate-300/70 bg-white/45 backdrop-blur-xs sm:divide-x sm:divide-y-0">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] text-slate-700 tabular-nums">
                <Users className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-slate-900">{totalTutorCount}</strong> Tutors
                </span>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] text-slate-700">
                <BadgeCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                <span>Verified Profiles</span>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] text-slate-700">
                <MapPin className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                <span>16+ Cities & Online</span>
              </div>
            </div>
          </div>

          {/* Clean underline tabs instead of pill clutter */}
          <div className="mt-7 flex flex-wrap gap-1 border-t border-slate-200/60 pt-1">
            {CLASS_OPTIONS.map((level) => {
              const isSelected = filters.classLevel === level;
              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => updateFilter('classLevel', level)}
                  className={`relative inline-flex h-10 items-center border-b-2 px-3.5 text-[13px] font-medium transition-colors ${
                    isSelected
                      ? 'border-blue-600 text-blue-700'
                      : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  {level}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full-Width 1440px Main Layout: Sticky Left Sidebar + Right Our Tutors Grid */}
      <div className="relative mx-auto max-w-[1440px] px-4 pt-6 sm:px-6 lg:px-8">
        <div className="mb-5 flex items-center justify-between gap-3 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            aria-expanded={mobileFiltersOpen}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/80 bg-white/80 px-4 text-[14px] font-medium text-slate-800 shadow-xs ring-1 ring-slate-900/5 backdrop-blur-md"
          >
            <SlidersHorizontal className="h-4 w-4 text-blue-600" aria-hidden="true" />
            <span>
              {mobileFiltersOpen ? 'Hide Filters' : 'Filters'}
              {activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleOpenAddTutor(null)}
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-slate-900 px-4 text-[14px] font-medium text-white shadow-xs"
          >
            <UserPlus className="h-4 w-4" aria-hidden="true" />
            <span>Add Tutor</span>
          </button>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <aside
            aria-label="Tutor filters and registration"
            className={`${mobileFiltersOpen ? 'block' : 'hidden'} sidebar-scroll lg:sticky lg:top-[88px] lg:col-span-4 lg:block lg:max-h-[calc(100vh-104px)] lg:overflow-y-auto lg:pr-1 xl:col-span-3`}
          >
            <TutorFiltersSidebar
              filters={filters}
              onFilterChange={updateFilter}
              onResetFilters={resetFilters}
              activeFilterCount={activeFilterCount}
              onOpenAddTutor={handleOpenAddTutor}
            />
          </aside>

          <div ref={gridTopRef} className="scroll-mt-24 lg:col-span-8 xl:col-span-9">
            <div className="mb-5 rounded-2xl border border-white/80 bg-white/75 p-4 shadow-[0_8px_28px_rgb(15,23,42,0.04)] ring-1 ring-slate-900/5 backdrop-blur-xl sm:px-5">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-display text-[20px] font-semibold text-slate-900">
                    Our Tutors
                  </h2>
                  <p
                    className="text-[13px] text-slate-600 tabular-nums"
                    aria-live="polite"
                  >
                    Showing <strong className="font-semibold text-slate-900">{startIndex}–{endIndex}</strong> of{' '}
                    <strong className="font-semibold text-slate-900">{filteredTutors.length}</strong>{' '}
                    {filteredTutors.length === 1 ? 'tutor' : 'tutors'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="inline-flex rounded-xl border border-slate-200/80 bg-slate-100/70 p-1">
                    <button
                      type="button"
                      onClick={() => updateFilter('verifiedOnly', false)}
                      className={`h-8 rounded-lg px-3 text-[12px] font-medium transition-all ${
                        !filters.verifiedOnly
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      All
                    </button>
                    <button
                      type="button"
                      onClick={() => updateFilter('verifiedOnly', true)}
                      className={`h-8 rounded-lg px-3 text-[12px] font-medium transition-all ${
                        filters.verifiedOnly
                          ? 'bg-emerald-600 text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      Verified
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => updateFilter('savedOnly', !filters.savedOnly)}
                    aria-pressed={filters.savedOnly}
                    className={`inline-flex h-10 items-center gap-1.5 rounded-xl border px-3 text-[12px] font-medium tabular-nums transition-all ${
                      filters.savedOnly
                        ? 'border-blue-600 bg-blue-600 text-white shadow-xs'
                        : 'border-slate-200/90 bg-white/90 text-slate-700 hover:bg-white'
                    }`}
                  >
                    <Bookmark
                      className={`h-3.5 w-3.5 ${filters.savedOnly ? 'fill-white' : 'text-blue-600'}`}
                      aria-hidden="true"
                    />
                    <span>Saved ({savedIds.length})</span>
                  </button>

                  <div
                    role="group"
                    aria-label="Card layout view"
                    className="hidden rounded-xl border border-slate-200/80 bg-slate-100/70 p-1 sm:inline-flex"
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode('grid')}
                      aria-label="Grid view"
                      aria-pressed={viewMode === 'grid'}
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition-all ${
                        viewMode === 'grid'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-500 hover:text-slate-900'
                      }`}
                    >
                      <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('list')}
                      aria-label="List view"
                      aria-pressed={viewMode === 'list'}
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition-all ${
                        viewMode === 'list'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-500 hover:text-slate-900'
                      }`}
                    >
                      <List className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <label
                      htmlFor="sort-tutors"
                      className="sr-only sm:not-sr-only sm:shrink-0 sm:text-[13px] sm:font-medium sm:text-slate-600"
                    >
                      Sort:
                    </label>
                    <select
                      id="sort-tutors"
                      value={filters.sortBy}
                      onChange={(e) => updateFilter('sortBy', e.target.value)}
                      className="h-10 rounded-xl border border-slate-200/90 bg-white/90 px-3 text-[13px] font-medium text-slate-800 focus:border-blue-600 focus:bg-white focus:outline-none"
                    >
                      {SORT_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {activeChips.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-200/60 pt-3">
                  {activeChips.map((chip) => (
                    <button
                      key={chip.key}
                      type="button"
                      onClick={() => updateFilter(chip.key, chip.resetValue)}
                      className="inline-flex h-7 items-center gap-1.5 rounded-full border border-blue-200/80 bg-blue-50/90 px-2.5 text-[12px] font-medium text-blue-700 transition-colors hover:bg-blue-100"
                    >
                      <span>{chip.label}</span>
                      <X className="h-3 w-3" aria-hidden="true" />
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-[12px] font-medium text-slate-500 hover:text-slate-800"
                  >
                    Clear all
                  </button>
                </div>
              )}
            </div>

            <TutorGrid
              tutors={paginatedTutors}
              onSelectTutor={(tutor) => setSelectedTutor(tutor)}
              onResetFilters={resetFilters}
              savedIds={savedIds}
              onToggleSave={handleToggleSave}
              viewMode={viewMode}
            />

            <div className="mt-6">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </div>
          </div>
        </div>
      </div>

      <TutorDetailModal
        tutor={selectedTutor}
        onClose={() => setSelectedTutor(null)}
      />

      {addTutorOpen && (
        <AddTutorModal
          key={`${addTutorPrefill?.name || ''}-${addTutorPrefill?.email || ''}`}
          isOpen={addTutorOpen}
          onClose={() => setAddTutorOpen(false)}
          onAddTutor={handleAddTutor}
          initialPrefill={addTutorPrefill}
        />
      )}

      <Toast message={toastMessage} onDismiss={() => setToastMessage('')} />
    </main>
  );
}
