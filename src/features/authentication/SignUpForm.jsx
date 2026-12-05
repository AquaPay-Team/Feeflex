import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  Mail,
  Phone,
  User,
  Users,
} from 'lucide-react';
import { usePublicLayout } from '@/layouts/PublicLayout';

const ROLES = [
  {
    id: 'Student / Parent',
    label: 'Student / Parent',
    hint: 'Find tutors & track fees',
    icon: Users,
  },
  {
    id: 'Tutor',
    label: 'Tutor',
    hint: 'Teach & get verified',
    icon: GraduationCap,
  },
  {
    id: 'Coaching Institute',
    label: 'Institute',
    hint: 'Manage batches & ledgers',
    icon: Building2,
  },
];

const LEARNING_TRACKS = [
  'Class I–V Foundation',
  'Class VI–VIII',
  'Class IX–X (Boards)',
  'Class XI–XII (Science / Commerce)',
  'IIT-JEE / MED-NEET Prep',
  'Languages & Tech Skills',
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getPasswordStrength(pw) {
  if (!pw) return { label: '', segments: 0, color: 'bg-slate-200' };
  if (pw.length < 6) return { label: 'Weak', segments: 1, color: 'bg-rose-500' };
  const hasMix = /[A-Z]/.test(pw) && /\d/.test(pw);
  if (pw.length >= 8 && hasMix) {
    return { label: 'Strong', segments: 3, color: 'bg-emerald-500' };
  }
  return { label: 'Good', segments: 2, color: 'bg-amber-500' };
}

/**
 * Clean, role-aware FeeFlex Sign Up form designed for Students, Parents, Tutors, and Institutes.
 */
export default function SignUpForm() {
  const { showToast } = usePublicLayout() || {};
  const [role, setRole] = useState(ROLES[0].id);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [learningTrack, setLearningTrack] = useState(LEARNING_TRACKS[2]);
  const [subjectOrCity, setSubjectOrCity] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState({});
  const [createdAccount, setCreatedAccount] = useState(null);

  const strength = getPasswordStrength(password);

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    const cleanMobile = mobile.replace(/\D/g, '');

    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name or institute name.';
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (cleanMobile.length !== 10) {
      nextErrors.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    if (password.trim().length < 6) {
      nextErrors.password = 'Create a password with at least 6 characters.';
    }
    if (!acceptedTerms) {
      nextErrors.terms = 'Please accept the Terms of Service and Privacy Policy.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setCreatedAccount({
      role,
      fullName: fullName.trim(),
      email: email.trim(),
      detail: role === 'Student / Parent' ? learningTrack : subjectOrCity.trim(),
    });
    setPassword('');
    showToast?.(`Account created for ${fullName.trim()} (${role}).`);
  };

  return (
    <div className="space-y-5">
      {createdAccount && (
        <div
          role="status"
          aria-live="polite"
          className="animate-card-reveal flex flex-col justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50/85 p-4 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
              aria-hidden="true"
            />
            <div>
              <p className="text-[14px] font-semibold text-slate-900">
                Welcome to FeeFlex, {createdAccount.fullName}
              </p>
              <p className="text-[12px] text-slate-600">
                {createdAccount.role} account created ({createdAccount.email}).
              </p>
            </div>
          </div>

          <Link
            to="/tutors"
            className="inline-flex h-9 shrink-0 items-center justify-center rounded-lg bg-emerald-600 px-3.5 text-[12px] font-semibold text-white transition-colors hover:bg-emerald-700"
          >
            Browse Tutors
          </Link>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Role Cards */}
        <div>
          <p className="mb-2 text-[13px] font-medium text-slate-700">
            Select your account type
          </p>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {ROLES.map((item) => {
              const Icon = item.icon;
              const isSelected = role === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setRole(item.id)}
                  aria-pressed={isSelected}
                  className={`flex flex-col items-start rounded-xl border p-3 text-left transition-all ${
                    isSelected
                      ? 'border-blue-600 bg-blue-50/75 ring-1 ring-blue-600/20'
                      : 'border-slate-200 bg-slate-50/50 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Icon
                      className={`h-4 w-4 ${isSelected ? 'text-blue-600' : 'text-slate-500'}`}
                      aria-hidden="true"
                    />
                    <span
                      className={`text-[13px] font-semibold ${
                        isSelected ? 'text-[#012954]' : 'text-slate-900'
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                  <span className="mt-1 text-[11px] text-slate-500">{item.hint}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Name & Mobile */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="signup-name"
              className="mb-1.5 block text-[13px] font-medium text-slate-700"
            >
              {role === 'Coaching Institute' ? 'Institute / Contact Name' : 'Full Name'}
            </label>
            <div className="relative">
              <User
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="signup-name"
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (errors.fullName) setErrors((p) => ({ ...p, fullName: '' }));
                }}
                placeholder={
                  role === 'Coaching Institute'
                    ? 'e.g. Apex Learning Center'
                    : 'e.g. Aarav Sharma'
                }
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'signup-name-err' : undefined}
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/50 pr-3.5 pl-10 text-[14px] text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10 focus:outline-none"
              />
            </div>
            {errors.fullName && (
              <p id="signup-name-err" className="mt-1 text-[12px] text-rose-600">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="signup-mobile"
              className="mb-1.5 block text-[13px] font-medium text-slate-700"
            >
              Mobile Number
            </label>
            <div className="relative">
              <Phone
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="signup-mobile"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={mobile}
                onChange={(e) => {
                  setMobile(e.target.value.replace(/\D/g, ''));
                  if (errors.mobile) setErrors((p) => ({ ...p, mobile: '' }));
                }}
                placeholder="10-digit mobile"
                aria-invalid={Boolean(errors.mobile)}
                aria-describedby={errors.mobile ? 'signup-mobile-err' : undefined}
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/50 pr-3.5 pl-10 text-[14px] text-slate-900 tabular-nums placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10 focus:outline-none"
              />
            </div>
            {errors.mobile && (
              <p id="signup-mobile-err" className="mt-1 text-[12px] text-rose-600">
                {errors.mobile}
              </p>
            )}
          </div>
        </div>

        {/* Email & Education Track */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="signup-email"
              className="mb-1.5 block text-[13px] font-medium text-slate-700"
            >
              Email Address
            </label>
            <div className="relative">
              <Mail
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="signup-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                }}
                placeholder="name@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'signup-email-err' : undefined}
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/50 pr-3.5 pl-10 text-[14px] text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10 focus:outline-none"
              />
            </div>
            {errors.email && (
              <p id="signup-email-err" className="mt-1 text-[12px] text-rose-600">
                {errors.email}
              </p>
            )}
          </div>

          {role === 'Student / Parent' ? (
            <div>
              <label
                htmlFor="signup-track"
                className="mb-1.5 block text-[13px] font-medium text-slate-700"
              >
                Class / Learning Goal
              </label>
              <select
                id="signup-track"
                value={learningTrack}
                onChange={(e) => setLearningTrack(e.target.value)}
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 text-[14px] text-slate-900 transition-colors focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10 focus:outline-none"
              >
                {LEARNING_TRACKS.map((track) => (
                  <option key={track} value={track}>
                    {track}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div>
              <label
                htmlFor="signup-focus"
                className="mb-1.5 block text-[13px] font-medium text-slate-700"
              >
                {role === 'Tutor' ? 'Primary Subject & City' : 'Institute City / Zone'}
              </label>
              <input
                id="signup-focus"
                type="text"
                value={subjectOrCity}
                onChange={(e) => setSubjectOrCity(e.target.value)}
                placeholder={role === 'Tutor' ? 'e.g. Physics, Delhi' : 'e.g. Gurgaon'}
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 text-[14px] text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10 focus:outline-none"
              />
            </div>
          )}
        </div>

        {/* Password & 3-Segment Strength Meter */}
        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label
              htmlFor="signup-password"
              className="block text-[13px] font-medium text-slate-700"
            >
              Create Password
            </label>
            {strength.label && (
              <span className="text-[11px] font-semibold text-slate-500">
                Password: {strength.label}
              </span>
            )}
          </div>

          <div className="relative">
            <Lock
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="signup-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors((p) => ({ ...p, password: '' }));
              }}
              placeholder="Minimum 6 characters"
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? 'signup-password-err' : undefined}
              className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/50 pr-11 pl-10 text-[14px] text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute top-1/2 right-2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>

          {password && (
            <div className="mt-2 grid grid-cols-3 gap-1.5" aria-hidden="true">
              {[1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className={`h-1 rounded-full transition-colors ${
                    idx <= strength.segments ? strength.color : 'bg-slate-200'
                  }`}
                />
              ))}
            </div>
          )}

          {errors.password && (
            <p id="signup-password-err" className="mt-1 text-[12px] text-rose-600">
              {errors.password}
            </p>
          )}
        </div>

        {/* Terms Agreement */}
        <div>
          <label
            htmlFor="signup-terms"
            className="inline-flex cursor-pointer items-start gap-2.5 text-[13px] text-slate-600"
          >
            <input
              id="signup-terms"
              type="checkbox"
              checked={acceptedTerms}
              onChange={(e) => {
                setAcceptedTerms(e.target.checked);
                if (errors.terms) setErrors((p) => ({ ...p, terms: '' }));
              }}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
            />
            <span>
              I agree to FeeFlex{' '}
              <Link to="/terms" className="font-medium text-blue-600 hover:underline">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link to="/privacy" className="font-medium text-blue-600 hover:underline">
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {errors.terms && <p className="mt-1 text-[12px] text-rose-600">{errors.terms}</p>}
        </div>

        <button
          type="submit"
          className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#012954] px-5 text-[14px] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-600"
        >
          <span>Create Free Account</span>
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
            aria-hidden="true"
          />
        </button>
      </form>

      <p className="border-t border-slate-100 pt-4 text-center text-[13px] text-slate-600">
        Already have a FeeFlex account?{' '}
        <Link to="/login" className="font-semibold text-blue-600 hover:underline">
          Log In here →
        </Link>
      </p>
    </div>
  );
}
