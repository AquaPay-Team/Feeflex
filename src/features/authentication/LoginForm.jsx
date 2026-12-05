import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  KeyRound,
  Lock,
  Mail,
  Users,
} from 'lucide-react';
import { usePublicLayout } from '@/layouts/PublicLayout';

const ROLES = [
  { id: 'Student / Parent', label: 'Student / Parent', icon: Users },
  { id: 'Tutor', label: 'Tutor', icon: GraduationCap },
  { id: 'Coaching Institute', label: 'Institute', icon: Building2 },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Clean, modern role-aware FeeFlex login form with password toggle and inline recovery.
 */
export default function LoginForm() {
  const { showToast } = usePublicLayout() || {};
  const [role, setRole] = useState(ROLES[0].id);
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotBox, setShowForgotBox] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetMessage, setResetMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [signedInUser, setSignedInUser] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    const trimmed = identifier.trim();
    const digitsOnly = trimmed.replace(/\D/g, '');

    if (!EMAIL_PATTERN.test(trimmed) && digitsOnly.length !== 10) {
      nextErrors.identifier = 'Enter a valid email address or 10-digit mobile number.';
    }
    if (password.trim().length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSignedInUser({ role, identifier: trimmed, rememberMe });
    setPassword('');
    showToast?.(`Signed in as ${trimmed} (${role}).`);
  };

  const handleForgotSubmit = (event) => {
    event.preventDefault();
    if (!EMAIL_PATTERN.test(resetEmail.trim())) {
      setResetMessage('Please enter a valid registered email address.');
      return;
    }
    setResetMessage(`Password reset link prepared for ${resetEmail.trim()}.`);
    setResetEmail('');
  };

  return (
    <div className="space-y-5">
      {signedInUser && (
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
                Welcome back, {signedInUser.identifier}
              </p>
              <p className="text-[12px] text-slate-600">
                Role: {signedInUser.role} • Portal session verified.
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

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Clean Role Pill Selector */}
        <div>
          <p className="mb-2 text-[13px] font-medium text-slate-700">Continue as</p>
          <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-100/90 p-1">
            {ROLES.map((item) => {
              const Icon = item.icon;
              const isSelected = role === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setRole(item.id)}
                  aria-pressed={isSelected}
                  className={`flex h-10 items-center justify-center gap-2 rounded-lg px-2.5 text-[13px] font-medium transition-all ${
                    isSelected
                      ? 'bg-white text-[#012954] shadow-xs ring-1 ring-slate-200/80'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${isSelected ? 'text-blue-600' : 'text-slate-400'}`}
                    aria-hidden="true"
                  />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Email or Mobile */}
        <div>
          <label
            htmlFor="login-identifier"
            className="mb-1.5 block text-[13px] font-medium text-slate-700"
          >
            Email Address or Mobile Number
          </label>
          <div className="relative">
            <Mail
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="login-identifier"
              type="text"
              autoComplete="username"
              value={identifier}
              onChange={(e) => {
                setIdentifier(e.target.value);
                if (errors.identifier) setErrors((p) => ({ ...p, identifier: '' }));
              }}
              placeholder="name@example.com or 9876543210"
              aria-invalid={Boolean(errors.identifier)}
              aria-describedby={errors.identifier ? 'login-identifier-err' : undefined}
              className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/50 pr-3.5 pl-10 text-[14px] text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-600/10 focus:outline-none"
            />
          </div>
          {errors.identifier && (
            <p id="login-identifier-err" className="mt-1.5 text-[12px] text-rose-600">
              {errors.identifier}
            </p>
          )}
        </div>

        {/* Password */}
        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label
              htmlFor="login-password"
              className="block text-[13px] font-medium text-slate-700"
            >
              Password
            </label>
            <button
              type="button"
              onClick={() => {
                setShowForgotBox((prev) => !prev);
                setResetMessage('');
              }}
              className="text-[12px] font-semibold text-blue-600 hover:text-blue-700 hover:underline"
            >
              {showForgotBox ? 'Hide reset' : 'Forgot password?'}
            </button>
          </div>

          <div className="relative">
            <Lock
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors((p) => ({ ...p, password: '' }));
              }}
              placeholder="Enter your password"
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? 'login-password-err' : undefined}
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
          {errors.password && (
            <p id="login-password-err" className="mt-1.5 text-[12px] text-rose-600">
              {errors.password}
            </p>
          )}
        </div>

        {/* Keep Signed In */}
        <div className="flex items-center justify-between gap-3">
          <label
            htmlFor="login-remember"
            className="inline-flex cursor-pointer items-center gap-2 text-[13px] text-slate-600"
          >
            <input
              id="login-remember"
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
            />
            <span>Keep me signed in</span>
          </label>
        </div>

        <button
          type="submit"
          className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#012954] px-5 text-[14px] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-600"
        >
          <span>Sign In to Portal</span>
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
            aria-hidden="true"
          />
        </button>
      </form>

      {/* Inline Password Recovery Box */}
      {showForgotBox && (
        <form
          onSubmit={handleForgotSubmit}
          noValidate
          className="animate-card-reveal rounded-xl border border-blue-200/80 bg-blue-50/60 p-4"
        >
          <div className="flex items-center gap-2 text-[13px] font-semibold text-slate-900">
            <KeyRound className="h-4 w-4 text-blue-600" aria-hidden="true" />
            <span>Recover Password</span>
          </div>
          <p className="mt-1 text-[12px] text-slate-600">
            Enter your registered email address to receive a password reset link.
          </p>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <input
              type="email"
              aria-label="Registered email for password reset"
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
              placeholder="registered@example.com"
              className="h-10 flex-1 rounded-lg border border-slate-200 bg-white px-3 text-[13px] text-slate-900 focus:border-blue-600 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg bg-blue-600 px-4 text-[13px] font-medium text-white hover:bg-blue-700"
            >
              Send Reset Link
            </button>
          </div>
          {resetMessage && (
            <p className="mt-2 text-[12px] font-medium text-blue-700">{resetMessage}</p>
          )}
        </form>
      )}

      <p className="border-t border-slate-100 pt-4 text-center text-[13px] text-slate-600">
        New to FeeFlex?{' '}
        <Link to="/signup" className="font-semibold text-blue-600 hover:underline">
          Create your free account →
        </Link>
      </p>
    </div>
  );
}
