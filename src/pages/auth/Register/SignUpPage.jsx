
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BadgeCheck,
  CheckCircle2,
  GraduationCap,
  Lock,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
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

/**
 * Tutor Registration (Sign Up) page matching the FeeFlex Services & Tutors glassmorphic theme.
 */
export default function SignUpPage() {
  const navigate = useNavigate();
  const { showToast } = usePublicLayout() || {};
  const [form, setForm] = useState(INITIAL_FORM);
  const [panStatus, setPanStatus] = useState('idle'); // 'idle' | 'verified' | 'invalid'
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleChange = (field) => (event) => {
    const raw = event.target.value;
    const value = field === 'pan' ? raw.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10) : raw;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field === 'pan') {
      setPanStatus('idle');
    }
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
    if (!form.email.trim() || !form.email.includes('@')) {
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

    setSubmitted(true);
    showToast?.(
      `Registration submitted for ${form.fullName.trim()}. Temporary credentials will be sent to ${form.email.trim()}.`
    );
  };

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
          src="/images/tutors-hero-bg.svg"
          alt=""
          aria-hidden="true"
          className="animate-tutors-bg pointer-events-none absolute inset-0 h-full w-full object-cover object-right select-none motion-reduce:animate-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/75 to-transparent"
        />

        <div className="relative mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-wider text-indigo-700 uppercase">
              <span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-indigo-600" />
              <span>Educator Onboarding</span>
            </div>

            <h1 className="mt-3 font-display text-[32px] leading-tight font-bold tracking-tight text-slate-900 sm:text-[40px]">
              Join Our Elite Tutor Network
            </h1>

            <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600 sm:text-[16px]">
              Create an educator profile to connect with verified students and manage your tuition
              schedule and fee payouts seamlessly.
            </p>

            <div className="mt-5 inline-flex flex-wrap items-center divide-y divide-slate-300/70 rounded-lg border border-slate-300/70 bg-white/45 backdrop-blur-xs sm:divide-x sm:divide-y-0">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] text-slate-700">
                <GraduationCap className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                <span>Verified Educator Profile</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] text-slate-700">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                <span>PAN-Verified Onboarding</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Registration Form Card */}
      <div className="relative mx-auto max-w-3xl px-4 pt-8 sm:px-6 lg:px-8">
        <article className="animate-card-reveal relative overflow-hidden rounded-2xl border border-white/90 bg-white/80 p-6 shadow-[0_8px_28px_rgb(15,23,42,0.04)] ring-1 ring-slate-900/5 backdrop-blur-xl sm:p-8">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-500"
          />

          <div className="flex flex-col gap-4 border-b border-slate-200/70 pb-5 sm:flex-row sm:items-center">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50/90 text-blue-600 ring-1 ring-blue-600/15">
              <UserPlus className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-[22px] leading-snug font-bold tracking-tight text-slate-900 uppercase sm:text-[24px]">
                Tutor Registration
              </h2>
              <p className="mt-0.5 text-[13px] leading-relaxed text-slate-600">
                Create an educator profile. A temporary dashboard password will be generated
                systematically and emailed directly to the tutor.
              </p>
            </div>
          </div>

          {submitted ? (
            <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-3 font-display text-[18px] font-bold text-slate-900">
                Registration Complete
              </h3>
              <p className="mt-1.5 text-[14px] text-slate-600">
                Welcome, <strong className="text-slate-900">{form.fullName}</strong>. Your
                temporary dashboard password has been dispatched to{' '}
                <strong className="text-slate-900">{form.email}</strong>.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <Link
                  to="/login"
                  className="inline-flex h-10 items-center justify-center rounded-lg bg-slate-900 px-5 text-[14px] font-medium text-white transition-colors hover:bg-blue-600"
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
                  className="inline-flex h-10 items-center justify-center rounded-lg border border-slate-200 bg-white px-4 text-[14px] font-medium text-slate-700 hover:bg-slate-50"
                >
                  Register Another Tutor
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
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
                    className="mt-1.5 h-11 w-full rounded-xl border border-slate-200/90 bg-white/90 px-3.5 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none"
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
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="e.g. rakesh@example.com"
                    className="mt-1.5 h-11 w-full rounded-xl border border-slate-200/90 bg-white/90 px-3.5 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none"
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
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        mobile: e.target.value.replace(/\D/g, '').slice(0, 10),
                      }))
                    }
                    placeholder="10-digit mobile number"
                    className="mt-1.5 h-11 w-full rounded-xl border border-slate-200/90 bg-white/90 px-3.5 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none"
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
                      className="h-11 min-w-0 flex-1 rounded-xl border border-slate-200/90 bg-white/90 px-3.5 text-[14px] text-slate-900 uppercase placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none"
                      required
                    />
                    <button
                      type="button"
                      onClick={handleVerifyPan}
                      className={`inline-flex h-11 shrink-0 items-center gap-1.5 rounded-xl px-4 text-[13px] font-semibold transition-colors ${
                        panStatus === 'verified'
                          ? 'bg-emerald-600 text-white'
                          : 'bg-blue-600 text-white hover:bg-blue-700'
                      }`}
                    >
                      {panStatus === 'verified' && (
                        <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                      )}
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
                  className="mt-1.5 h-11 w-full rounded-xl border border-slate-200/90 bg-white/90 px-3.5 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none"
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
                  className="mt-1.5 h-11 w-full rounded-xl border border-slate-200/90 bg-white/90 px-3.5 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:outline-none"
                  required
                />
                <p className="mt-1.5 text-[11px] text-slate-500">
                  Enter the standard fee amount charged by the tutor.
                </p>
              </div>

              <div className="flex flex-col-reverse items-center justify-between gap-4 border-t border-slate-200/70 pt-5 sm:flex-row">
                <p className="text-[13px] text-slate-600">
                  Already registered?{' '}
                  <Link to="/login" className="font-semibold text-blue-700 hover:underline">
                    Sign in here
                  </Link>
                </p>

                <div className="flex w-full items-center justify-end gap-3 sm:w-auto">
                  <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 text-[14px] font-medium text-slate-700 transition-colors hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 text-[14px] font-semibold text-white transition-colors hover:bg-blue-600"
                  >
                    <Lock className="h-4 w-4" aria-hidden="true" />
                    <span>Complete Registration</span>
                  </button>
                </div>
              </div>
            </form>
          )}
        </article>
      </div>
    </main>
  );
}
