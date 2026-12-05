import { ChevronLeft, ChevronRight } from 'lucide-react';

function buildPageList(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages = [1];

  if (currentPage > 3) {
    pages.push('ellipsis-left');
  }

  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  for (let i = start; i <= end; i += 1) {
    pages.push(i);
  }

  if (currentPage < totalPages - 2) {
    pages.push('ellipsis-right');
  }

  pages.push(totalPages);
  return pages;
}

/**
 * Accessible pagination bar with previous/next controls and smart ellipsis.
 */
export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = buildPageList(currentPage, totalPages);

  return (
    <nav
      aria-label="Tutors pagination"
      className="flex flex-wrap items-center justify-center gap-2 pt-4"
    >
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        className="inline-flex h-10 items-center justify-center gap-1 rounded-xl border border-white/80 bg-white/80 px-3 text-[13px] font-medium text-slate-700 shadow-xs ring-1 ring-slate-900/5 backdrop-blur-md transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        <span>Prev</span>
      </button>

      <div className="flex flex-wrap items-center gap-1.5">
        {pages.map((item) => {
          if (typeof item === 'string') {
            return (
              <span
                key={item}
                aria-hidden="true"
                className="inline-flex h-10 w-8 items-center justify-center text-[13px] text-slate-400"
              >
                ...
              </span>
            );
          }

          const isActive = item === currentPage;
          return (
            <button
              key={item}
              type="button"
              onClick={() => onPageChange(item)}
              aria-current={isActive ? 'page' : undefined}
              aria-label={`Page ${item}`}
              className={`inline-flex h-10 min-w-10 items-center justify-center rounded-xl px-3 text-[13px] font-medium tabular-nums transition-all ${
                isActive
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'border border-white/80 bg-white/80 text-slate-700 ring-1 ring-slate-900/5 backdrop-blur-md hover:bg-white'
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        className="inline-flex h-10 items-center justify-center gap-1 rounded-xl border border-white/80 bg-white/80 px-3 text-[13px] font-medium text-slate-700 shadow-xs ring-1 ring-slate-900/5 backdrop-blur-md transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
      >
        <span>Next</span>
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </nav>
  );
}
