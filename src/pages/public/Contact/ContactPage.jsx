import { useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  AtSign,
  Check,
  Copy,
  Headset,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import contactHeroImg from '@/assets/images/contact-support-hero.png';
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
 * Redesigned modern FeeFlex Contact & Support page with large blended background hero mashup,
 * sculpted asymmetric cards (no top border lines), and full ticket workflow.
 */
export default function ContactPage() {
  const [directAction, setDirectAction] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [recentTickets, setRecentTickets] = useState([]);
  const [toastMessage, setToastMessage] = useState('');
  const [copiedChannel, setCopiedChannel] = useState('');

  const scrollToForm = () => {
    const formEl = document.getElementById('helpdesk-ticket-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectDeskCategory = (category) => {
    setSelectedCategory(category);
    scrollToForm();
  };

  const handleTicketSubmitted = (ticketRecord, message) => {
    if (ticketRecord) {
      setRecentTickets((prev) => [ticketRecord, ...prev].slice(0, 3));
    }
    if (message) {
      setToastMessage(message);
    }
  };

  const handleQuickCopy = async (event, type, value, successMessage) => {
    event.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
      setCopiedChannel(type);
      setToastMessage(successMessage);
      setTimeout(() => setCopiedChannel(''), 2000);
    } catch {
      setToastMessage(`Please copy manually: ${value}`);
    }
  };

  return (
    <main className="animate-page-enter relative min-h-screen overflow-x-clip bg-[#F4F7FB] pb-20">
      {/* Modern Architectural Mesh Hero with Large Blended Background Mashup */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-br from-[#EEF4FF] via-[#F6F9FE] to-[#EAF0FF]">
        {/* Ambient Radial Mesh Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -left-24 h-80 w-80 rounded-full bg-blue-400/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-10 -bottom-20 h-96 w-96 rounded-full bg-indigo-400/15 blur-3xl"
        />

        {/* Large Seamless Background Illustration Mashup (Zero Border, Dissolved Edges) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 flex w-full items-center justify-end overflow-hidden lg:w-[58%]"
        >
          <img
            src={contactHeroImg}
            alt=""
            className="h-[115%] w-full max-w-[760px] object-contain object-right opacity-25 mix-blend-multiply select-none sm:opacity-35 lg:translate-x-4 lg:opacity-95"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#EEF4FF] via-[#F3F7FE]/75 to-transparent lg:via-[#F4F8FE]/25" />
          <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#EEF2FF]/90 to-transparent" />
        </div>

        {/* Foreground Hero Copy */}
        <div className="relative z-10 mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-[11px] font-bold tracking-[0.18em] text-blue-700 uppercase">
              <span aria-hidden="true" className="h-[2px] w-7 bg-blue-600" />
              <span>{CONTACT_HERO.eyebrow}</span>
            </div>

            <h1 className="mt-4 font-display text-[34px] leading-[1.12] font-bold tracking-tight text-slate-900 sm:text-[46px]">
              {CONTACT_HERO.title}
            </h1>

            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-600 sm:text-[17px]">
              {CONTACT_HERO.subtitle}
            </p>

            {/* Primary Quick-Jump Action + Clean Metrics Strip */}
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={scrollToForm}
                className="inline-flex h-11 items-center gap-2 rounded-tl-2xl rounded-tr-md rounded-br-2xl rounded-bl-md bg-slate-900 px-6 text-[13px] font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-600"
              >
                <span>Raise a Support Ticket</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-slate-600">
                <span className="inline-flex items-center gap-1.5 font-medium text-slate-800">
                  <Headset className="h-4 w-4 text-blue-600" aria-hidden="true" />
                  3 Dedicated Desks
                </span>
                <span aria-hidden="true" className="h-3.5 w-px bg-slate-300" />
                <span className="inline-flex items-center gap-1.5 font-medium text-slate-800">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  12–24h SLA
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="mx-auto max-w-[1440px] space-y-9 px-4 pt-9 sm:px-6 lg:px-8">
        {/* 3 Sculpted Support Desk Cards (Zero Top Border Strip) */}
        <SupportDeskCards
          desks={SUPPORT_DESKS}
          onSelectCategory={handleSelectDeskCategory}
        />

        {/* Direct Official Email & Direct Phone Line Cards */}
        <section aria-label="Direct contact channels">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Official Email Card */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => setDirectAction('email')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setDirectAction('email');
                }
              }}
              className="group relative flex cursor-pointer items-center justify-between gap-4 overflow-hidden rounded-tl-[26px] rounded-tr-xl rounded-br-[26px] rounded-bl-xl border border-slate-200/80 bg-white p-5 text-left shadow-[0_6px_24px_rgba(15,23,42,0.03)] transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-[0_14px_30px_rgba(37,99,235,0.09)] focus-visible:outline-2"
            >
              <div className="flex min-w-0 items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-tl-2xl rounded-tr-md rounded-br-2xl rounded-bl-md bg-blue-600 text-white shadow-xs transition-transform duration-300 group-hover:scale-105">
                  <AtSign className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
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

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={(e) =>
                    handleQuickCopy(
                      e,
                      'email',
                      DIRECT_CHANNELS.email.value,
                      'Official support email copied to clipboard.'
                    )
                  }
                  aria-label="Copy official email address"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                >
                  {copiedChannel === 'email' ? (
                    <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
                <ArrowUpRight
                  className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-600"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Direct Phone Card */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => setDirectAction('phone')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setDirectAction('phone');
                }
              }}
              className="group relative flex cursor-pointer items-center justify-between gap-4 overflow-hidden rounded-tl-[26px] rounded-tr-xl rounded-br-[26px] rounded-bl-xl border border-slate-200/80 bg-white p-5 text-left shadow-[0_6px_24px_rgba(15,23,42,0.03)] transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-[0_14px_30px_rgba(16,185,129,0.09)] focus-visible:outline-2"
            >
              <div className="flex min-w-0 items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-tl-2xl rounded-tr-md rounded-br-2xl rounded-bl-md bg-emerald-600 text-white shadow-xs transition-transform duration-300 group-hover:scale-105">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                    {DIRECT_CHANNELS.phone.label}
                  </p>
                  <p className="mt-0.5 truncate text-[15px] font-bold text-slate-900 tabular-nums transition-colors group-hover:text-emerald-700">
                    {DIRECT_CHANNELS.phone.value}
                  </p>
                  <p className="mt-0.5 text-[12px] text-slate-500">
                    {DIRECT_CHANNELS.phone.hours}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={(e) =>
                    handleQuickCopy(
                      e,
                      'phone',
                      DIRECT_CHANNELS.phone.value,
                      'Support phone number copied to clipboard.'
                    )
                  }
                  aria-label="Copy support phone number"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
                >
                  {copiedChannel === 'phone' ? (
                    <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
                <ArrowUpRight
                  className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-600"
                  aria-hidden="true"
                />
              </div>
            </div>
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