import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BadgeCheck, CheckCircle2 } from 'lucide-react';
import { usePublicLayout } from '@/layouts/publicLayoutContext';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  mobile: '',
  pan: '',
  qualification: '',
  feeAmount: '',
};

const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const TESTIMONIALS = [
  {
    quote:
      'Joining FeeFlex Education as a verified tutor has helped me connect with serious NEET and Class XII aspirants across Chandigarh and Mohali.',
    author: 'Rajat Mishra',
    role: 'Chemistry Educator • Chandigarh',
  },
  {
    quote:
      'FeeFlex eliminated awkward fee follow-ups for my JEE batches. Parents get instant reminders and direct UPI settlement.',
    author: 'Rohan Kulkarni',
    role: 'IIT-JEE Physics Tutor',
  },
  {
    quote:
      'Managing 300+ student installment schedules across our branches takes minutes now with zero hidden platform markups.',
    author: 'Apex Academy',
    role: 'Verified Coaching Institute',
  },
];

const AVATAR_STACK = [
  { initials: 'RM', bg: 'from-[#000000] to-[#2563EB]' },
  { initials: 'RK', bg: 'from-[#2563EB] to-[#000000]' },
  { initials: 'AA', bg: 'from-[#000000] to-[#8B2CF5]' },
];

const INPUT_PILL_CLASS =
  'w-full rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-[#1E2533] shadow-2xs transition-colors duration-200 placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none focus:ring-3 focus:ring-blue-500/15';

/**
 * Tutor Registration (Sign Up) page with a clean light theme.
 */
export default function SignUpForm() {
  const navigate = useNavigate();
  const { showToast } = usePublicLayout() || {};
  const [form, setForm] = useState(INITIAL_FORM);
  const [panStatus, setPanStatus] = useState('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);

  const currentSlide = TESTIMONIALS[slideIndex];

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
    const trimmedName = form.fullName.trim();
    const trimmedEmail = form.email.trim();
    const feeValue = Number(form.feeAmount);

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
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
    if (
      !form.feeAmount.trim() ||
      !Number.isFinite(feeValue) ||
      feeValue <= 0 ||
      feeValue > 1000000
    ) {
      setErrorMsg('Please enter a valid standard fee amount.');
      return;
    }

    setErrorMsg('');
    setSubmitted(true);
    showToast?.(
      `Registration submitted for ${trimmedName}. Temporary credentials will be sent to ${trimmedEmail}.`
    );
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center overflow-x-hidden bg-gradient-to-br from-[#F8FAFC] via-[#F4F7FC] to-[#EEF2FF] px-4 py-8 sm:px-6 lg:px-10">
      <main className="w-full max-w-[1080px] rounded-[32px] border border-slate-200/90 bg-white/90 p-6 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.12)] backdrop-blur-xl sm:p-9 lg:p-11">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* LEFT PANEL: Registration Form */}
          <section
            aria-label="FeeFlex Tutor Registration Form"
            className="flex flex-col justify-between lg:col-span-6 lg:pr-4"
          >
            <div>
              <h1 className="font-sans text-3xl font-bold tracking-tight text-[#1E2533] sm:text-[2.15rem]">
                Create account
              </h1>
              <p className="mt-1.5 text-sm text-slate-600">
                Create an educator profile to receive verified student enquiries.
              </p>
            </div>

            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-7 rounded-[24px] border border-sky-200 bg-sky-50/80 p-6 text-center"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-[#00A8FF] to-[#2563EB] text-white shadow-sm">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="mt-3 font-sans text-lg font-bold text-[#1E2533]">
                  Registration Complete
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Welcome, <strong className="text-[#1E2533]">{form.fullName}</strong>. Your
                  temporary dashboard password has been dispatched to{' '}
                  <strong className="text-[#1E2533]">{form.email}</strong>.
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                  <Link
                    to="/login"
                    className="inline-flex h-10 items-center justify-center rounded-full bg-gradient-to-r from-[#00A8FF] via-[#2563EB] to-[#7C3AED] px-6 text-sm font-semibold text-white shadow-sm transition-transform hover:-translate-y-0.5"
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
                    className="inline-flex h-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white px-5 text-sm font-medium text-[#2A3342] hover:bg-slate-50"
                  >
                    Register Another Tutor
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700"
                  >
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="reg-full-name"
                      className="mb-1.5 block pl-1 text-xs font-semibold text-[#2A3342]"
                    >
                      Full Name
                    </label>
                    <input
                      id="reg-full-name"
                      type="text"
                      maxLength={100}
                      value={form.fullName}
                      onChange={handleChange('fullName')}
                      placeholder="e.g. Rakesh Kumar"
                      className={INPUT_PILL_CLASS}
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="reg-email"
                      className="mb-1.5 block pl-1 text-xs font-semibold text-[#2A3342]"
                    >
                      Email Address
                    </label>
                    <input
                      id="reg-email"
                      type="email"
                      autoComplete="email"
                      maxLength={254}
                      value={form.email}
                      onChange={handleChange('email')}
                      placeholder="rakesh@example.com"
                      className={INPUT_PILL_CLASS}
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="reg-mobile"
                      className="mb-1.5 block pl-1 text-xs font-semibold text-[#2A3342]"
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
                      placeholder="10-digit mobile"
                      className={`${INPUT_PILL_CLASS} tabular-nums`}
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="reg-fee"
                      className="mb-1.5 block pl-1 text-xs font-semibold text-[#2A3342]"
                    >
                      Fee Amount (₹)
                    </label>
                    <input
                      id="reg-fee"
                      type="number"
                      min="1"
                      max="1000000"
                      value={form.feeAmount}
                      onChange={handleChange('feeAmount')}
                      placeholder="e.g. 2500"
                      className={`${INPUT_PILL_CLASS} tabular-nums`}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="reg-pan"
                    className="mb-1.5 block pl-1 text-xs font-semibold text-[#2A3342]"
                  >
                    PAN Card Number
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="reg-pan"
                      type="text"
                      value={form.pan}
                      onChange={handleChange('pan')}
                      placeholder="ABCDE1234F"
                      maxLength={10}
                      className={`${INPUT_PILL_CLASS} min-w-0 flex-1 uppercase`}
                      required
                    />
                    <button
                      type="button"
                      onClick={handleVerifyPan}
                      className={`inline-flex h-[46px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-5 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 ${
                        panStatus === 'verified'
                          ? 'bg-emerald-600'
                          : 'bg-gradient-to-r from-[#00A8FF] via-[#2563EB] to-[#7C3AED]'
                      }`}
                    >
                      {panStatus === 'verified' && (
                        <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                      )}
                      <span>{panStatus === 'verified' ? 'Verified' : 'Verify PAN'}</span>
                    </button>
                  </div>
                  {panStatus === 'invalid' && (
                    <p className="mt-1.5 pl-1 text-[11px] text-rose-600">
                      Invalid PAN format. Expected 5 letters, 4 digits, 1 letter.
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="reg-qualification"
                    className="mb-1.5 block pl-1 text-xs font-semibold text-[#2A3342]"
                  >
                    Primary Academic Qualification
                  </label>
                  <input
                    id="reg-qualification"
                    type="text"
                    maxLength={120}
                    value={form.qualification}
                    onChange={handleChange('qualification')}
                    placeholder="e.g. M.Sc. in Mathematics, B.Tech, Ph.D."
                    className={INPUT_PILL_CLASS}
                    required
                  />
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="inline-flex h-12 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white px-6 text-sm font-semibold text-[#2A3342] shadow-2xs transition-colors hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="h-12 flex-1 cursor-pointer rounded-full bg-gradient-to-r from-[#00A8FF] via-[#2563EB] to-[#7C3AED] px-6 text-sm font-semibold text-white shadow-[0_12px_26px_-8px_rgba(37,99,235,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    Complete Registration
                  </button>
                </div>

                <p className="pt-2 text-center text-xs text-slate-600">
                  Already have an account?{' '}
                  <Link
                    to="/login"
                    className="font-semibold text-[#2563EB] transition-colors hover:text-[#7C3AED] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    Sign in
                  </Link>
                </p>
              </form>
            )}
          </section>

          {/* RIGHT PANEL: Educator Testimonials & Tutor Process Link */}
          <aside
            aria-label="FeeFlex Educator Testimonials"
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto max-w-[460px] pb-14 sm:pb-16">
              <div className="relative overflow-hidden rounded-[28px] border border-sky-200/80 bg-gradient-to-br from-[#F0F7FF] via-[#F7FAFF] to-[#F3F0FF] p-7 pb-32 text-[#1E2533] shadow-[0_18px_40px_-16px_rgba(15,23,42,0.12)] sm:p-9 sm:pb-36">
                <h2 className="relative max-w-[14ch] font-sans text-2xl font-bold leading-[1.15] tracking-tight text-[#1E2533] sm:text-[1.95rem]">
                  Start your verified educator journey.
                </h2>

                <div
                  aria-hidden="true"
                  className="relative mt-5 bg-gradient-to-r from-[#00A8FF] to-[#8B2CF5] bg-clip-text font-serif text-4xl font-black leading-none text-transparent"
                >
                  &ldquo;
                </div>

                <p className="relative mt-2 min-h-[4.5rem] text-xs leading-relaxed text-[#2A3342]/90 sm:text-sm sm:leading-6">
                  &ldquo;{currentSlide.quote}&rdquo;
                </p>

                <div className="relative mt-5">
                  <p className="text-sm font-bold text-[#1E2533]">{currentSlide.author}</p>
                  <p className="mt-0.5 text-xs font-semibold text-[#2563EB]">{currentSlide.role}</p>
                </div>

                <div className="relative mt-6 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1))
                    }
                    aria-label="Previous testimonial"
                    className="flex h-10 w-11 cursor-pointer items-center justify-center rounded-xl bg-gradient-to-r from-[#00A8FF] via-[#2563EB] to-[#7C3AED] text-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setSlideIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1))
                    }
                    aria-label="Next testimonial"
                    className="flex h-10 w-11 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-[#2A3342] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="relative z-20 -mt-24 ml-5 sm:ml-8">
                <Link
                  to="/tutor-process"
                  className="group/cta relative block overflow-hidden rounded-[24px] border border-slate-200/90 bg-white p-5 shadow-[0_16px_36px_-14px_rgba(15,23,42,0.14)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] sm:p-6"
                >
                  <h3 className="max-w-[18ch] font-sans text-base font-extrabold leading-snug text-[#1E2533] transition-colors group-hover/cta:text-[#2563EB] sm:text-[1.1rem]">
                    Connect with verified students across 10+ cities
                  </h3>

                  <div className="mt-2.5 flex items-end justify-between gap-3">
                    <p className="max-w-[24ch] text-[11px] leading-relaxed text-[#2A3342]/80 sm:text-xs">
                      Transparent monthly fee tracking and direct student enquiries.
                    </p>

                    <div className="flex shrink-0 items-center -space-x-2">
                      {AVATAR_STACK.map((avatar) => (
                        <span
                          key={avatar.initials}
                          className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br ${avatar.bg} text-[9px] font-bold text-white shadow-2xs`}
                        >
                          {avatar.initials}
                        </span>
                      ))}
                      <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#2A3342] text-[9px] font-bold text-white shadow-2xs">
                        +2k
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
