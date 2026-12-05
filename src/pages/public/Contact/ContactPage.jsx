import { useState } from 'react';
import {
  ArrowUpRight,
  AtSign,
  Headset,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import {
  CONTACT_HERO,
  DIRECT_CHANNELS,
  SUPPORT_DESKS,
} from '@/data/contactData';
import SupportDeskCards from '@/features/contact/SupportDeskCards';
import DirectActionModal from '@/features/contact/DirectActionModal';
import HelpdeskTicketForm from '@/features/contact/HelpdeskTicketForm';
import SupportInsightsPanel from '@/features/contact/SupportInsightsPanel';
import Toast from '@/components/feedback/Toast';

/**
 * Production-ready glassmorphic FeeFlex Contact & Support page with contact-themed
 * hero animations, live SLA status, FAQ accordion, session ticket tracker, and direct email/call modals.
 */
export default function ContactPage() {
  const [directAction, setDirectAction] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [recentTickets, setRecentTickets] = useState([]);
  const [toastMessage, setToastMessage] = useState('');

  const handleSelectDeskCategory = (category) => {
    setSelectedCategory(category);
    const formEl = document.getElementById('helpdesk-ticket-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleTicketSubmitted = (ticketRecord, message) => {
    if (ticketRecord) {
      setRecentTickets((prev) => [ticketRecord, ...prev].slice(0, 3));
    }
    if (message) {
      setToastMessage(message);
    }
  };

  return (
    <main className="animate-page-enter relative min-h-screen overflow-x-clip bg-gradient-to-br from-slate-100 via-sky-50/40 to-indigo-50/40 pb-16">
      {/* Subtle ambient washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-sky-200/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-56 -left-24 h-96 w-96 rounded-full bg-indigo-200/25 blur-3xl"
      />

      {/* Distinct Animated Contact Hero Banner */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white/75 backdrop-blur-xl">
        <img
          src="/images/contact-hero-bg.svg"
          alt=""
          aria-hidden="true"
          className="animate-contact-bg pointer-events-none absolute inset-0 h-full w-full object-cover object-right select-none motion-reduce:animate-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/78 to-transparent"
        />

        <div className="relative mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-wider text-sky-700 uppercase">
              <span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-sky-600" />
              <span>{CONTACT_HERO.eyebrow}</span>
            </div>

            <h1 className="mt-3 font-display text-[32px] leading-tight font-bold tracking-tight text-slate-900 sm:text-[40px]">
              {CONTACT_HERO.title}
            </h1>

            <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600 sm:text-[16px]">
              {CONTACT_HERO.subtitle}
            </p>

            <div className="mt-5 inline-flex flex-wrap items-center divide-y divide-slate-300/70 rounded-lg border border-slate-300/70 bg-white/45 backdrop-blur-xs sm:divide-x sm:divide-y-0">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] text-slate-700">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <Headset className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                <span>3 Dedicated Desks</span>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] text-slate-700">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                <span>Verified Ticket Queue</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="relative mx-auto max-w-[1440px] space-y-8 px-4 pt-8 sm:px-6 lg:px-8">
        {/* 3 Support Desk Cards */}
        <SupportDeskCards
          desks={SUPPORT_DESKS}
          onSelectCategory={handleSelectDeskCategory}
        />

        {/* Direct Official Email & Direct Phone Line Cards */}
        <section aria-label="Direct contact channels">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <button
              type="button"
              onClick={() => setDirectAction('email')}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-white/90 bg-white/80 p-5 text-left shadow-[0_8px_28px_rgb(15,23,42,0.04)] ring-1 ring-slate-900/5 backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/95 hover:shadow-md hover:ring-blue-500/25"
            >
              <div className="flex min-w-0 items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs transition-transform duration-200 group-hover:scale-105 group-hover:rotate-3">
                  <AtSign className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                    {DIRECT_CHANNELS.email.label}
                  </p>
                  <p className="mt-0.5 truncate text-[15px] font-bold text-slate-900 transition-colors group-hover:text-blue-700">
                    {DIRECT_CHANNELS.email.value}
                  </p>
                  <p className="mt-0.5 text-[12px] text-slate-500">
                    Click to compose direct email
                  </p>
                </div>
              </div>

              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => setDirectAction('phone')}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-white/90 bg-white/80 p-5 text-left shadow-[0_8px_28px_rgb(15,23,42,0.04)] ring-1 ring-slate-900/5 backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/95 hover:shadow-md hover:ring-emerald-500/25"
            >
              <div className="flex min-w-0 items-center gap-4">
                <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                    {DIRECT_CHANNELS.phone.label}
                  </p>
                  <p className="mt-0.5 truncate text-[15px] font-bold text-slate-900 tabular-nums transition-colors group-hover:text-blue-700">
                    {DIRECT_CHANNELS.phone.value}
                  </p>
                  <p className="mt-0.5 text-[12px] text-slate-500">
                    Click to place a direct call
                  </p>
                </div>
              </div>

              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600"
                aria-hidden="true"
              />
            </button>
          </div>
        </section>

        {/* 2-Column Helpdesk Section: Ticket Form + Companion SLA/FAQ/Tracker */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <HelpdeskTicketForm
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              onSubmitted={handleTicketSubmitted}
            />
          </div>

          <aside
            aria-label="Support insights and quick FAQs"
            className="lg:sticky lg:top-[88px] lg:col-span-4"
          >
            <SupportInsightsPanel
              recentTickets={recentTickets}
              onSelectCategory={handleSelectDeskCategory}
            />
          </aside>
        </div>
      </div>

      {directAction && (
        <DirectActionModal
          key={directAction}
          actionType={directAction}
          onClose={() => setDirectAction(null)}
          onCopied={(msg) => setToastMessage(msg)}
        />
      )}

      <Toast message={toastMessage} onDismiss={() => setToastMessage('')} />
    </main>
  );
}
