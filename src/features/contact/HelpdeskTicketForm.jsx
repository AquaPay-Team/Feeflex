import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  Send,
} from 'lucide-react';
import { HELPDESK_FORM_COPY, TICKET_CATEGORIES } from '@/data/contactData';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  mobile: '',
  category: '',
  narrative: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function generateTicketId() {
  const randomCode = Math.floor(100000 + Math.random() * 900000);
  return `FFX-2026-${randomCode}`;
}

/**
 * Production-grade glassmorphic helpdesk ticket submission form with validation and ticket receipt.
 */
export default function HelpdeskTicketForm({
  selectedCategory = '',
  onCategoryChange,
  onSubmitted,
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedTicket, setSubmittedTicket] = useState(null);

  const activeCategory = selectedCategory || form.category;

  const handleFieldChange = (field, value) => {
    if (field === 'category') {
      onCategoryChange?.(value);
    }
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    const cleanMobile = form.mobile.replace(/\D/g, '');

    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your registered full name.';
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid active email address.';
    }
    if (cleanMobile.length !== 10) {
      nextErrors.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    if (!activeCategory) {
      nextErrors.category = 'Please select a primary ticket classification category.';
    }
    if (form.narrative.trim().length < 15) {
      nextErrors.narrative = 'Please describe your request in at least 15 characters.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const ticketRecord = {
      id: generateTicketId(),
      name: form.fullName.trim(),
      email: form.email.trim(),
      category: activeCategory,
      createdAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };

    setSubmittedTicket(ticketRecord);
    setForm(INITIAL_FORM);
    onCategoryChange?.('');
    setErrors({});
    onSubmitted?.(ticketRecord, `Helpdesk ticket ${ticketRecord.id} dispatched successfully.`);
  };

  const handleCopyTicketId = async () => {
    if (!submittedTicket) return;
    try {
      await navigator.clipboard.writeText(submittedTicket.id);
      onSubmitted?.(null, `Ticket ID ${submittedTicket.id} copied to clipboard.`);
    } catch {
      onSubmitted?.(null, `Ticket ID: ${submittedTicket.id}`);
    }
  };

  return (
    <section
      id="helpdesk-ticket-form"
      aria-label="Transmit Secure Helpdesk Request"
      className="scroll-mt-24 rounded-2xl border border-white/90 bg-white/80 p-6 shadow-[0_8px_32px_rgb(15,23,42,0.05)] ring-1 ring-slate-900/5 backdrop-blur-xl sm:p-8 lg:p-10"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-[24px] font-bold tracking-tight text-slate-900 sm:text-[28px]">
          {HELPDESK_FORM_COPY.title}
        </h2>
        <p className="mt-2 text-[14px] leading-relaxed text-slate-600">
          {HELPDESK_FORM_COPY.subtitle}
        </p>
      </div>

      {submittedTicket && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
            <div>
              <p className="text-[14px] font-semibold text-slate-900">
                Ticket Logged: <span className="font-mono text-emerald-700">{submittedTicket.id}</span>
              </p>
              <p className="mt-0.5 text-[13px] text-slate-600">
                Category: {submittedTicket.category} • Confirmation prepared for {submittedTicket.email} ({submittedTicket.createdAt})
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyTicketId}
            className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-emerald-200 bg-white px-3 text-[12px] font-medium text-slate-700 hover:bg-emerald-50"
          >
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copy Ticket ID</span>
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="ticket-full-name"
              className="mb-1.5 block text-[11px] font-semibold tracking-wider text-slate-700 uppercase"
            >
              {HELPDESK_FORM_COPY.fields.fullName.label}
            </label>
            <input
              id="ticket-full-name"
              type="text"
              value={form.fullName}
              onChange={(e) => handleFieldChange('fullName', e.target.value)}
              placeholder={HELPDESK_FORM_COPY.fields.fullName.placeholder}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'ticket-full-name-err' : undefined}
              className="h-11 w-full rounded-xl border border-slate-200/90 bg-white/95 px-3.5 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
            />
            {errors.fullName && (
              <p id="ticket-full-name-err" className="mt-1 text-[12px] text-rose-600">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="ticket-email"
              className="mb-1.5 block text-[11px] font-semibold tracking-wider text-slate-700 uppercase"
            >
              {HELPDESK_FORM_COPY.fields.email.label}
            </label>
            <input
              id="ticket-email"
              type="email"
              value={form.email}
              onChange={(e) => handleFieldChange('email', e.target.value)}
              placeholder={HELPDESK_FORM_COPY.fields.email.placeholder}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'ticket-email-err' : undefined}
              className="h-11 w-full rounded-xl border border-slate-200/90 bg-white/95 px-3.5 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
            />
            {errors.email && (
              <p id="ticket-email-err" className="mt-1 text-[12px] text-rose-600">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="ticket-mobile"
              className="mb-1.5 block text-[11px] font-semibold tracking-wider text-slate-700 uppercase"
            >
              {HELPDESK_FORM_COPY.fields.mobile.label}
            </label>
            <input
              id="ticket-mobile"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              value={form.mobile}
              onChange={(e) => handleFieldChange('mobile', e.target.value.replace(/\D/g, ''))}
              placeholder={HELPDESK_FORM_COPY.fields.mobile.placeholder}
              aria-invalid={Boolean(errors.mobile)}
              aria-describedby={errors.mobile ? 'ticket-mobile-err' : undefined}
              className="h-11 w-full rounded-xl border border-slate-200/90 bg-white/95 px-3.5 text-[14px] text-slate-900 tabular-nums placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
            />
            {errors.mobile && (
              <p id="ticket-mobile-err" className="mt-1 text-[12px] text-rose-600">
                {errors.mobile}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="ticket-category"
              className="mb-1.5 block text-[11px] font-semibold tracking-wider text-slate-700 uppercase"
            >
              {HELPDESK_FORM_COPY.fields.category.label}
            </label>
            <select
              id="ticket-category"
              value={activeCategory}
              onChange={(e) => handleFieldChange('category', e.target.value)}
              aria-invalid={Boolean(errors.category)}
              aria-describedby={errors.category ? 'ticket-category-err' : undefined}
              className="h-11 w-full rounded-xl border border-slate-200/90 bg-white/95 px-3.5 text-[14px] text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
            >
              <option value="">{HELPDESK_FORM_COPY.fields.category.placeholder}</option>
              {TICKET_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            {errors.category && (
              <p id="ticket-category-err" className="mt-1 text-[12px] text-rose-600">
                {errors.category}
              </p>
            )}
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label
              htmlFor="ticket-narrative"
              className="block text-[11px] font-semibold tracking-wider text-slate-700 uppercase"
            >
              {HELPDESK_FORM_COPY.fields.narrative.label}
            </label>
            <span className="text-[11px] text-slate-400 tabular-nums">
              {form.narrative.length} chars
            </span>
          </div>
          <textarea
            id="ticket-narrative"
            value={form.narrative}
            onChange={(e) => handleFieldChange('narrative', e.target.value)}
            placeholder={HELPDESK_FORM_COPY.fields.narrative.placeholder}
            aria-invalid={Boolean(errors.narrative)}
            aria-describedby={errors.narrative ? 'ticket-narrative-err' : undefined}
            className="min-h-[130px] w-full rounded-xl border border-slate-200/90 bg-white/95 p-3.5 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
          />
          {errors.narrative && (
            <p id="ticket-narrative-err" className="mt-1 text-[12px] text-rose-600">
              {errors.narrative}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 text-[15px] font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{HELPDESK_FORM_COPY.submitLabel}</span>
        </button>

        <div className="rounded-xl border border-amber-200/90 bg-amber-50/75 p-4">
          <div className="flex items-start gap-2.5">
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
              aria-hidden="true"
            />
            <div>
              <p className="text-[13px] font-semibold text-amber-900">
                {HELPDESK_FORM_COPY.verificationNote.title}
              </p>
              <p className="mt-1 text-[12px] leading-relaxed text-amber-800/90">
                {HELPDESK_FORM_COPY.verificationNote.body}
              </p>
            </div>
          </div>
        </div>
      </form>
    </section>
  );
}
