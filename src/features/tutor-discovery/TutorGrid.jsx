import TutorCard from './TutorCard';

/**
 * Responsive tutor list supporting Grid and List display modes with clean empty-state handling.
 */
export default function TutorGrid({
  tutors,
  onSelectTutor,
  onResetFilters,
  savedIds = [],
  onToggleSave,
  viewMode = 'grid',
}) {
  if (!tutors.length) {
    return (
      <div className="rounded-2xl border border-white/80 bg-white/75 px-6 py-12 text-center shadow-xs ring-1 ring-slate-900/5 backdrop-blur-xl">
        <h3 className="font-display text-[20px] font-semibold text-slate-900">
          No tutors match your selected filters
        </h3>
        <p className="mx-auto mt-2 max-w-md text-[14px] text-slate-600">
          Try clearing your search query or adjusting the class level, subject, zone, or shortlist filter to explore all educators.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-5 inline-flex h-10 items-center justify-center rounded-lg bg-blue-600 px-5 text-[14px] font-medium text-white transition-colors hover:bg-blue-700"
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
      {tutors.map((tutor, index) => (
        <TutorCard
          key={tutor.id}
          tutor={tutor}
          onSelectTutor={onSelectTutor}
          isSaved={savedIds.includes(tutor.id)}
          onToggleSave={onToggleSave}
          viewMode={viewMode}
          animationIndex={index}
        />
      ))}
    </div>
  );
}
