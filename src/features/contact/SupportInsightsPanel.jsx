import { useState } from 'react';
import {
  ChevronDown,
  Clock,
  HelpCircle,
  TicketCheck,
} from 'lucide-react';
import { QUICK_SUPPORT_FAQS } from '@/data/contactData';

function isWithinISTSupportHours() {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      weekday: 'short',
      hour: 'numeric',
      hour12: false,
    });
    const parts = formatter.formatToParts(new Date());
    const weekday = parts.find((p) => p.type === 'weekday')?.value || '';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? -1);
    const isWorkingDay = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].includes(weekday);
    return isWorkingDay && hour >= 9 && hour < 18;
  } catch {
    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours();
    return day >= 1 && day <= 6 && hour >= 9 && hour < 18;
  }
}

/**
 * Clean, pill-free companion sidebar with sculpted cards, live IST desk availability,
 * session ticket tracker, and quick-answer FAQ accordion.
 */
export default function SupportInsightsPanel({
  recentTickets = [],
  onSelectCategory,
}) {
  const [openFaqId, setOpenFaqId] = useState(QUICK_SUPPORT_FAQS[0].id);
  const deskOnline = isWithinISTSupportHours();

  return (
    <div className="space-y-5">
      {/* Live Support Desk Status & SLA Card */}
      <section
        aria-label="Support desk availability"
        className="rounded-tl-[26px] rounded-tr-xl rounded-br-[26px] rounded-bl-xl border border-slate-200/85 bg-white p-5 shadow-[0_6px_24px_rgba(15,23,42,0.03)]"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span
              className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                deskOnline ? 'bg-emerald-500' : 'bg-amber-500'
              }`}
              aria-hidden="true"
            />
            <span className="text-[13px] font-semibold text-slate-900">
              {deskOnline ? 'Administrative Desk Active' : 'Ticket Queue Active 24/7'}
            </span>
          </div>

          <span className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
            IST
          </span>
        </div>

        <div className="mt-4 space-y-2.5 border-t border-slate-100 pt-3.5 text-[13px]">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-slate-500">
              <Clock className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
              Phone Hours
            </span>
            <span className="font-medium text-slate-900">Mon–Sat, 9 AM – 6 PM</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500">Ticket Response</span>
            <span className="font-medium text-slate-900">12–24 Business Hrs</span>
          </div>
        </div>
      </section>

      {/* Live Session Ticket Queue Tracker */}
      {recentTickets.length > 0 && (
        <section
          aria-label="Recent dispatched tickets"
          className="animate-card-reveal rounded-tl-[26px] rounded-tr-xl rounded-br-[26px] rounded-bl-xl border border-emerald-200 bg-white p-5 shadow-[0_6px_24px_rgba(15,23,42,0.03)]"
        >
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <TicketCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            <h2 className="font-display text-[15px] font-semibold text-slate-900">
              Recent Dispatched Tickets
            </h2>
          </div>

          <ul className="mt-3 divide-y divide-slate-100">
            {recentTickets.map((ticket) => (
              <li key={ticket.id} className="py-2.5 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[12px] font-semibold text-slate-900">
                    {ticket.id}
                  </span>
                  <span className="text-[11px] font-semibold text-emerald-700">
                    Queued
                  </span>
                </div>
                <p className="mt-0.5 truncate text-[12px] font-medium text-slate-700">
                  {ticket.category}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">{ticket.createdAt}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Interactive Quick Support FAQ Accordion */}
      <section
        aria-label="Quick answers before submitting"
        className="rounded-tl-[26px] rounded-tr-xl rounded-br-[26px] rounded-bl-xl border border-slate-200/85 bg-white p-5 shadow-[0_6px_24px_rgba(15,23,42,0.03)]"
      >
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <HelpCircle className="h-4 w-4 text-blue-600" aria-hidden="true" />
          <h2 className="font-display text-[15px] font-semibold text-slate-900">
            Quick Support Answers
          </h2>
        </div>

        <div className="mt-3 divide-y divide-slate-100">
          {QUICK_SUPPORT_FAQS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div key={faq.id} className="py-3 first:pt-1 last:pb-0">
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-2 text-left text-[13px] font-semibold text-slate-900 transition-colors hover:text-blue-700"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-blue-600' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="mt-2 space-y-2">
                    <p className="text-[12px] leading-relaxed text-slate-600">
                      {faq.answer}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectCategory?.(faq.category)}
                      className="text-[12px] font-semibold text-blue-600 hover:underline"
                    >
                      Pre-fill &ldquo;{faq.category}&rdquo; in form →
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}