import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckSquare,
  ClipboardCheck,
  Clock,
  ShieldCheck,
  Square,
} from 'lucide-react';
import { REQUIRED_CREDENTIALS } from '@/data/tutorProcessData';
import { SurfaceCard } from '@/features/compliance/ComplianceSections';

const REVIEW_MILESTONES = [
  {
    phase: 'Submission',
    timing: '5 Mins',
    detail: 'Submit academic subjects, serving city, and credential files.',
  },
  {
    phase: 'Credential Audit',
    timing: '24–48 Hrs',
    detail: 'FeeFlex verification desk validates degree and identity proof.',
  },
  {
    phase: 'Directory Live',
    timing: 'Instant',
    detail: 'Profile unlocks the Verified seal and regional student matching.',
  },
];

/**
 * Interactive Tutor Onboarding Readiness & Verification SLA panel styled with the Privacy & Compliance theme.
 */
export default function TutorOnboardingReadiness() {
  const [checkedIds, setCheckedIds] = useState([]);

  const toggleItem = (id) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const total = REQUIRED_CREDENTIALS.items.length;
  const completedCount = checkedIds.length;
  const progressPercent = Math.round((completedCount / total) * 100);
  const allReady = completedCount === total;

  return (
    <section aria-label="Tutor onboarding readiness and verification SLA">
      <SurfaceCard className="p-6 sm:p-9">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-5 sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-slate-50 px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-slate-600 uppercase">
              <ClipboardCheck size={13} className="text-slate-900" aria-hidden="true" />
              <span>Onboarding Readiness Check</span>
            </div>
            <h2 className="mt-3 font-display text-xl font-bold text-slate-900 sm:text-2xl">
              Prepare Your Credentials for Faster Verification
            </h2>
          </div>

          <div className="flex items-center gap-3 tabular-nums">
            <span
              className={`inline-flex h-8 items-center rounded-lg px-3 text-xs font-semibold ${
                allReady
                  ? 'bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-xs'
                  : 'border border-slate-200/90 bg-slate-50 text-slate-700'
              }`}
            >
              {completedCount} / {total} Confirmed
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80">
          <div
            className="h-full rounded-full bg-gradient-to-r from-purple-600 to-blue-500 transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* 3 Interactive Document Pre-Check Cards */}
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {REQUIRED_CREDENTIALS.items.map((item) => {
            const isChecked = checkedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleItem(item.id)}
                aria-pressed={isChecked}
                className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-all ${
                  isChecked
                    ? 'border-blue-500 bg-gradient-to-r from-sky-50/60 to-indigo-50/40 shadow-2xs'
                    : 'border-slate-200/80 bg-slate-50/60 hover:border-indigo-200/70 hover:bg-white'
                }`}
              >
                {isChecked ? (
                  <CheckSquare
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                    aria-hidden="true"
                  />
                ) : (
                  <Square
                    className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                    aria-hidden="true"
                  />
                )}
                <div>
                  <p className="font-display text-sm font-bold text-slate-900">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Verification Review SLA Strip */}
        <div className="mt-6 grid grid-cols-1 gap-3 rounded-xl border border-[#1F1B16]/10 bg-[#FDFBF7] p-4 md:grid-cols-3">
          {REVIEW_MILESTONES.map((milestone) => (
            <div key={milestone.phase} className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
              <div>
                <p className="text-[13px] font-semibold text-[#1F1B16]">
                  {milestone.phase}{' '}
                  <span className="font-medium text-blue-600">({milestone.timing})</span>
                </p>
                <p className="mt-0.5 text-xs text-[#5E554A]">{milestone.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-5">
          <p className="inline-flex items-center gap-2 text-[13px] font-medium text-slate-600">
            <ShieldCheck
              className={`h-4 w-4 ${allReady ? 'text-blue-600' : 'text-slate-400'}`}
              aria-hidden="true"
            />
            <span>
              {allReady
                ? 'All required credentials confirmed. Ready to submit your profile.'
                : 'Tick each credential above to verify readiness before onboarding.'}
            </span>
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex h-10 items-center justify-center rounded-lg border border-[#1F1B16]/12 bg-white px-4 text-[13px] font-medium text-[#1F1B16] transition-colors hover:bg-[#EFE9DF]"
            >
              Contact Verification Desk
            </Link>
            <Link
              to="/tutors"
              className="group inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-purple-600 to-blue-500 px-4 text-[13px] font-medium text-white shadow-[0_4px_14px_rgba(37,99,235,0.22)] transition-all hover:from-purple-700 hover:to-blue-600"
            >
              <span>Add Tutor Profile</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </SurfaceCard>
    </section>
  );
}
