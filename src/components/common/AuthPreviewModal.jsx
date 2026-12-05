import { useState } from 'react';
import { LockKeyhole, Sparkles } from 'lucide-react';
import Modal from '@/components/ui/Modal';

/**
 * Clean static preview modal for Sign Up & Log In header actions.
 */
export default function AuthPreviewModal({ mode, onClose, onSuccess }) {
  const [role, setRole] = useState('Student / Parent');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');

  const isSignUp = mode === 'signup';

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email.trim() || !email.includes('@') || password.trim().length < 4) {
      setError('Please enter a valid email and password (4+ characters).');
      return;
    }
    setError('');
    onClose();
    onSuccess?.(
      isSignUp
        ? `Demo account preview created for ${fullName || email} (${role}).`
        : `Welcome back! Signed in as ${email} (Static Preview).`
    );
  };

  return (
    <Modal
      isOpen={Boolean(mode)}
      onClose={onClose}
      title={isSignUp ? 'Create Your FeeFlex Account' : 'Log In to FeeFlex'}
      subtitle="Static web preview — authentication & payment gateway connect in the next phase."
      size="sm"
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {isSignUp && (
          <>
            <div>
              <label
                htmlFor="auth-role"
                className="mb-1.5 block text-[13px] font-medium text-slate-700"
              >
                I am a
              </label>
              <select
                id="auth-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] text-slate-900 focus:border-blue-600 focus:outline-none"
              >
                <option value="Student / Parent">Student / Parent</option>
                <option value="Tutor">Tutor</option>
                <option value="Coaching Institute">Coaching Institute</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="auth-name"
                className="mb-1.5 block text-[13px] font-medium text-slate-700"
              >
                Full Name
              </label>
              <input
                id="auth-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
              />
            </div>
          </>
        )}

        <div>
          <label
            htmlFor="auth-email"
            className="mb-1.5 block text-[13px] font-medium text-slate-700"
          >
            Email Address
          </label>
          <input
            id="auth-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="auth-password"
            className="mb-1.5 block text-[13px] font-medium text-slate-700"
          >
            Password
          </label>
          <input
            id="auth-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-[14px] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
          />
        </div>

        {error && <p className="text-[12px] text-rose-600">{error}</p>}

        <div className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-[12px] text-slate-600">
          <LockKeyhole className="h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
          <span>PG & role dashboards are ready for backend integration.</span>
        </div>

        <button
          type="submit"
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-[14px] font-medium text-white transition-colors hover:bg-blue-700"
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          <span>{isSignUp ? 'Continue Sign Up' : 'Log In'}</span>
        </button>
      </form>
    </Modal>
  );
}
