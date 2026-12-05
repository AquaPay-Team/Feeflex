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
 * Interactive Tutor Onboarding Readiness & Verification SLA panel (no fee calculator).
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
    <section
      aria-label="Tutor onboarding readiness and verification SLA"
      className="rounded-2xl border border-slate-200/80 bg-white/85 p-6 shadow-[0_8px_32px_rgb(15,23,42,0.04)] backdrop-blur-xl sm:p-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200/70 pb-5 sm:flex-row sm:items-center">
        <div>
          <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-emerald-700 uppercase">
            <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Onboarding Readiness Check</span>
          </p>
          <h2 className="mt-1 font-display text-[20px] font-bold text-slate-900 sm:text-[22px]">
            Prepare Your Credentials for Faster Verification
          </h2>
        </div>

        <div className="flex items-center gap-3 tabular-nums">
          <span
            className={`inline-flex h-8 items-center rounded-lg px-3 text-[12px] font-semibold ${
              allReady
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-slate-100 text-slate-700'
            }`}
          >
            {completedCount} / {total} Confirmed
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80">
        <div
          className={`h-full rounded-full transition-all duration-300 ease-out ${
            allReady ? 'bg-emerald-500' : 'bg-indigo-600'
          }`}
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
              className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-all ${
                isChecked
                  ? 'border-emerald-400 bg-emerald-50/75 ring-1 ring-emerald-500/20'
                  : 'border-slate-200/80 bg-slate-50/75 hover:border-slate-300 hover:bg-white'
              }`}
            >
              {isChecked ? (
                <CheckSquare
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
              ) : (
                <Square
                  className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                  aria-hidden="true"
                />
              )}
              <div>
                <p className="font-display text-[14px] font-semibold text-slate-900">
                  {item.title}
                </p>
                <p className="mt-1 text-[12px] leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Verification Review SLA Strip */}
      <div className="mt-6 grid grid-cols-1 gap-3 rounded-xl border border-slate-200/80 bg-slate-50/80 p-4 md:grid-cols-3">
        {REVIEW_MILESTONES.map((milestone) => (
          <div key={milestone.phase} className="flex items-start gap-2.5">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" aria-hidden="true" />
            <div>
              <p className="text-[13px] font-semibold text-slate-900">
                {milestone.phase}{' '}
                <span className="font-medium text-indigo-600">({milestone.timing})</span>
              </p>
              <p className="mt-0.5 text-[12px] text-slate-600">{milestone.detail}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer CTA */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-5">
        <p className="inline-flex items-center gap-2 text-[13px] font-medium text-slate-600">
          <ShieldCheck
            className={`h-4 w-4 ${allReady ? 'text-emerald-600' : 'text-slate-400'}`}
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
            className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-[13px] font-medium text-slate-800 transition-colors hover:bg-slate-50"
          >
            Contact Verification Desk
          </Link>
          <Link
            to="/tutors"
            className="group inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 text-[13px] font-medium text-white transition-colors hover:bg-emerald-600"
          >
            <span>Add Tutor Profile</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
