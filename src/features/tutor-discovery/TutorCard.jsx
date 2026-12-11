import { useState } from 'react';
import {
  ArrowUpRight,
  BadgeCheck,
  Bookmark,
  Check,
  Clock,
  GitCompareArrows,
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

export default function TutorCard({
  tutor,
  onSelectTutor,
  onPayTutor,
  showPay = false,
  isSaved = false,
  onToggleSave,
  isCompared = false,
  onToggleCompare,
  viewMode = 'list',
}) {
  const [imgError, setImgError] = useState(false);
  const subjectOptions = [tutor.subject, tutor.category].filter(
    (item, idx, arr) => Boolean(item) && arr.indexOf(item) === idx
  );
  const [selectedSubject, setSelectedSubject] = useState(subjectOptions[0] || '');
  const [payAmount, setPayAmount] = useState(String(tutor.monthlyFeeInr || ''));
  const isVerified = tutor.status === 'verified';
  const showPhoto = Boolean(tutor.image) && !imgError;

  const handlePayClick = () => {
    const parsedAmount = Number(payAmount);
    const finalAmount =
      Number.isFinite(parsedAmount) && parsedAmount > 0
        ? parsedAmount
        : tutor.monthlyFeeInr;
    onPayTutor?.({
      tutor,
      subject: selectedSubject || tutor.subject,
      amount: finalAmount,
    });
  };

  if (viewMode === 'list') {
    return (
      <article className="group flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_2px_10px_rgb(15,23,42,0.03)] transition-all duration-200 hover:border-slate-300 hover:shadow-[0_12px_28px_-12px_rgba(15,23,42,0.12)] sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 items-start gap-4">
          <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100">
            {showPhoto ? (
              <img
                src={tutor.image}
                alt={`${tutor.name} — ${tutor.subject} tutor`}
                loading="lazy"
                decoding="async"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex h-full w-full items-center justify-center bg-slate-100 text-[20px] font-bold text-slate-600"
              >
                {getInitials(tutor.name)}
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              {isVerified ? (
                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                  <BadgeCheck className="h-3 w-3" aria-hidden="true" />
                  Verified
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700">
                  <Hourglass className="h-3 w-3" aria-hidden="true" />
                  Pending
                </span>
              )}

              <span className="inline-flex items-center gap-1 text-[12px] font-bold text-slate-800 tabular-nums">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                {tutor.rating.toFixed(1)}
                <span className="font-normal text-slate-400">({tutor.reviewCount})</span>
              </span>

              <span className="text-slate-300">•</span>

              <span className="text-[12px] font-medium text-blue-700">{tutor.subject}</span>

              {showPay && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                  <Check className="h-3 w-3" aria-hidden="true" />
                  Payments Online
                </span>
              )}
            </div>

            <h3 className="mt-1 truncate font-display text-[17px] font-bold text-slate-900 transition-colors group-hover:text-blue-600">
              {tutor.name}
            </h3>

            <p className="mt-0.5 line-clamp-1 text-[13px] text-slate-600">{tutor.bio}</p>

            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-slate-500 tabular-nums">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                {tutor.experienceYears} yrs exp
              </span>
              <span className="inline-flex items-center gap-1">
                <Monitor className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                {tutor.mode}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                {tutor.city}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-stretch justify-between gap-3 border-t border-slate-100 pt-3 sm:shrink-0 sm:items-end sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5">
          {/* Inline Enter Amount & Subject + Pay Now (shown when navigating via Search Tutors) */}
          {showPay && (
            <div className="rounded-xl border border-slate-200/90 bg-slate-50/75 p-2.5">
              <p className="mb-1.5 text-[10px] font-bold tracking-wider text-[#2E74B5] uppercase">
                ₹ Enter Amount &amp; Subject
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                <select
                  aria-label={`Select subject for ${tutor.name}`}
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="h-9 max-w-[155px] rounded-md border border-slate-300 bg-white px-2 text-xs font-medium text-slate-800 focus:border-[#012954] focus:outline-none"
                >
                  {subjectOptions.map((subj) => (
                    <option key={subj} value={subj}>
                      {subj}
                    </option>
                  ))}
                </select>

                <div className="relative flex items-center">
                  <span className="pointer-events-none pl-1.5 text-xs font-semibold text-slate-500">
                    ₹
                  </span>
                  <input
                    type="number"
                    min="1"
                    aria-label={`Payment amount for ${tutor.name}`}
                    value={payAmount}
                    onChange={(e) => setPayAmount(e.target.value)}
                    className="ml-1 h-9 w-24 rounded-md border border-slate-300 bg-white px-2 text-xs font-semibold text-slate-900 tabular-nums focus:border-[#012954] focus:outline-none"
                  />
                </div>

                <button
                  type="button"
                  onClick={handlePayClick}
                  className="inline-flex h-9 items-center justify-center rounded-md bg-gradient-to-r from-purple-600 to-blue-500 px-3.5 text-xs font-semibold text-white shadow-[0_4px_14px_rgba(37,99,235,0.22)] transition-all hover:from-purple-700 hover:to-blue-600"
                >
                  Pay Now
                </button>
              </div>
            </div>
          )}

          <div className="flex w-full items-center justify-between gap-3">
            <div className="tabular-nums">
              <p className="text-[16px] font-bold text-slate-900">
                {formatINR(tutor.monthlyFeeInr)}
                <span className="text-[11px] font-normal text-slate-500">/mo</span>
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              {onToggleCompare && (
                <button
                  type="button"
                  onClick={() => onToggleCompare(tutor.id)}
                  title={isCompared ? 'Remove from compare' : 'Compare tutor'}
                  aria-pressed={isCompared}
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
                    isCompared
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-slate-200 bg-white text-slate-400 hover:border-slate-300 hover:text-slate-700'
                  }`}
                >
                  {isCompared ? <Check className="h-3.5 w-3.5" /> : <GitCompareArrows className="h-3.5 w-3.5" />}
                </button>
              )}

              <button
                type="button"
                onClick={() => onToggleSave?.(tutor.id)}
                aria-label={isSaved ? `Remove ${tutor.name} from shortlist` : `Save ${tutor.name} to shortlist`}
                aria-pressed={isSaved}
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
                  isSaved
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-slate-200 bg-white text-slate-400 hover:border-slate-300 hover:text-slate-700'
                }`}
              >
                <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-white' : ''}`} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onSelectTutor(tutor)}
                className="inline-flex h-8 items-center gap-1 rounded-lg bg-slate-900 px-3.5 text-[12px] font-semibold text-white transition-colors hover:bg-blue-600"
              >
                <span>Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_2px_10px_rgb(15,23,42,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_16px_32px_-12px_rgba(15,23,42,0.12)]">
      <div>
        <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
          {showPhoto ? (
            <img
              src={tutor.image}
              alt={`${tutor.name} — ${tutor.subject} tutor`}
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex h-full w-full items-center justify-center bg-slate-100 text-[26px] font-bold text-slate-500"
            >
              {getInitials(tutor.name)}
            </div>
          )}
        </div>

        <div className="p-4 pb-3.5">
          <div className="flex items-center justify-between gap-2">
            {isVerified ? (
              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                <BadgeCheck className="h-3 w-3 text-emerald-600" aria-hidden="true" />
                Verified
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700">
                <Hourglass className="h-3 w-3 text-amber-600" aria-hidden="true" />
                Pending
              </span>
            )}

            <div className="flex items-center gap-1">
              <span className="mr-1 inline-flex items-center gap-1 text-[12px] font-bold text-slate-800 tabular-nums">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                {tutor.rating.toFixed(1)}
                <span className="font-normal text-slate-400">({tutor.reviewCount})</span>
              </span>

              {onToggleCompare && (
                <button
                  type="button"
                  onClick={() => onToggleCompare(tutor.id)}
                  aria-label={isCompared ? `Remove ${tutor.name} from compare` : `Compare ${tutor.name}`}
                  aria-pressed={isCompared}
                  title={isCompared ? 'Added to compare' : 'Compare tutor'}
                  className={`inline-flex h-6.5 w-6.5 items-center justify-center rounded-md border transition-colors ${
                    isCompared
                      ? 'border-indigo-600 bg-indigo-600 text-white'
                      : 'border-slate-200 bg-white text-slate-400 hover:border-slate-300 hover:text-slate-700'
                  }`}
                >
                  {isCompared ? (
                    <Check className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <GitCompareArrows className="h-3 w-3" aria-hidden="true" />
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={() => onToggleSave?.(tutor.id)}
                aria-label={isSaved ? `Remove ${tutor.name} from shortlist` : `Save ${tutor.name} to shortlist`}
                aria-pressed={isSaved}
                title={isSaved ? 'Saved' : 'Save tutor'}
                className={`inline-flex h-6.5 w-6.5 items-center justify-center rounded-md border transition-colors ${
                  isSaved
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-slate-200 bg-white text-slate-400 hover:border-slate-300 hover:text-slate-700'
                }`}
              >
                <Bookmark className={`h-3 w-3 ${isSaved ? 'fill-white' : ''}`} aria-hidden="true" />
              </button>
            </div>
          </div>

          <p className="mt-2.5 truncate text-[12px] font-semibold text-blue-600">
            {tutor.subject}
          </p>
          <h3 className="mt-0.5 truncate font-display text-[17px] leading-snug font-bold text-slate-900 transition-colors group-hover:text-blue-600">
            {tutor.name}
          </h3>
          <p className="mt-0.5 text-[12px] text-slate-500">
            {tutor.classLevel} · {tutor.profileType}
          </p>

          <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-slate-600">
            {tutor.bio}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-slate-100 pt-2.5 text-[12px] text-slate-600 tabular-nums">
            <span className="inline-flex items-center gap-1 font-medium text-slate-700">
              <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              {tutor.experienceYears} yrs
            </span>
            <span className="text-slate-300">·</span>
            <span className="inline-flex items-center gap-1">
              <Monitor className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              {tutor.mode === 'Hybrid (Online & Home)' ? 'Hybrid' : tutor.mode}
            </span>
            <span className="text-slate-300">·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              {tutor.city}
            </span>
          </div>
        </div>
      </div>

      {/* Footer: Transparent Fee + View Profile Action */}
      <div className="flex items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/75 px-4 py-3">
        <div className="tabular-nums">
          <div className="flex items-baseline gap-0.5">
            <span className="text-[16px] font-bold text-slate-900">
              {formatINR(tutor.monthlyFeeInr)}
            </span>
            <span className="text-[11px] font-medium text-slate-500">/mo</span>
          </div>
          {tutor.installmentMonths && (
            <p className="text-[11px] font-medium text-emerald-700">
              {tutor.installmentMonths}-mo plan
            </p>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {showPay && (
            <button
              type="button"
              onClick={handlePayClick}
              className="inline-flex h-8 items-center rounded-lg bg-gradient-to-r from-purple-600 to-blue-500 px-3 text-[12px] font-semibold text-white shadow-[0_4px_14px_rgba(37,99,235,0.22)] transition-all hover:from-purple-700 hover:to-blue-600"
            >
              Pay Now
            </button>
          )}
          <button
            type="button"
            onClick={() => onSelectTutor(tutor)}
            className="inline-flex h-8 items-center gap-1 rounded-lg bg-slate-900 px-3 text-[12px] font-semibold text-white transition-colors hover:bg-blue-600"
          >
            <span>Profile</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}