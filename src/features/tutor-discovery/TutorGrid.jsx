import TutorCard from './TutorCard';

export default function TutorGrid({
  tutors,
  onSelectTutor,
  onPayTutor,
  showPay = false,
  onResetFilters,
  savedIds = [],
  onToggleSave,
  compareIds = [],
  onToggleCompare,
  viewMode = 'list',
}) {
  if (!tutors.length) {
    return (
      <div className="rounded-2xl border border-slate-200/80 bg-white px-6 py-14 text-center shadow-xs">
        <h3 className="font-display text-[20px] font-bold text-slate-900">
          No tutors match your selected filters
        </h3>
        <p className="mx-auto mt-2 max-w-md text-[14px] text-slate-600">
          Try clearing your search query or adjusting the class level, subject, zone, or shortlist filter to explore all educators.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-5 inline-flex h-10 items-center justify-center rounded-xl bg-blue-600 px-5 text-[14px] font-semibold text-white transition-colors hover:bg-blue-700"
        >
          Clear All Filters
        </button>
      </div>
    );
  }

  return (
    <div
      className={
        viewMode === 'list'
          ? 'flex flex-col gap-4'
          : 'grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3'
      }
    >
      {tutors.map((tutor) => (
        <TutorCard
          key={tutor.id}
          tutor={tutor}
          onSelectTutor={onSelectTutor}
          onPayTutor={onPayTutor}
          showPay={showPay}
          isSaved={savedIds.includes(tutor.id)}
          onToggleSave={onToggleSave}
          isCompared={compareIds.includes(tutor.id)}
          onToggleCompare={onToggleCompare}
          viewMode={viewMode}
        />
      ))}
    </div>
  );
}