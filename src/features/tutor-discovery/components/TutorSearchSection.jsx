import { useEffect, useState } from 'react';
import {
  Award,
  GraduationCap,
  Layers,
  MapPin,
  Search,
  SlidersHorizontal,
  Wallet,
} from 'lucide-react';
import Reveal from '@/components/common/Reveal.jsx';
import CustomSelect from '@/components/forms/CustomSelect.jsx';
import { SAMPLE_TUTORS, SEARCH_OPTIONS } from '@/data/landingData.js';

const POPULAR_CHIPS = [
  { label: 'Class XI-XII', category: 'Home Tuition', location: '' },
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
 * Unified pill-bar tutor search section with custom styled dropdowns and instant match drawer.
 *
 * @param {object} props
 * @param {string} props.selectedLocation
 * @param {(location: string) => void} props.onLocationChange
 * @param {(subject?: string) => void} props.onOpenEnquiryModal
 * @param {(message: string) => void} props.onShowToast
 */
export default function TutorSearchSection({
  selectedLocation,
  onLocationChange,
  onOpenEnquiryModal,
  onShowToast,
}) {
  const [category, setCategory] = useState('');
  const [qualification, setQualification] = useState('');
  const [location, setLocation] = useState(selectedLocation || '');
  const [fee, setFee] = useState('Any Fee');
  const [results, setResults] = useState(null);
  const [summaryText, setSummaryText] = useState('');

  useEffect(() => {
    setLocation(selectedLocation || '');
  }, [selectedLocation]);

  const runSearch = (nextCategory, nextLocation, nextFee) => {
    const catLabel = nextCategory || 'All Categories';
    const filtered = SAMPLE_TUTORS.filter((t) => !nextLocation || t.location === nextLocation);
    const displayList = filtered.length > 0 ? filtered : SAMPLE_TUTORS.slice(0, 3);

    setSummaryText(
      `Verified Tutors for ${catLabel}${nextLocation ? ` in ${nextLocation}` : ''} (${nextFee})`
    );
    setResults(displayList);
    onShowToast(`Found ${displayList.length} verified tutors matching your preferences!`);
  };

  const handleTutorSearch = (event) => {
    event.preventDefault();
    runSearch(category, location, fee);
  };

  const handlePopularClick = (chip) => {
    const nextCat = chip.category || category;
    const nextLoc = chip.location || '';
    setCategory(nextCat);
    setLocation(nextLoc);
    onLocationChange(nextLoc);
    runSearch(nextCat || chip.label, nextLoc, fee);
  };

  return (
    <section id="search-tutors" className="relative z-30 py-8 px-3 sm:px-5 max-w-[1440px] mx-auto">
      <div className="glass-card-elevated rounded-3xl p-6 sm:p-10 text-center">
        <Reveal variant="blur-in">
          {/* Top Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/65 backdrop-blur-md border border-white/85 text-slate-700 text-xs sm:text-sm font-semibold mb-4 shadow-2xs">
            <GraduationCap size={16} strokeWidth={1.8} className="text-[#012954]" aria-hidden="true" />
            <span>Find Your Perfect Tutor</span>
          </div>

          {/* Heading & Subtitle */}
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight mb-2.5 bg-gradient-to-r from-slate-900 via-[#012954] to-slate-900 bg-clip-text text-transparent animate-text-shimmer">
            Search Verified Tutors in Seconds
          </h2>
          <p className="text-slate-500 text-sm sm:text-base max-w-xl mx-auto mb-8">
            Choose your qualification, location and fee range to discover the right tutor.
          </p>
        </Reveal>

        {/* Unified Horizontal Pill Search Bar */}
        <Reveal variant="fade-scale" delay={90}>
          <form onSubmit={handleTutorSearch} className="relative z-30">
          <div className="glass-card relative z-30 rounded-2xl lg:rounded-full p-2 flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-0 text-left">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 flex-1 divide-y sm:divide-y-0 lg:divide-x lg:divide-slate-200/60">
              <CustomSelect
                label="Category"
                options={SEARCH_OPTIONS.categories}
                value={category}
                onChange={setCategory}
                icon={<Layers size={16} strokeWidth={1.8} aria-hidden="true" />}
              />

              <CustomSelect
                label="Qualification"
                options={SEARCH_OPTIONS.qualifications}
                value={qualification}
                onChange={setQualification}
                icon={<Award size={16} strokeWidth={1.8} aria-hidden="true" />}
              />

              <CustomSelect
                label="Location"
                options={SEARCH_OPTIONS.locations}
                value={location}
                onChange={(val) => {
                  setLocation(val);
                  onLocationChange(val);
                }}
                icon={<MapPin size={16} strokeWidth={1.8} aria-hidden="true" />}
              />

              <CustomSelect
                label="Fee Range"
                options={FEE_OPTIONS}
                value={fee}
                onChange={setFee}
                icon={<Wallet size={16} strokeWidth={1.8} aria-hidden="true" />}
              />
            </div>

            {/* Submit Pill Button */}
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 lg:ml-2 rounded-xl lg:rounded-full bg-[#012954] hover:bg-[#023870] text-white font-semibold text-sm shrink-0 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] cursor-pointer"
            >
              <Search size={16} strokeWidth={2} aria-hidden="true" />
              <span>Search Tutors</span>
            </button>
          </div>
          </form>
        </Reveal>

        {/* Popular Quick Filter Pills */}
        <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 text-slate-500 font-medium mr-1">
            <SlidersHorizontal size={13} strokeWidth={1.8} className="text-slate-400" aria-hidden="true" />
            <span>Popular:</span>
          </span>
          {POPULAR_CHIPS.map((chip, idx) => (
            <button
              key={chip.label}
              type="button"
              onClick={() => handlePopularClick(chip)}
              style={{ animationDelay: `${idx * 60}ms` }}
              className="animate-pop-in px-3.5 py-1.5 rounded-full bg-white/60 hover:bg-[#012954]/10 backdrop-blur-md text-slate-700 hover:text-[#012954] border border-white/85 shadow-2xs font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm active:scale-95 cursor-pointer"
            >
              {chip.label}
            </button>
          ))}
        </div>

        {/* Interactive Search Results Drawer */}
        {results && (
          <div className="mt-8 pt-8 border-t border-slate-200/80 text-left animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#012954]">
                  Instant Match Results
                </span>
                <h3 className="font-display text-lg font-bold text-slate-900">{summaryText}</h3>
              </div>
              <button
                type="button"
                onClick={() => setResults(null)}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 self-start sm:self-auto cursor-pointer"
              >
                Clear Results ✕
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {results.map((t, idx) => (
                <div
                  key={t.name}
                  style={{ animationDelay: `${idx * 75}ms` }}
                  className="animate-pop-in glass-card glass-card-hover p-4 rounded-2xl flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-bold text-[#012954]">{t.location}</span>
                      <span className="text-xs font-bold text-amber-500">★ {t.rating}</span>
                    </div>
                    <h4 className="font-display font-bold text-base text-slate-900">{t.name}</h4>
                    <p className="text-xs text-slate-600 mt-0.5">{t.subject}</p>
                    <p className="text-[11px] text-slate-400 mt-1">
                      {t.qual} • {t.fee}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenEnquiryModal(`${t.subject} with ${t.name}`)}
                    className="mt-4 w-full py-2 rounded-xl bg-[#012954]/10 hover:bg-[#012954] text-[#012954] hover:text-white text-xs font-semibold transition-all cursor-pointer"
                  >
                    Book Free Demo
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
