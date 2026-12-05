import { useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Bookmark,
  BookOpen,
  Clock,
  Hourglass,
  MapPin,
  Monitor,
  Star,
} from 'lucide-react';
import { formatINR } from '@/utils/formatCurrency';

function getInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');
}

/**
 * Human-crafted glassmorphic tutor card supporting Grid and compact List layouts,
 * subtle staggered reveal animation, and bookmark shortlisting.
 */
export default function TutorCard({
  tutor,
  onSelectTutor,
  isSaved = false,
  onToggleSave,
  viewMode = 'grid',
  animationIndex = 0,
}) {
  const [imgError, setImgError] = useState(false);
  const isVerified = tutor.status === 'verified';
  const showPhoto = Boolean(tutor.image) && !imgError;
  const delayStyle = { animationDelay: `${Math.min(animationIndex * 30, 240)}ms` };

  if (viewMode === 'list') {
    return (
      <article
        style={delayStyle}
        className="animate-card-reveal group flex flex-col justify-between gap-4 rounded-2xl border border-white/90 bg-white/80 p-4 shadow-[0_6px_24px_rgb(15,23,42,0.04)] ring-1 ring-slate-900/5 backdrop-blur-xl transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/95 hover:shadow-[0_14px_30px_-10px_rgba(37,99,235,0.12)] hover:ring-blue-500/20 sm:flex-row sm:items-center"
      >
        <div className="flex min-w-0 flex-1 items-start gap-4">
          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-slate-100 ring-1 ring-slate-900/5 sm:h-24 sm:w-24">
            {showPhoto ? (
              <img
                src={tutor.image}
                alt={`${tutor.name} — ${tutor.subject} tutor`}
                loading="lazy"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.05]"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-100 to-blue-50 text-[20px] font-bold text-slate-600"
              >
                {getInitials(tutor.name)}
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              {isVerified ? (
                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50/90 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-600/15">
                  <BadgeCheck className="h-3 w-3" aria-hidden="true" />
                  Verified
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-md bg-amber-50/90 px-2 py-0.5 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-600/15">
                  <Hourglass className="h-3 w-3" aria-hidden="true" />
                  Pending
                </span>
              )}

              <span className="inline-flex items-center gap-1 rounded-md bg-slate-100/90 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                <Monitor className="h-3 w-3 text-slate-500" aria-hidden="true" />
                {tutor.mode}
              </span>

              <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-slate-800 tabular-nums">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                {tutor.rating.toFixed(1)}
              </span>
            </div>

            <h3 className="mt-1.5 truncate font-display text-[17px] font-semibold text-slate-900 transition-colors group-hover:text-blue-700">
              {tutor.name}
            </h3>

            <p className="mt-0.5 line-clamp-1 text-[13px] text-slate-600">{tutor.bio}</p>

            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-slate-600 tabular-nums">
              <span className="inline-flex items-center gap-1 font-medium text-slate-800">
                <BookOpen className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                {tutor.subject}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                {tutor.experienceYears} yrs exp
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                {tutor.city} ({tutor.zone})
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3 sm:shrink-0 sm:flex-col sm:items-end sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
          <div className="tabular-nums sm:text-right">
            <p className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
              Monthly Fee
            </p>
            <p className="text-[18px] font-bold text-slate-900">
              {formatINR(tutor.monthlyFeeInr)}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleSave?.(tutor.id)}
              aria-label={isSaved ? `Remove ${tutor.name} from shortlist` : `Save ${tutor.name} to shortlist`}
              aria-pressed={isSaved}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
                isSaved
                  ? 'border-blue-200 bg-blue-50 text-blue-600'
                  : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-blue-600' : ''}`} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onSelectTutor(tutor)}
              className="group/btn inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3.5 text-[13px] font-medium text-white transition-all duration-200 hover:bg-blue-600"
            >
              <span>View Profile</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      style={delayStyle}
      className="animate-card-reveal group flex h-full flex-col justify-between rounded-2xl border border-white/90 bg-white/80 p-3 shadow-[0_6px_24px_rgb(15,23,42,0.04)] ring-1 ring-slate-900/5 backdrop-blur-xl transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-white/95 hover:shadow-[0_18px_36px_-12px_rgba(37,99,235,0.14)] hover:ring-blue-500/20 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div>
        {/* Clean inner-framed portrait */}
        <div className="h-52 w-full overflow-hidden rounded-xl bg-slate-100 ring-1 ring-slate-900/5">
          {showPhoto ? (
            <img
              src={tutor.image}
              alt={`${tutor.name} — ${tutor.subject} tutor`}
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-100 to-blue-50 text-[28px] font-bold text-slate-600"
            >
              {getInitials(tutor.name)}
            </div>
          )}
        </div>

        {/* Details body */}
        <div className="px-2 pt-3.5 pb-3">
          {/* Status + Mode + Rating row */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {isVerified ? (
                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50/90 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-600/15">
                  <BadgeCheck className="h-3 w-3" aria-hidden="true" />
                  Verified
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-md bg-amber-50/90 px-2 py-0.5 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-600/15">
                  <Hourglass className="h-3 w-3" aria-hidden="true" />
                  Pending
                </span>
              )}

              <span className="inline-flex items-center gap-1 rounded-md bg-slate-100/90 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                <Monitor className="h-3 w-3 text-slate-500" aria-hidden="true" />
                {tutor.mode}
              </span>
            </div>

            <div className="inline-flex shrink-0 items-center gap-1 text-[12px] font-semibold text-slate-800 tabular-nums">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
              <span>{tutor.rating.toFixed(1)}</span>
            </div>
          </div>

          <div className="mt-2.5 flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate font-display text-[17px] leading-snug font-semibold text-slate-900 transition-colors group-hover:text-blue-700">
                {tutor.name}
              </h3>
              <p className="mt-0.5 text-[12px] font-medium text-slate-500">
                {tutor.classLevel} • {tutor.profileType}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onToggleSave?.(tutor.id)}
              aria-label={isSaved ? `Remove ${tutor.name} from shortlist` : `Save ${tutor.name} to shortlist`}
              aria-pressed={isSaved}
              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                isSaved
                  ? 'border-blue-200 bg-blue-50 text-blue-600'
                  : 'border-slate-200/80 bg-white/80 text-slate-400 hover:bg-slate-50 hover:text-slate-700'
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-blue-600' : ''}`} aria-hidden="true" />
            </button>
          </div>

          <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-slate-600">
            {tutor.bio}
          </p>

          <dl className="mt-3.5 space-y-1.5 border-t border-slate-100/90 pt-3 text-[13px] text-slate-600 tabular-nums">
            <div className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 shrink-0 text-blue-600" aria-hidden="true" />
              <dt className="sr-only">Experience</dt>
              <dd>{tutor.experienceYears} Years Experience</dd>
            </div>

            <div className="flex items-center gap-2">
              <BookOpen className="h-3.5 w-3.5 shrink-0 text-indigo-600" aria-hidden="true" />
              <dt className="sr-only">Subject</dt>
              <dd className="truncate font-medium text-slate-800">{tutor.subject}</dd>
            </div>

            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
              <dt className="sr-only">City</dt>
              <dd className="truncate">
                {tutor.city} ({tutor.zone})
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Tactile Footer */}
      <div className="mt-1 flex items-center justify-between gap-3 rounded-xl bg-slate-50/90 px-3.5 py-2.5 ring-1 ring-slate-900/5">
        <div className="tabular-nums">
          <p className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
            Monthly Fee
          </p>
          <p className="text-[16px] font-bold text-slate-900">
            {formatINR(tutor.monthlyFeeInr)}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSelectTutor(tutor)}
          className="group/btn inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3.5 text-[13px] font-medium text-white transition-all duration-200 hover:bg-blue-600"
        >
          <span>View Profile</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </button>
      </div>
    </article>
  );
}
