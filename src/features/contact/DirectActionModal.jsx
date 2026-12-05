import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react';
import Modal from '@/components/ui/Modal';
import { DIRECT_CHANNELS } from '@/data/contactData';

/**
 * Confirmation popup when user clicks Official Email Support or Direct Phone Line.
 * Allows writing directly into email (mailto:) or placing a direct call (tel:), with copy fallback.
 */
export default function DirectActionModal({
  actionType,
  onClose,
  onCopied,
}) {
  const [subject, setSubject] = useState('FeeFlex Support Inquiry');
  const [messageBody, setMessageBody] = useState('');
  const [copied, setCopied] = useState(false);

  const isEmail = actionType === 'email';
  const targetValue = isEmail
    ? DIRECT_CHANNELS.email.value
    : DIRECT_CHANNELS.phone.value;

  const mailtoHref = `mailto:${DIRECT_CHANNELS.email.value}?subject=${encodeURIComponent(
    subject.trim() || 'FeeFlex Support Inquiry'
  )}&body=${encodeURIComponent(messageBody.trim())}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(targetValue);
      setCopied(true);
      onCopied?.(
        isEmail
          ? 'Official support email copied to clipboard.'
          : 'Support phone number copied to clipboard.'
      );
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onCopied?.(`Please copy manually: ${targetValue}`);
    }
  };

  return (
    <Modal
      isOpen={Boolean(actionType)}
      onClose={onClose}
      title={isEmail ? 'Connect via Official Email Support' : 'Place a Direct Support Call'}
      subtitle={
        isEmail
          ? 'Write your message below and open your mail app directly to send.'
          : 'Connect directly with the FeeFlex administrative helpline.'
      }
      size="md"
    >
      {isEmail ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-blue-200/80 bg-blue-50/70 p-3.5">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-wider text-blue-700 uppercase">
                  {DIRECT_CHANNELS.email.label}
                </p>
                <p className="truncate text-[14px] font-semibold text-slate-900">
                  {DIRECT_CHANNELS.email.value}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-blue-200 bg-white px-3 text-[12px] font-medium text-slate-700 transition-colors hover:bg-blue-50"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <div>
            <label
              htmlFor="direct-mail-subject"
              className="mb-1.5 block text-[13px] font-medium text-slate-700"
            >
              Email Subject
            </label>
            <input
              id="direct-mail-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g., Tutor Verification / Fee Ledger Query"
              className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="direct-mail-body"
              className="mb-1.5 block text-[13px] font-medium text-slate-700"
            >
              Write Your Email Message (Optional)
            </label>
            <textarea
              id="direct-mail-body"
              value={messageBody}
              onChange={(e) => setMessageBody(e.target.value)}
              placeholder="Type your message here — clicking 'Open Email & Send' will pre-fill your mail app..."
              className="min-h-[110px] w-full rounded-lg border border-slate-300 bg-white p-3 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-[14px] font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <a
              href={mailtoHref}
              onClick={onClose}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 text-[14px] font-medium text-white shadow-xs transition-colors hover:bg-blue-700"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Open Email App & Write</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/60 p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                  <PhoneCall className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-emerald-700 uppercase">
                    {DIRECT_CHANNELS.phone.label}
                  </p>
                  <p className="text-[20px] font-bold text-slate-900 tabular-nums">
                    {DIRECT_CHANNELS.phone.value}
                  </p>
                  <p className="text-[12px] text-slate-600">{DIRECT_CHANNELS.phone.hours}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-emerald-200 bg-white px-3 text-[12px] font-medium text-slate-700 transition-colors hover:bg-emerald-50"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3.5 text-[13px] text-slate-600">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
            <span>
              You are about to initiate a direct call to our administrative support line. Click below to dial immediately from your device or calling app.
            </span>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-[14px] font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <a
              href={DIRECT_CHANNELS.phone.telHref}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 text-[14px] font-medium text-white shadow-xs transition-colors hover:bg-emerald-700"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>Call {DIRECT_CHANNELS.phone.value} Now</span>
            </a>
          </div>
        </div>
      )}
    </Modal>
  );
}
