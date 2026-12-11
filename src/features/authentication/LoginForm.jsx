import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
} from 'lucide-react';
import { usePublicLayout } from '@/layouts/publicLayoutContext';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_ATTEMPTS = 5;
const LOCKOUT_MS = 30_000;

const TESTIMONIALS = [
  {
    quote:
      'Search and find your verified tutor is now easier than ever. Track every installment and digital receipt in one clean ledger.',
    author: 'Priya Nair',
    role: 'Parent in Mumbai',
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
  { initials: 'PN', bg: 'from-[#00A8FF] to-[#2563EB]' },
  { initials: 'RK', bg: 'from-[#2563EB] to-[#7C3AED]' },
  { initials: 'AS', bg: 'from-[#38BDF8] to-[#8B2CF5]' },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const { showToast } = usePublicLayout() || {};
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [keepLoggedIn, setKeepLoggedIn] = useState(true);
  const [forgotMode, setForgotMode] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockUntil, setLockUntil] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const currentSlide = TESTIMONIALS[slideIndex];

  const handlePrevTestimonial = () => {
    setSlideIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNextTestimonial = () => {
    setSlideIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const recordFailedAttempt = (message) => {
    const nextAttempts = failedAttempts + 1;
    setFailedAttempts(nextAttempts);
    if (nextAttempts >= MAX_ATTEMPTS) {
      setLockUntil(Date.now() + LOCKOUT_MS);
      setFeedback({
        type: 'error',
        message: 'Too many failed attempts. Please wait 30 seconds before trying again.',
      });
    } else {
      setFeedback({ type: 'error', message });
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFeedback(null);

    const now = Date.now();
    if (lockUntil > now) {
      const remaining = Math.ceil((lockUntil - now) / 1000);
      setFeedback({
        type: 'error',
        message: `Too many failed attempts. Please wait ${remaining}s before trying again.`,
      });
      return;
    }

    const trimmedEmail = email.trim();
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      recordFailedAttempt('Please enter a valid email address.');
      return;
    }

    if (!forgotMode && password.trim().length < 8) {
      recordFailedAttempt('Password must be at least 8 characters.');
      return;
    }

    setIsSubmitting(true);
    timerRef.current = window.setTimeout(() => {
      setIsSubmitting(false);
      setFailedAttempts(0);
      setLockUntil(0);
      if (forgotMode) {
        const msg = 'If an account exists for that email, a recovery link has been sent.';
        setFeedback({ type: 'success', message: msg });
        showToast?.(msg);
      } else {
        setPassword('');
        const msg = 'Welcome back! Signed in successfully.';
        setFeedback({ type: 'success', message: msg });
        showToast?.(msg);
        navigate('/tutors');
      }
    }, 420);
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center overflow-x-hidden bg-gradient-to-br from-[#F8FAFC] via-[#F4F7FC] to-[#EEF2FF] px-4 py-8 sm:px-6 lg:px-10">
      <main className="w-full max-w-[1080px] rounded-[32px] border border-slate-200/90 bg-white/90 p-6 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.12)] backdrop-blur-xl sm:p-9 lg:p-11">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* LEFT PANEL: Login / Reset Form */}
          <section
            aria-label="FeeFlex Login Form"
            className="flex flex-col justify-between lg:col-span-6 lg:pr-4"
          >
            <div>
              <h1 className="font-sans text-3xl font-bold tracking-tight text-[#1E2533] sm:text-[2.15rem]">
                {forgotMode ? 'Reset password' : 'Welcome back'}
              </h1>
              <p className="mt-1.5 text-sm text-slate-600">
                {forgotMode
                  ? 'Enter your account email to receive a reset link'
                  : 'Please enter your account details'}
              </p>
            </div>

            {feedback && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-5 flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-medium ${
                  feedback.type === 'error'
                    ? 'border-rose-200 bg-rose-50 text-rose-700'
                    : 'border-sky-200 bg-sky-50 text-[#0369A1]'
                }`}
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{feedback.message}</span>
              </div>
            )}

            <form onSubmit={handleFormSubmit} noValidate className="mt-7 space-y-5">
              <div>
                <label
                  htmlFor="feeflex-glass-email"
                  className="mb-2 block pl-1 text-xs font-semibold text-[#2A3342]"
                >
                  Email
                </label>
                <div className="relative flex items-center rounded-full border border-slate-200 bg-white shadow-2xs transition-colors duration-200 focus-within:border-[#2563EB] focus-within:ring-3 focus-within:ring-blue-500/15">
                  <input
                    id="feeflex-glass-email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    required
                    aria-invalid={feedback?.type === 'error' && !EMAIL_PATTERN.test(email.trim())}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full rounded-full bg-transparent px-5 py-3.5 text-sm font-medium text-[#1E2533] placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
              </div>

              {!forgotMode && (
                <div>
                  <label
                    htmlFor="feeflex-glass-password"
                    className="mb-2 block pl-1 text-xs font-semibold text-[#2A3342]"
                  >
                    Password
                  </label>
                  <div className="relative flex items-center rounded-full border border-slate-200 bg-white shadow-2xs transition-colors duration-200 focus-within:border-[#2563EB] focus-within:ring-3 focus-within:ring-blue-500/15">
                    <input
                      id="feeflex-glass-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      minLength={8}
                      maxLength={128}
                      required
                      aria-invalid={feedback?.type === 'error' && password.trim().length < 8}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="w-full rounded-full bg-transparent py-3.5 pr-12 pl-5 text-sm font-medium text-[#1E2533] placeholder:text-slate-400 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="mr-3 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-[#2A3342] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              )}

              {!forgotMode && (
                <div className="flex items-center justify-between px-1 pt-0.5 text-xs">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={keepLoggedIn}
                    onClick={() => setKeepLoggedIn((prev) => !prev)}
                    className="inline-flex items-center gap-2 font-medium text-[#2A3342]/85 transition-colors hover:text-[#1E2533] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded-[5px] border transition-colors ${
                        keepLoggedIn
                          ? 'border-transparent bg-gradient-to-br from-[#00A8FF] via-[#2563EB] to-[#7C3AED] text-white'
                          : 'border-slate-300 bg-white text-transparent'
                      }`}
                    >
                      <Check className="h-3 w-3 stroke-[3]" aria-hidden="true" />
                    </span>
                    <span>Keep me logged in</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setForgotMode(true);
                      setFeedback(null);
                    }}
                    className="font-semibold text-[#2563EB] underline decoration-[#2563EB]/40 underline-offset-4 transition-colors hover:text-[#7C3AED] hover:decoration-[#7C3AED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    Forgot Password
                  </button>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-full bg-gradient-to-r from-[#00A8FF] via-[#2563EB] to-[#7C3AED] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_26px_-8px_rgba(37,99,235,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting
                    ? 'Please wait...'
                    : forgotMode
                      ? 'Send Reset Link'
                      : 'Sign in'}
                </button>

                {forgotMode && (
                  <button
                    type="button"
                    onClick={() => {
                      setForgotMode(false);
                      setFeedback(null);
                    }}
                    className="mt-3 inline-flex w-full items-center justify-center gap-1.5 text-xs font-semibold text-[#2563EB] transition-colors hover:text-[#7C3AED]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Back to Sign in</span>
                  </button>
                )}
              </div>
            </form>

            {!forgotMode && (
              <p className="mt-6 text-center text-xs text-slate-600">
                New to FeeFlex?{' '}
                <Link
                  to="/signup"
                  className="font-semibold text-[#2563EB] transition-colors hover:text-[#7C3AED] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  Create account
                </Link>
              </p>
            )}
          </section>

          {/* RIGHT PANEL: Testimonials & Tutor Link */}
          <aside
            aria-label="FeeFlex Community Testimonials"
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto max-w-[460px] pb-14 sm:pb-16">
              <div className="relative overflow-hidden rounded-[28px] border border-sky-200/80 bg-gradient-to-br from-[#F0F7FF] via-[#F7FAFF] to-[#F3F0FF] p-7 pb-32 text-[#1E2533] shadow-[0_18px_40px_-16px_rgba(15,23,42,0.12)] sm:p-9 sm:pb-36">
                <h2 className="relative max-w-[14ch] font-sans text-2xl font-bold leading-[1.15] tracking-tight text-[#1E2533] sm:text-[1.95rem]">
                  What&rsquo;s our Families &amp; Tutors Said.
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
                  <p className="mt-0.5 text-xs font-semibold text-[#2563EB]">
                    {currentSlide.role}
                  </p>
                </div>

                <div className="relative mt-6 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handlePrevTestimonial}
                    aria-label="Previous testimonial"
                    className="flex h-10 w-11 items-center justify-center rounded-xl bg-gradient-to-r from-[#00A8FF] via-[#2563EB] to-[#7C3AED] text-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNextTestimonial}
                    aria-label="Next testimonial"
                    className="flex h-10 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#2A3342] shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="relative z-20 -mt-24 ml-5 sm:ml-8">
                <Link
                  to="/tutors"
                  className="group/cta relative block overflow-hidden rounded border border-slate-200/90 bg-white p-5 shadow-[0_16px_36px_-14px_rgba(15,23,42,0.14)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] sm:p-6"
                >
                  <h3 className="max-w-[18ch] font-sans text-base font-extrabold leading-snug text-[#1E2533] transition-colors group-hover/cta:text-[#2563EB] sm:text-[1.1rem]">
                    Find your right tutor and pay smart in installments
                  </h3>

                  <div className="mt-2.5 flex items-end justify-between gap-3">
                    <p className="max-w-[24ch] text-[11px] leading-relaxed text-[#2A3342]/80 sm:text-xs">
                      Join verified educators and families managing transparent tuition ledgers.
                    </p>

                    <div className="flex shrink-0 items-center -space-x-2">
                      {AVATAR_STACK.map((avatar) => (
                        <span
                          key={avatar.initials}
                          className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#2A3342] ${avatar.bg} text-[9px] font-bold text-white shadow-2xs`}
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
