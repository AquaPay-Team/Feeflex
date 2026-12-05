import { useEffect, useState } from 'react';

/**
 * Glassmorphic Auth / Tutor Registration Modal.
 *
 * @param {object} props
 * @param {boolean} props.isOpen
 * @param {'login' | 'signup' | 'tutor'} props.initialMode
 * @param {() => void} props.onClose
 * @param {(message: string) => void} props.onShowToast
 */
export default function AuthModal({ isOpen, initialMode, onClose, onShowToast }) {
  const [mode, setMode] = useState(initialMode);
  const [role, setRole] = useState('Student / Parent');
  const [fullName, setFullName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    setMode(initialMode);
    if (initialMode === 'tutor') {
      setRole('Tutor');
    } else {
      setRole('Student / Parent');
    }
  }, [initialMode, isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isLogin = mode === 'login';

  const handleSubmit = (event) => {
    event.preventDefault();
    setFullName('');
    setIdentifier('');
    setPassword('');
    onClose();
    onShowToast('Welcome to FeeFlex Education! Your profile session is ready.');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-heading"
      onClick={onClose}
    >
      <div
        className="glass-card-elevated rounded-3xl max-w-md w-full p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center text-sm font-bold cursor-pointer"
        >
          ✕
        </button>

        <div className="flex gap-2 mb-5 p-1 rounded-xl bg-slate-100/80">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`w-1/2 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              isLogin
                ? 'bg-white text-[#012954] shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Log In
          </button>
          <button
            type="button"
            onClick={() => setMode('signup')}
            className={`w-1/2 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              !isLogin
                ? 'bg-white text-[#012954] shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Sign Up / Tutor Profile
          </button>
        </div>

        <h3 id="auth-modal-heading" className="font-display text-2xl font-extrabold text-slate-900 mb-1">
          {isLogin
            ? 'Welcome Back'
            : mode === 'tutor'
              ? 'Create Free Tutor Profile'
              : 'Create Your Account'}
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 mb-5">
          {isLogin
            ? 'Access your FeeFlex dashboard, demo schedules, and messages.'
            : 'Join thousands of verified tutors and learners across India.'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {!isLogin && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  I am joining as
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                >
                  <option value="Student / Parent">Student / Parent</option>
                  <option value="Tutor">Educator / Home Tutor</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Email or Mobile Number *
            </label>
            <input
              type="text"
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="you@example.com"
              className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Password *</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="glass-input w-full rounded-xl px-3.5 py-2.5 text-sm"
            />
          </div>
          <button
            type="submit"
            className="btn-primary-gradient w-full py-3 rounded-xl text-white font-semibold text-sm mt-2 cursor-pointer"
          >
            {isLogin ? 'Log In to FeeFlex' : 'Create Profile Now'}
          </button>
        </form>
      </div>
    </div>
  );
}
