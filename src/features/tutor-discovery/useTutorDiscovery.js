import { useMemo, useState } from 'react';

const SAVED_STORAGE_KEY = 'feeflex_saved_tutors';

const INITIAL_FILTERS = {
  searchQuery: '',
  profileType: 'All Profiles',
  classLevel: 'All Classes',
  subject: 'All Subjects',
  zone: 'All Zones',
  locationQuery: '',
  mode: 'All Modes',
  qualification: '',
  feeRange: '',
  verifiedOnly: false,
  savedOnly: false,
  sortBy: 'featured',
};

const LOCATION_ALIASES = {
  bangalore: ['bangalore', 'bengaluru'],
  bengaluru: ['bengaluru', 'bangalore'],
  belgaon: ['belgaon', 'belagavi'],
  belagavi: ['belagavi', 'belgaon'],
  hubli: ['hubli', 'hubballi'],
  hubballi: ['hubballi', 'hubli'],
  'north delhi': ['north delhi', 'delhi'],
};

function matchesLocation(tutor, normalizedLocation) {
  if (!normalizedLocation || normalizedLocation === 'india') return true;
  const locationText = `${tutor.city || ''} ${tutor.zone || ''}`.toLowerCase();
  const candidates = LOCATION_ALIASES[normalizedLocation] || [normalizedLocation];
  return candidates.some((term) => locationText.includes(term));
}

function matchesFeeRange(fee, feeRange) {
  if (!feeRange) return true;
  const amount = Number(fee) || 0;
  switch (feeRange) {
    case '0-500':
      return amount >= 0 && amount <= 500;
    case '501-1000':
      return amount >= 501 && amount <= 1000;
    case '1001-2000':
      return amount >= 1001 && amount <= 2000;
    case '2001-5000':
      return amount >= 2001 && amount <= 5000;
    case '5001-10000':
      return amount >= 5001 && amount <= 10000;
    case '10001+':
      return amount >= 10001;
    default:
      return true;
  }
}

function matchesQualification(tutor, qualification) {
  if (!qualification) return true;
  const norm = qualification.toLowerCase().replace(/\./g, '').trim();
  const text = [tutor.qualification, tutor.bio, tutor.subject, tutor.category]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()
    .replace(/\./g, '');
  if (text.includes(norm)) return true;

  if (['btech', 'mtech', 'mca'].includes(norm)) {
    return /computer|software|cloud|data|cyber|qa|database|tech|engineering/.test(text);
  }
  if (['bcom', 'mcom', 'mba'].includes(norm)) {
    return /commerce|accounts|economics|business|finance/.test(text);
  }
  if (['bsc', 'msc'].includes(norm)) {
    return /math|physics|chemistry|science|biology|data/.test(text);
  }
  if (['ba', 'ma'].includes(norm)) {
    return /english|communication|history|language|humanities/.test(text);
  }
  if (norm === 'bed') {
    return /class|school|cbse|icse|tuition|mentor/.test(text);
  }
  return false;
}

const PAGE_SIZE = 12;

function loadSavedIds() {
  try {
    const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function useTutorDiscovery(initialTutors = []) {
  const [customTutors, setCustomTutors] = useState([]);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [currentPage, setCurrentPage] = useState(1);
  const [savedIds, setSavedIds] = useState(loadSavedIds);

  const allTutors = useMemo(
    () => [...customTutors, ...initialTutors],
    [customTutors, initialTutors]
  );

  const addTutor = (newTutor) => {
    setCustomTutors((prev) => [newTutor, ...prev]);
    setCurrentPage(1);
  };

  const toggleSaved = (tutorId) => {
    setSavedIds((prev) => {
      const next = prev.includes(tutorId)
        ? prev.filter((id) => id !== tutorId)
        : [...prev, tutorId];
      try {
        window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors in private mode
      }
      return next;
    });
  };

  const updateFilter = (field, value) => {
    setFilters((prev) => ({
      ...prev,
      [field]: value,
    }));
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setFilters(INITIAL_FILTERS);
    setCurrentPage(1);
  };

  const filteredTutors = useMemo(() => {
    const normalizedQuery = filters.searchQuery.trim().toLowerCase();
    const normalizedLocation = filters.locationQuery.trim().toLowerCase();

    const matched = allTutors.filter((tutor) => {
      if (filters.savedOnly && !savedIds.includes(tutor.id)) {
        return false;
      }

      if (
        filters.profileType !== 'All Profiles' &&
        tutor.profileType !== filters.profileType
      ) {
        return false;
      }

      if (
        filters.classLevel !== 'All Classes' &&
        tutor.classLevel !== filters.classLevel
      ) {
        return false;
      }

      if (
        filters.subject !== 'All Subjects' &&
        tutor.category !== filters.subject &&
        tutor.subject !== filters.subject
      ) {
        return false;
      }

      if (filters.zone !== 'All Zones' && tutor.zone !== filters.zone) {
        return false;
      }

      if (
        filters.mode !== 'All Modes' &&
        tutor.mode !== filters.mode &&
        !(
          (filters.mode === 'Online' || filters.mode === 'Home Tuition') &&
          tutor.mode === 'Hybrid (Online & Home)'
        )
      ) {
        return false;
      }

      if (filters.verifiedOnly && tutor.status !== 'verified') {
        return false;
      }

      if (!matchesLocation(tutor, normalizedLocation)) {
        return false;
      }

      if (!matchesQualification(tutor, filters.qualification)) {
        return false;
      }

      if (!matchesFeeRange(tutor.monthlyFeeInr, filters.feeRange)) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      const searchableText = [
        tutor.name,
        tutor.subject,
        tutor.category,
        tutor.classLevel,
        tutor.city,
        tutor.zone,
        tutor.bio,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return searchableText.includes(normalizedQuery);
    });

    const sorted = [...matched];
    switch (filters.sortBy) {
      case 'rating_desc':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'experience_desc':
        sorted.sort((a, b) => b.experienceYears - a.experienceYears);
        break;
      case 'fee_asc':
        sorted.sort((a, b) => a.monthlyFeeInr - b.monthlyFeeInr);
        break;
      case 'fee_desc':
        sorted.sort((a, b) => b.monthlyFeeInr - a.monthlyFeeInr);
        break;
      default:
        break;
    }

    return sorted;
  }, [allTutors, filters, savedIds]);

  const totalPages = Math.max(1, Math.ceil(filteredTutors.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedTutors = useMemo(() => {
    const startIdx = (safePage - 1) * PAGE_SIZE;
    return filteredTutors.slice(startIdx, startIdx + PAGE_SIZE);
  }, [filteredTutors, safePage]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.searchQuery.trim()) count += 1;
    if (filters.profileType !== 'All Profiles') count += 1;
    if (filters.classLevel !== 'All Classes') count += 1;
    if (filters.subject !== 'All Subjects') count += 1;
    if (filters.zone !== 'All Zones') count += 1;
    if (filters.locationQuery.trim()) count += 1;
    if (filters.mode !== 'All Modes') count += 1;
    if (filters.qualification) count += 1;
    if (filters.feeRange) count += 1;
    if (filters.verifiedOnly) count += 1;
    if (filters.savedOnly) count += 1;
    return count;
  }, [filters]);

  return {
    totalTutorCount: allTutors.length,
    filters,
    updateFilter,
    resetFilters,
    filteredTutors,
    paginatedTutors,
    currentPage: safePage,
    totalPages,
    pageSize: PAGE_SIZE,
    setCurrentPage,
    activeFilterCount,
    addTutor,
    savedIds,
    toggleSaved,
  };
}
