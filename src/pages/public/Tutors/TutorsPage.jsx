import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  GitCompareArrows,
  LayoutGrid,
  List,
  MapPin,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  UserPlus,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { CLASS_OPTIONS, SORT_OPTIONS, TUTORS_DATA } from '@/data/tutorsData';
import TutorFiltersSidebar from '@/features/tutor-discovery/TutorFiltersSidebar';
import TutorGrid from '@/features/tutor-discovery/TutorGrid';
import TutorDetailModal from '@/features/tutor-discovery/TutorDetailModal';
import AddTutorModal from '@/features/tutor-discovery/AddTutorModal';
import PaymentVerificationModal from '@/features/tutor-discovery/PaymentVerificationModal';
import { useTutorDiscovery } from '@/features/tutor-discovery/useTutorDiscovery';
import Pagination from '@/components/ui/Pagination';
import Toast from '@/components/feedback/Toast';
import { formatINR } from '@/utils/formatCurrency';

const QUICK_CITIES = ['Delhi', 'Mumbai', 'Jaipur', 'Chennai', 'Ahmedabad'];

export default function TutorsPage({ enablePayFeature = false }) {
  const [searchParams] = useSearchParams();
  const cityParam = searchParams.get('city') || '';
  const categoryParam = searchParams.get('category') || '';
  const qualificationParam = searchParams.get('qualification') || '';
  const feeParam = searchParams.get('fee') || '';
  const showPayFeature = enablePayFeature;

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
  const [compareIds, setCompareIds] = useState([]);
  const [compareModalOpen, setCompareModalOpen] = useState(false);
  const [addTutorOpen, setAddTutorOpen] = useState(false);
  const [addTutorPrefill, setAddTutorPrefill] = useState(null);
  const [paymentTarget, setPaymentTarget] = useState(null);
  const [viewMode, setViewMode] = useState('list');
  const [toastMessage, setToastMessage] = useState('');
  const gridTopRef = useRef(null);

  useEffect(() => {
    if (cityParam) {
      updateFilter('locationQuery', cityParam);
    }
    if (qualificationParam) {
      updateFilter('qualification', qualificationParam);
    }
    if (feeParam) {
      updateFilter('feeRange', feeParam);
    }
    if (categoryParam === 'Home Tutor' || categoryParam === 'Home Tuition') {
      updateFilter('mode', 'Home Tuition');
    } else if (categoryParam === 'Online 1-on-1') {
      updateFilter('mode', 'Online');
    } else if (categoryParam === 'Test Preparations') {
      updateFilter('classLevel', 'Competitive Exams');
    } else if (categoryParam === 'Language') {
      updateFilter('subject', 'English & Communication');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cityParam, categoryParam, qualificationParam, feeParam]);

  useEffect(() => {
    if (!compareModalOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [compareModalOpen]);

  const comparedTutors = useMemo(
    () => TUTORS_DATA.filter((t) => compareIds.includes(t.id)),
    [compareIds]
  );

  useEffect(() => {
    if (!compareModalOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [compareModalOpen]);

  const comparedTutors = useMemo(
    () => TUTORS_DATA.filter((t) => compareIds.includes(t.id)),
    [compareIds]
  );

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

  const handleToggleCompare = (tutorId) => {
    setCompareIds((prev) => {
      if (prev.includes(tutorId)) {
        return prev.filter((id) => id !== tutorId);
      }
      if (prev.length >= 3) {
        setToastMessage('You can compare up to 3 tutors side-by-side.');
        return prev;
      }
      return [...prev, tutorId];
    });
  };

  const handleSidebarDemo = ({ subject, slot, contact }) => {
    setToastMessage(
      `Free ${subject} demo requested for ${slot}. Our team will confirm on ${contact}.`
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
      label: `City: ${filters.locationQuery.trim()}`,
      resetValue: '',
    },
    filters.mode !== 'All Modes' && {
      key: 'mode',
      label: filters.mode,
      resetValue: 'All Modes',
    },
    filters.qualification && {
      key: 'qualification',
      label: `Qualification: ${filters.qualification}`,
      resetValue: '',
    },
    filters.feeRange && {
      key: 'feeRange',
      label: `Fee: ₹${filters.feeRange}`,
      resetValue: '',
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
    <>
      <main className="animate-page-enter relative min-h-screen overflow-x-clip bg-[#F4F7FC] pb-24">
        {/* =====================================================================
            HERO SECTION
        ====================================================================== */}
        <section className="relative isolate overflow-hidden bg-[#F5F7FF] pt-10 pb-0 sm:pt-14">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="tutor-glow absolute -top-32 right-[5%] h-[420px] w-[420px] rounded-full bg-blue-300/30 blur-[100px]" />
            <div className="tutor-drift absolute top-40 -left-32 h-[360px] w-[360px] rounded-full bg-violet-300/25 blur-[100px]" />
            <div className="tutor-float absolute right-[38%] bottom-10 h-52 w-52 rounded-full bg-cyan-200/30 blur-[80px]" />
            <div className="absolute inset-0 opacity-[0.22] [background-image:radial-gradient(#8296c5_1px,transparent_1px)] [background-size:28px_28px]" />
          </div>

          <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-8">
              {/* Left content */}
              <div className="tutor-reveal relative z-10 max-w-2xl">
                <h1 className="font-display text-[39px] leading-[1.13] font-extrabold tracking-tight text-slate-950 sm:text-[54px] lg:text-[60px]">
                  The right tutor can
                  <br />
                  change the way
                  <br />
                  you{' '}
                  <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
                    learn.
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-[15px] leading-7 text-slate-600 sm:text-[17px]">
                  Discover trusted home tutors, online educators and coaching
                  institutes. Find the right learning partner for every goal.
                </p>

                {/* Trust indicators */}
                <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-[13px] font-medium text-slate-700">
                  <span className="inline-flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-blue-600" />
                    Verified profiles
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Wallet className="h-4 w-4 text-emerald-600" />
                    Transparent fees
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Users className="h-4 w-4 text-violet-600" />
                    Personal attention
                  </span>
                </div>

                {/* Tutor count and process link */}
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <div className="rounded-2xl border border-white bg-white/85 px-5 py-3 shadow-sm backdrop-blur">
                    <p className="font-display text-2xl font-extrabold text-slate-900">
                      {totalTutorCount}+
                    </p>
                    <p className="text-[11px] font-medium text-slate-500">
                      Educators listed
                    </p>
                  </div>

                  <Link
                    to="/tutor-process"
                    className="group inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3.5 text-[13px] font-semibold text-white shadow-lg shadow-slate-900/15 transition-all hover:-translate-y-1 hover:bg-blue-700"
                  >
                    How verification works
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              {/* Right image composition */}
              <div className="tutor-reveal-delay relative mx-auto w-full max-w-[560px]">
                <div className="relative min-h-[420px] sm:min-h-[500px]">
                  {/* Main tutor image */}
                  <div className="absolute top-5 right-2 h-[310px] w-[75%] overflow-hidden rounded-[30px] border-[6px] border-white shadow-2xl shadow-blue-950/10 sm:right-5 sm:h-[390px]">
                    <img
                      src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=85"
                      alt="Teacher guiding students in a classroom"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />
                    <div className="absolute right-5 bottom-5 left-5 text-white">
                      <p className="text-[11px] font-semibold tracking-[0.18em] text-white/75 uppercase">
                        Learning starts here
                      </p>
                      <p className="mt-1 font-display text-xl font-bold sm:text-2xl">
                        Learn with confidence.
                      </p>
                    </div>
                  </div>

                  {/* Secondary image */}
                  <div className="absolute bottom-5 left-0 h-[175px] w-[48%] overflow-hidden rounded-[24px] border-[6px] border-white shadow-xl sm:bottom-4 sm:h-[210px]">
                    <img
                      src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=700&q=85"
                      alt="Students learning together in a classroom"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Small floating image */}
                  <div className="tutor-float absolute top-0 left-0 z-10 h-[112px] w-[125px] overflow-hidden rounded-2xl border-4 border-white shadow-xl sm:h-[140px] sm:w-[155px]">
                    <img
                      src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=500&q=85"
                      alt="Study materials and notebook"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Floating info card */}
                  <div className="tutor-float absolute right-0 bottom-1 z-20 rounded-2xl border border-white/80 bg-white/95 p-3.5 shadow-xl shadow-slate-900/10 backdrop-blur sm:right-1 sm:p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                        <ShieldCheck className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-[12px] font-bold text-slate-900">
                          Trusted learning
                        </p>
                        <p className="mt-0.5 text-[10px] text-slate-500">
                          Verification process
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Decorative floating shapes */}
                  <div className="tutor-glow absolute top-[35%] -right-5 -z-10 h-24 w-24 rounded-full bg-blue-400/25 blur-2xl" />
                  <div className="absolute bottom-10 left-[44%] -z-10 h-16 w-16 rotate-12 rounded-2xl border border-blue-300/50" />
                </div>
              </div>
            </div>

            {/* Quick city filters */}
            <div className="relative mt-10 border-t border-blue-100/80 py-6">
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <span className="mr-1 inline-flex items-center gap-1.5 text-[12px] font-semibold text-slate-500">
                  <MapPin className="h-3.5 w-3.5 text-blue-600" />
                  Explore by city
                </span>

                {QUICK_CITIES.map((city) => {
                  const active =
                    filters.locationQuery.toLowerCase() === city.toLowerCase();

                  return (
                    <button
                      key={city}
                      type="button"
                      onClick={() => updateFilter('locationQuery', active ? '' : city)}
                      className={`rounded-lg border px-4 py-2 text-[12px] font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
                        active
                          ? 'border-blue-600 bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                          : 'border-slate-200 bg-white/85 text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700'
                      }`}
                    >
                      {city}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Class selection */}
            <div className="relative border-t border-blue-100/80">
              <div
                role="tablist"
                aria-label="Filter by class or track"
                className="no-scrollbar flex flex-wrap items-center justify-center gap-x-2"
              >
                {CLASS_OPTIONS.map((level) => {
                  const isSelected = filters.classLevel === level;

                  return (
                    <button
                      key={level}
                      role="tab"
                      aria-selected={isSelected}
                      type="button"
                      onClick={() => updateFilter('classLevel', level)}
                      className={`relative px-4 py-4 text-[12px] font-semibold transition-colors sm:text-[13px] ${
                        isSelected
                          ? 'text-blue-700'
                          : 'text-slate-500 hover:text-slate-900'
                      }`}
                    >
                      {level}
                      {isSelected && (
                        <span className="absolute right-3 bottom-0 left-3 h-[3px] bg-blue-600" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            MAIN DIRECTORY
        ====================================================================== */}
        <div className="relative mx-auto max-w-[1440px] px-4 pt-7 sm:px-6 lg:px-8">
          {/* Mobile Filter & Registration Bar */}
          <div className="mb-5 flex items-center justify-between gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              aria-expanded={mobileFiltersOpen}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-[14px] font-semibold text-slate-800 shadow-xs"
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
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-slate-900 px-4 text-[14px] font-semibold text-white shadow-xs"
            >
              <UserPlus className="h-4 w-4" aria-hidden="true" />
              <span>Add Tutor</span>
            </button>
          </div>

          <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
            {/* Left Sticky Sidebar */}
            <aside
              aria-label="Tutor filters and registration"
              className={`${mobileFiltersOpen ? 'block' : 'hidden'} lg:sticky lg:top-[84px] lg:col-span-4 lg:block lg:max-h-[calc(100vh-100px)] lg:overflow-y-auto lg:pr-1 xl:col-span-3`}
            >
              <TutorFiltersSidebar
                filters={filters}
                onFilterChange={updateFilter}
                onResetFilters={resetFilters}
                activeFilterCount={activeFilterCount}
                onOpenAddTutor={handleOpenAddTutor}
                onBookDemo={handleSidebarDemo}
              />
            </aside>

            {/* Right Directory Column */}
            <div ref={gridTopRef} className="scroll-mt-24 lg:col-span-8 xl:col-span-9">
              {/* Results Toolbar */}
              <div className="mb-6 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_2px_12px_rgb(15,23,42,0.03)] sm:px-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h2 className="font-display text-[21px] font-bold text-slate-900">
                        Available Educators
                      </h2>
                      <span className="rounded-lg bg-blue-50 px-2.5 py-0.5 text-[12px] font-bold text-blue-700 tabular-nums">
                        {filteredTutors.length}
                      </span>
                    </div>
                    <p
                      className="mt-0.5 text-[13px] text-slate-600 tabular-nums"
                      aria-live="polite"
                    >
                      Showing <strong className="font-semibold text-slate-900">{startIndex}–{endIndex}</strong> of{' '}
                      <strong className="font-semibold text-slate-900">{filteredTutors.length}</strong>{' '}
                      {filteredTutors.length === 1 ? 'educator' : 'educators'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100/80 p-1">
                      <button
                        type="button"
                        onClick={() => updateFilter('verifiedOnly', false)}
                        className={`h-8 rounded-lg px-3.5 text-[12px] font-semibold transition-all ${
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
                        className={`h-8 rounded-lg px-3.5 text-[12px] font-semibold transition-all ${
                          filters.verifiedOnly
                            ? 'bg-emerald-600 text-white shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        Verified
                      </button>
                    </div>

                    {compareIds.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setCompareModalOpen(true)}
                        className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-indigo-600 bg-indigo-600 px-3.5 text-[12px] font-semibold text-white shadow-xs transition-colors hover:bg-indigo-700"
                      >
                        <GitCompareArrows className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Compare ({compareIds.length})</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => updateFilter('savedOnly', !filters.savedOnly)}
                      aria-pressed={filters.savedOnly}
                      className={`inline-flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[12px] font-semibold tabular-nums transition-all ${
                        filters.savedOnly
                          ? 'border-blue-600 bg-blue-600 text-white shadow-xs'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-700'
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
                      className="hidden rounded-xl border border-slate-200 bg-slate-100/80 p-1 sm:inline-flex"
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
                        className="h-10 rounded-xl border border-slate-200 bg-white px-3 text-[13px] font-semibold text-slate-800 focus:border-blue-600 focus:outline-none"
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

                {/* Active Filter Chips */}
                {activeChips.length > 0 && (
                  <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3.5">
                    {activeChips.map((chip) => (
                      <button
                        key={chip.key}
                        type="button"
                        onClick={() => updateFilter(chip.key, chip.resetValue)}
                        className="inline-flex h-7 items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 text-[12px] font-medium text-blue-700 transition-colors hover:bg-blue-100"
                      >
                        <span>{chip.label}</span>
                        <X className="h-3 w-3" aria-hidden="true" />
                      </button>
                    ))}

                    <button
                      type="button"
                      onClick={resetFilters}
                      className="ml-1 text-[12px] font-semibold text-slate-500 hover:text-slate-900"
                    >
                      Clear all
                    </button>
                  </div>
                )}
              </div>

              <TutorGrid
                tutors={paginatedTutors}
                onSelectTutor={(tutor) => setSelectedTutor(tutor)}
                onPayTutor={(payload) => setPaymentTarget(payload)}
                showPay={showPayFeature}
                onResetFilters={resetFilters}
                savedIds={savedIds}
                onToggleSave={handleToggleSave}
                compareIds={compareIds}
                onToggleCompare={handleToggleCompare}
                viewMode={viewMode}
              />

              <div className="mt-8">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* =====================================================================
          MODALS & FEEDBACK (Rendered outside <main> so fixed centering works)
      ====================================================================== */}
      {compareModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Compare selected tutors"
          onClick={() => setCompareModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="my-auto max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-display text-[18px] font-bold text-slate-900">
                  Side-by-Side Educator Comparison
                </h3>
                <p className="text-[12px] text-slate-500">
                  Comparing {comparedTutors.length} selected {comparedTutors.length === 1 ? 'tutor' : 'tutors'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCompareIds([]);
                    setCompareModalOpen(false);
                  }}
                  className="text-[12px] font-semibold text-slate-500 hover:text-slate-900"
                >
                  Clear All
                </button>
                <button
                  type="button"
                  onClick={() => setCompareModalOpen(false)}
                  aria-label="Close comparison"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-[13px]">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-500">
                    <th className="py-2.5 pr-4 font-semibold">Criteria</th>
                    {comparedTutors.map((t) => (
                      <th key={t.id} className="min-w-[160px] py-2.5 px-3 font-bold text-slate-900">
                        {t.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="py-2.5 pr-4 font-medium text-slate-500">Subject</td>
                    {comparedTutors.map((t) => (
                      <td key={t.id} className="px-3 py-2.5 font-semibold text-blue-600">{t.subject}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-medium text-slate-500">Monthly Fee</td>
                    {comparedTutors.map((t) => (
                      <td key={t.id} className="px-3 py-2.5 font-bold text-slate-900 tabular-nums">
                        {formatINR(t.monthlyFeeInr)}/mo
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-medium text-slate-500">Experience</td>
                    {comparedTutors.map((t) => (
                      <td key={t.id} className="px-3 py-2.5 tabular-nums">{t.experienceYears} years</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-medium text-slate-500">Rating</td>
                    {comparedTutors.map((t) => (
                      <td key={t.id} className="px-3 py-2.5 tabular-nums">
                        <span className="inline-flex items-center gap-1 font-semibold">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          {t.rating.toFixed(1)} ({t.reviewCount})
                        </span>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4 font-medium text-slate-500">Mode & City</td>
                    {comparedTutors.map((t) => (
                      <td key={t.id} className="px-3 py-2.5">{t.mode} · {t.city}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-slate-500">Action</td>
                    {comparedTutors.map((t) => (
                      <td key={t.id} className="px-3 py-3">
                        <button
                          type="button"
                          onClick={() => {
                            setCompareModalOpen(false);
                            setSelectedTutor(t);
                          }}
                          className="inline-flex h-8 items-center gap-1 rounded-lg bg-slate-900 px-3 text-[12px] font-semibold text-white hover:bg-blue-700"
                        >
                          <span>Profile</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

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

      {showPayFeature && paymentTarget && (
        <PaymentVerificationModal
          key={`${paymentTarget.tutor.id}-${paymentTarget.amount}-${paymentTarget.subject}`}
          payment={paymentTarget}
          onClose={() => setPaymentTarget(null)}
          onSuccess={({ tutor, amount }) => {
            setToastMessage(
              `Payment of ${formatINR(amount)} to ${tutor.name} verified successfully.`
            );
          }}
        />
      )}

      <Toast message={toastMessage} onDismiss={() => setToastMessage('')} />
    </>
  );
}