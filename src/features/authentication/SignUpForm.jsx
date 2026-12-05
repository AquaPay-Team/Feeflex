import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BadgeCheck, CheckCircle2 } from 'lucide-react';
import { usePublicLayout } from '@/layouts/PublicLayout';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  mobile: '',
  pan: '',
  qualification: '',
  feeAmount: '',
};

const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Clean Tutor Registration (Sign Up) form rendered inside AuthPortalShell.
 */
export default function SignUpForm() {
  const navigate = useNavigate();
  const { showToast } = usePublicLayout() || {};
  const [form, setForm] = useState(INITIAL_FORM);
  const [panStatus, setPanStatus] = useState('idle'); // 'idle' | 'verified' | 'invalid'
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (event) => {
    const raw = event.target.value;
    const value =
      field === 'pan'
        ? raw.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10)
        : field === 'mobile'
          ? raw.replace(/\D/g, '').slice(0, 10)
          : raw;

    setForm((prev) => ({ ...prev, [field]: value }));
    if (field === 'pan') setPanStatus('idle');
    if (errorMsg) setErrorMsg('');
  };

  const handleVerifyPan = () => {
    if (!PAN_REGEX.test(form.pan.trim())) {
      setPanStatus('invalid');
      showToast?.('Enter a valid 10-character PAN (e.g. ABCDE1234F) to verify.');
      return;
    }
    setPanStatus('verified');
    showToast?.(`PAN ${form.pan} format verified.`);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.fullName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!/^\d{10}$/.test(form.mobile.trim())) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!PAN_REGEX.test(form.pan.trim())) {
      setErrorMsg('Please enter a valid 10-character PAN card number (e.g. ABCDE1234F).');
      return;
    }
    if (!form.qualification.trim()) {
      setErrorMsg('Please enter your primary academic qualification.');
      return;
    }
    if (!form.feeAmount.trim() || Number(form.feeAmount) <= 0) {
      setErrorMsg('Please enter a valid standard fee amount.');
      return;
    }

    setErrorMsg('');
    setSubmitted(true);
    showToast?.(
      `Registration submitted for ${form.fullName.trim()}. Temporary credentials will be sent to ${form.email.trim()}.`
    );
  };

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="animate-card-reveal rounded-2xl border border-emerald-200 bg-emerald-50/75 p-6 text-center"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-3 font-display text-[18px] font-bold text-slate-900">
          Registration Complete
        </h2>
        <p className="mt-1.5 text-[14px] text-slate-600">
          Welcome, <strong className="text-slate-900">{form.fullName}</strong>. Your temporary
          dashboard password has been dispatched to{' '}
          <strong className="text-slate-900">{form.email}</strong>.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/login"
            className="inline-flex h-10 items-center justify-center rounded-xl bg-[#012954] px-5 text-[14px] font-medium text-white transition-colors hover:bg-blue-600"
          >
            Proceed to Login
          </Link>
          <button
            type="button"
            onClick={() => {
              setForm(INITIAL_FORM);
              setPanStatus('idle');
              setSubmitted(false);
            }}
            className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-[14px] font-medium text-slate-700 hover:bg-slate-50"
          >
            Register Another Tutor
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {errorMsg && (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-[13px] font-medium text-rose-700"
        >
          {errorMsg}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="reg-full-name"
            className="block text-[11px] font-semibold tracking-wider text-slate-700 uppercase"
          >
            Full Name
          </label>
          <input
            id="reg-full-name"
            type="text"
            value={form.fullName}
            onChange={handleChange('fullName')}
            placeholder="e.g. Rakesh Kumar"
            className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 text-[14px] text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10 focus:outline-none"
            required
          />
        </div>

        <div>
          <label
            htmlFor="reg-email"
            className="block text-[11px] font-semibold tracking-wider text-slate-700 uppercase"
          >
            Email Address
          </label>
          <input
            id="reg-email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange('email')}
            placeholder="e.g. rakesh@example.com"
            className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 text-[14px] text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10 focus:outline-none"
            required
          />
          <p className="mt-1.5 text-[11px] text-slate-500">
            Used for account setup and dashboard entry confirmation.
          </p>
        </div>

        <div>
          <label
            htmlFor="reg-mobile"
            className="block text-[11px] font-semibold tracking-wider text-slate-700 uppercase"
          >
            Mobile Number
          </label>
          <input
            id="reg-mobile"
            type="tel"
            inputMode="numeric"
            maxLength={10}
            value={form.mobile}
            onChange={handleChange('mobile')}
            placeholder="10-digit mobile number"
            className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 text-[14px] text-slate-900 tabular-nums placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10 focus:outline-none"
            required
          />
        </div>

        <div>
          <label
            htmlFor="reg-pan"
            className="block text-[11px] font-semibold tracking-wider text-slate-700 uppercase"
          >
            PAN Card Number
          </label>
          <div className="mt-1.5 flex items-center gap-2">
            <input
              id="reg-pan"
              type="text"
              value={form.pan}
              onChange={handleChange('pan')}
              placeholder="E.G. ABCDE1234F"
              maxLength={10}
              className="h-11 min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 text-[14px] text-slate-900 uppercase placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10 focus:outline-none"
              required
            />
            <button
              type="button"
              onClick={handleVerifyPan}
              className={`inline-flex h-11 shrink-0 items-center gap-1.5 rounded-xl px-4 text-[13px] font-semibold transition-colors ${
                panStatus === 'verified'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#012954] text-white hover:bg-blue-600'
              }`}
            >
              {panStatus === 'verified' && <BadgeCheck className="h-4 w-4" aria-hidden="true" />}
              <span>{panStatus === 'verified' ? 'Verified' : 'Verify PAN'}</span>
            </button>
          </div>
          {panStatus === 'invalid' && (
            <p className="mt-1.5 text-[11px] text-rose-600">
              Invalid PAN format. Expected 5 letters, 4 digits, 1 letter.
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="reg-qualification"
          className="block text-[11px] font-semibold tracking-wider text-slate-700 uppercase"
        >
          Primary Academic Qualification
        </label>
        <input
          id="reg-qualification"
          type="text"
          value={form.qualification}
          onChange={handleChange('qualification')}
          placeholder="e.g. M.Sc. in Mathematics, B.Tech, Ph.D."
          className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 text-[14px] text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10 focus:outline-none"
          required
        />
      </div>

      <div>
        <label
          htmlFor="reg-fee"
          className="block text-[11px] font-semibold tracking-wider text-slate-700 uppercase"
        >
          Fee Amount
        </label>
        <input
          id="reg-fee"
          type="number"
          min="1"
          value={form.feeAmount}
          onChange={handleChange('feeAmount')}
          placeholder="e.g. 2500"
          className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 text-[14px] text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10 focus:outline-none"
          required
        />
        <p className="mt-1.5 text-[11px] text-slate-500">
          Enter the standard fee amount charged by the tutor.
        </p>
      </div>

      <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-5">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 text-[14px] font-medium text-slate-700 transition-colors hover:bg-slate-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="inline-flex h-10 items-center justify-center rounded-xl bg-[#012954] px-6 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-blue-600"
        >
          Complete Registration
        </button>
      </div>
    </form>
  );
}
