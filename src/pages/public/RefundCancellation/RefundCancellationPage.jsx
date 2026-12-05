import { useEffect } from 'react';
import {
  AlertCircle,
  CalendarX2,
  Calculator,
  Clock,
  FileText,
  Receipt,
  Shield,
  ShieldCheck,
} from 'lucide-react';

const SETTLEMENT_RULES = [
  {
    title: 'Batch Cancellations',
    description:
      'Terminating a session mapping before the official start window triggers a full credit return, minus applicable gateway processor fees.',
    icon: CalendarX2,
  },
  {
    title: 'Prorated Processing',
    description:
      'Discontinuing an ongoing class trajectory mid-month recalculates account logs using actual executed hours, resolving balances fairly.',
    icon: Calculator,
  },
  {
    title: 'Dispute Resolution',
    description:
      'If an instructional profile fails to show up or meet mapped syllabus milestones, clients can file balance disputes through their logs within 48 hours.',
    icon: AlertCircle,
  },
];

/**
 * FeeFlex Refund & Cancellation Policy page matching the Services, Tutors, Privacy Policy,
 * and Terms of Service glassmorphic theme.
 */
export default function RefundCancellationPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <main className="animate-page-enter relative min-h-screen overflow-x-clip bg-gradient-to-br from-slate-100 via-blue-50/50 to-indigo-50/60 pb-16">
      {/* Subtle ambient mesh washes matching Services & Tutors pages */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-blue-200/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 right-0 h-[420px] w-[420px] rounded-full bg-indigo-200/30 blur-3xl"
      />

      {/* Light Glass Hero Banner */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white/75 backdrop-blur-xl">
        <img
          src="/images/services-hero-bg.svg"
          alt=""
          aria-hidden="true"
          className="animate-services-bg pointer-events-none absolute inset-0 h-full w-full object-cover object-right select-none motion-reduce:animate-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/75 to-transparent"
        />

        <div className="relative mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-wider text-indigo-700 uppercase">
              <span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-indigo-600" />
              <span>Billing &amp; Settlement Policy</span>
            </div>

            <h1 className="mt-3 font-display text-[32px] leading-tight font-bold tracking-tight text-slate-900 sm:text-[40px]">
              Refund &amp; Cancellation
            </h1>

            <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600 sm:text-[16px]">
              Clear cancellation rules, prorated fee accounting, and refund timelines for tuition
              transactions on FeeFlex Education, owned and operated by{' '}
              <strong className="font-semibold text-slate-900">
                Nexasoft Technologies Pvt Ltd
              </strong>
              .
            </p>

            <div className="mt-5 inline-flex flex-wrap items-center divide-y divide-slate-300/70 rounded-lg border border-slate-300/70 bg-white/45 backdrop-blur-xs sm:divide-x sm:divide-y-0">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] text-slate-700">
                <Clock className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-slate-900">5 to 7 Business Days</strong>{' '}
                  Refund TAT
                </span>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] text-slate-700">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                <span>48-Hour Dispute Filing Window</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main 1440px Content Container */}
      <div className="relative mx-auto max-w-[1440px] px-4 pt-6 sm:px-6 lg:px-8">
        <article className="animate-card-reveal group relative overflow-hidden rounded-2xl border border-white/90 bg-white/80 p-6 shadow-[0_8px_28px_rgb(15,23,42,0.04)] ring-1 ring-slate-900/5 backdrop-blur-xl transition-all duration-300 ease-out hover:bg-white/95 hover:ring-blue-500/20 sm:p-8">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 opacity-75 transition-opacity group-hover:opacity-100"
          />

          <div className="flex flex-col gap-4 border-b border-slate-200/70 pb-5 sm:flex-row sm:items-center">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50/90 text-blue-600 ring-1 ring-blue-600/15">
              <Receipt className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-[22px] leading-snug font-bold tracking-tight text-slate-900 sm:text-[24px]">
                Financial Transaction Tracking
              </h2>
              <p className="mt-0.5 text-[13px] font-medium text-blue-700">
                Digital accountability, milestone timelines, and settlement turnaround
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="space-y-5 lg:col-span-7">
              <div className="space-y-4 text-[14px] leading-relaxed text-slate-600 sm:text-[15px]">
                <p>
                  FeeFlex Education (a brand owned and operated by Nexasoft Technologies Pvt Ltd)
                  structures digital accountability tools across all tuition transactions. Since
                  academic allocations involve batch reservations within local institutes or
                  specific slot parameters for private tutors, clear balance timelines are
                  required.
                </p>
                <p>
                  Subscription plans or profile promotion options handling directly on our
                  administrative terminal can be cancelled at any point, becoming effective at the
                  end of the current accounting run. Tuition transactions track explicitly based on
                  specific milestone timelines defined prior to matching.
                </p>
              </div>

              {/* Refund Turnaround Time (TAT) Highlight Box */}
              <div className="rounded-xl border border-blue-200/80 border-l-4 border-l-blue-600 bg-blue-50/50 p-5">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                    <FileText className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-[15px] font-bold text-slate-900">
                      Refund Turnaround Time (TAT)
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600 sm:text-[14px]">
                      Upon approval of a cancellation or dispute request, all eligible refunds will
                      be processed and credited back to the original payment source within{' '}
                      <strong className="font-semibold text-slate-900">
                        5 to 7 business days
                      </strong>{' '}
                      by Nexasoft Technologies Pvt Ltd.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="mb-4 flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50/90 text-indigo-600 ring-1 ring-indigo-600/15">
                  <Shield className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="font-display text-[17px] font-bold text-slate-900">
                  Settlement Rules
                </h3>
              </div>

              <div className="space-y-3">
                {SETTLEMENT_RULES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 transition-colors hover:border-indigo-200/80 hover:bg-white"
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50/90 text-indigo-600 ring-1 ring-indigo-600/15">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>
                        <div>
                          <h4 className="font-display text-[14px] font-semibold text-slate-900">
                            {item.title}
                          </h4>
                          <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
