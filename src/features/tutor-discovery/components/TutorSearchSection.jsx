import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  GraduationCap,
  Layers,
  MapPin,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Wallet,
} from 'lucide-react';
import Reveal from '@/components/common/Reveal.jsx';
import CustomSelect from '@/components/forms/CustomSelect.jsx';
import { SEARCH_OPTIONS } from '@/data/landingData.js';

const POPULAR_CHIPS = [
  { label: 'Class XI–XII', category: 'Home Tuition', location: '' },
  { label: 'IIT-JEE', category: 'Test Preparations', location: '' },
  { label: 'MED-NEET', category: 'Test Preparations', location: '' },
  { label: 'Delhi NCR', category: '', location: 'Delhi' },
  { label: 'Online / Home', category: 'Online 1-on-1', location: '' },
];

const FEE_OPTIONS = SEARCH_OPTIONS.feeRanges.map((range) => ({
  value: range,
  label: range,
}));

/**
 * Modern hairline-bordered tutor search bar that builds clean query params
 * and navigates to the Tutors directory page.
 *
 * @param {object} props
 * @param {string} props.selectedLocation
 * @param {(location: string) => void} props.onLocationChange
 */
export default function TutorSearchSection({
  selectedLocation,
  onLocationChange,
}) {
  const navigate = useNavigate();
  const [category, setCategory] = useState('');
  const [qualification, setQualification] = useState('');
  const [location, setLocation] = useState(selectedLocation || '');
  const [fee, setFee] = useState('Any Fee');

  useEffect(() => {
    setLocation(selectedLocation || '');
  }, [selectedLocation]);

  const hasActiveFilters = useMemo(
    () => Boolean(category || qualification || location || (fee && fee !== 'Any Fee')),
    [category, qualification, location, fee]
  );

  const navigateToTutors = ({
    nextCategory = category,
    nextQualification = qualification,
    nextLocation = location,
    nextFee = fee,
  } = {}) => {
    const params = new URLSearchParams();
    if (nextLocation) params.set('city', nextLocation);
    if (nextCategory) params.set('category', nextCategory);
    if (nextQualification) params.set('qualification', nextQualification);
    if (nextFee && nextFee !== 'Any Fee') params.set('fee', nextFee);

    const query = params.toString();
    navigate(query ? `/tutors?${query}` : '/tutors');
  };

  const handleTutorSearch = (event) => {
    event.preventDefault();
    navigateToTutors();
  };

  const handlePopularClick = (chip) => {
    const nextCat = chip.category || '';
    const nextLoc = chip.location || '';
    setCategory(nextCat);
    setLocation(nextLoc);
    onLocationChange(nextLoc);
    navigateToTutors({
      nextCategory: nextCat,
      nextLocation: nextLoc,
    });
  };

  const handleReset = () => {
    setCategory('');
    setQualification('');
    setLocation('');
    setFee('Any Fee');
    onLocationChange('');
  };

  return (
    <section
      id="search-tutors"
      className="relative z-30 mx-auto max-w-[1440px] px-3 py-8 sm:px-5 lg:px-8"
    >
      {/* Clean Hairline White Container */}
      <div className="relative overflow-visible rounded-[28px] border border-slate-200/90 bg-white px-5 py-8 shadow-[0_14px_40px_-16px_rgba(15,23,42,0.08)] sm:px-10 sm:py-11">
        {/* Subtle Top Logo-Gradient Accent Rule */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-sky-500/60 to-transparent"
        />

        <Reveal variant="blur-in">
          <div className="mx-auto max-w-2xl text-center">
            {/* Minimalist Eyebrow Pill */}
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border-slate-100/80 bg-slate-50/20 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-slate-700">
              <GraduationCap
                size={15}
                strokeWidth={2}
                className="text-black-600"
                aria-hidden="true"
              />
              <span>Find Your Perfect Tutor</span>
            </div>

            {/* Editorial Heading */}
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Search Verified Tutors{' '}
              <span className="bg-gradient-to-r from-[#0284C7] via-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">
                in Seconds
              </span>
            </h2>

            <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-slate-500 sm:text-base">
              Filter by learning mode, educator qualification, city, and monthly fee range to match with verified mentors.
            </p>
          </div>
        </Reveal>

        {/* Unified Pill Search Dock */}
        <Reveal variant="fade-scale" delay={90} className="relative z-40 mt-8">
          <form onSubmit={handleTutorSearch} className="relative z-30">
            <div className="relative z-30 flex flex-col gap-2 rounded-2xl border border-slate-200/90 bg-slate-50/75 p-2 shadow-[0_4px_20px_-6px_rgba(15,23,42,0.05)] transition-colors focus-within:border-sky-300/80 focus-within:bg-white lg:flex-row lg:items-center lg:gap-0 lg:rounded-full">
              <div className="grid flex-1 grid-cols-1 divide-y divide-slate-200/70 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-slate-200/70">
                <div className="px-1 py-0.5 transition-colors hover:bg-white/80 lg:rounded-l-full">
                  <CustomSelect
                    label="Category"
                    options={SEARCH_OPTIONS.categories}
                    value={category}
                    onChange={setCategory}
                    icon={<Layers size={16} strokeWidth={1.9} className="text-sky-600" aria-hidden="true" />}
                  />
                </div>

                <div className="px-1 py-0.5 transition-colors hover:bg-white/80">
                  <CustomSelect
                    label="Qualification"
                    options={SEARCH_OPTIONS.qualifications}
                    value={qualification}
                    onChange={setQualification}
                    icon={<Award size={16} strokeWidth={1.9} className="text-indigo-600" aria-hidden="true" />}
                  />
                </div>

                <div className="px-1 py-0.5 transition-colors hover:bg-white/80">
                  <CustomSelect
                    label="Location"
                    options={SEARCH_OPTIONS.locations}
                    value={location}
                    onChange={(val) => {
                      setLocation(val);
                      onLocationChange(val);
                    }}
                    icon={<MapPin size={16} strokeWidth={1.9} className="text-violet-600" aria-hidden="true" />}
                  />
                </div>

                <div className="px-1 py-0.5 transition-colors hover:bg-white/80">
                  <CustomSelect
                    label="Fee Range"
                    options={FEE_OPTIONS}
                    value={fee}
                    onChange={setFee}
                    icon={<Wallet size={16} strokeWidth={1.9} className="text-emerald-600" aria-hidden="true" />}
                  />
                </div>
              </div>

              {/* Logo-Matched Gradient Submit Pill */}
              <button
                type="submit"
                className="group inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0284C7] via-[#2563EB] to-[#7C3AED] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-6px_rgba(124,58,237,0.45)] active:scale-[0.98] lg:ml-2 lg:rounded-full"
              >
                <Search size={16} strokeWidth={2.2} aria-hidden="true" />
                <span>Search Tutors</span>
                <ArrowRight
                  size={15}
                  strokeWidth={2.2}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </form>
        </Reveal>

        {/* Popular Quick Filter Pills + Reset */}
        <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="mr-1 inline-flex items-center gap-1.5 font-medium text-slate-500">
            <SlidersHorizontal
              size={13}
              strokeWidth={1.9}
              className="text-slate-400"
              aria-hidden="true"
            />
            <span>Popular:</span>
          </span>

          {POPULAR_CHIPS.map((chip, idx) => {
            const isSelected =
              (chip.category && category === chip.category) ||
              (chip.location && location === chip.location);

            return (
              <button
                key={chip.label}
                type="button"
                onClick={() => handlePopularClick(chip)}
                style={{ animationDelay: `${idx * 50}ms` }}
                className={`animate-pop-in cursor-pointer rounded-full border px-3.5 py-1.5 font-medium transition-all duration-200 hover:-translate-y-0.5 active:scale-95 ${
                  isSelected
                    ? 'border-sky-200 bg-sky-50 text-sky-700 shadow-2xs'
                    : 'border-slate-200/80 bg-slate-50/80 text-slate-600 hover:border-slate-300 hover:bg-white hover:text-slate-900'
                }`}
              >
                {chip.label}
              </button>
            );
          })}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleReset}
              className="ml-1 inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-500 transition-colors hover:border-slate-300 hover:text-slate-800"
            >
              <RotateCcw size={12} strokeWidth={2} aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
