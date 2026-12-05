import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MinusCircle } from 'lucide-react';

const COMPARISON_ROWS = [
  {
    dimension: 'Educator Screening',
    traditional: 'Unverified referrals with no background or qualification audit',
    feeflex: 'Cross-checked academic degrees, identity proof, and teaching baseline',
  },
  {
    dimension: 'Syllabus & Pacing',
    traditional: 'Generic teaching pace disconnected from school board milestones',
    feeflex: 'Aligned to CBSE, ICSE, IB, and state board focus tracking',
  },
  {
    dimension: 'Fee & Ledger Clarity',
    traditional: 'Informal cash handovers without itemized records or receipts',
    feeflex: 'Transparent installment tracking and automated ledger summaries',
  },
  {
    dimension: 'Continuity & Support',
    traditional: 'No central tracking when schedules shift or doubts pile up',
    feeflex: 'Structured milestones with dedicated Parent & Student Support desk',
  },
];

/**
 * Production-grade side-by-side comparison showing why Indian families choose
 * FeeFlex over fragmented unverified tuition searches.
 */
export default function WhyComparisonSection() {
  return (
    <section
      aria-label="Traditional tuition search versus FeeFlex verified ecosystem"
      className="rounded-2xl border border-slate-200/80 bg-white/85 p-6 shadow-[0_8px_32px_rgb(15,23,42,0.04)] backdrop-blur-xl sm:p-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200/70 pb-5 lg:flex-row lg:items-end">
        <div>
          <p className="text-[11px] font-semibold tracking-wider text-blue-600 uppercase">
            Why Families Switch to FeeFlex
          </p>
          <h2 className="mt-1 font-display text-[22px] font-bold tracking-tight text-slate-900 sm:text-[24px]">
            Fragmented Search vs. Verified Education Network
          </h2>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/how-it-works"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-[13px] font-medium text-slate-800 transition-colors hover:bg-slate-50"
          >
            See How It Works
          </Link>
          <Link
            to="/tutors"
            className="group inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 text-[13px] font-medium text-white transition-colors hover:bg-blue-600"
          >
            <span>Browse Verified Tutors</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-[14px]">
          <thead>
            <tr className="border-b border-slate-200/80 text-[12px] font-semibold tracking-wider text-slate-500 uppercase">
              <th className="py-3 pr-4">Parameter</th>
              <th className="px-4 py-3">Unorganized Local Search</th>
              <th className="py-3 pl-4 text-blue-700">FeeFlex Verified Ecosystem</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {COMPARISON_ROWS.map((row) => (
              <tr key={row.dimension} className="transition-colors hover:bg-slate-50/70">
                <td className="py-4 pr-4 font-display font-semibold text-slate-900">
                  {row.dimension}
                </td>
                <td className="px-4 py-4 text-slate-600">
                  <span className="inline-flex items-start gap-2">
                    <MinusCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                      aria-hidden="true"
                    />
                    <span>{row.traditional}</span>
                  </span>
                </td>
                <td className="py-4 pl-4 font-medium text-slate-800">
                  <span className="inline-flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span>{row.feeflex}</span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
