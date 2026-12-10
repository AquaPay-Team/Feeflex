import { createContext, useContext, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ArrowUp,
  Menu,
  MessageSquareText,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import { SERVING_AREAS } from '@/data/tutorsData';
import Toast from '@/components/feedback/Toast';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Company', to: '/about' },
  { label: 'Tutors', to: '/tutors' },
  { label: 'Services', to: '/services' },
  { label: 'Contact Us', to: '/contact' },
];

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Why FeeFlex Education', to: '/why-feeflex' },
  { label: 'Tutor Process', to: '/tutor-process' },
  { label: 'Contact', to: '/contact' },
];

const COMPLIANCE_LINKS = [
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Terms of Service', to: '/terms' },
  { label: 'Refund & Cancellation', to: '/refund' },
  { label: 'Disclaimer', to: '/disclaimer' },
  { label: 'FAQs', to: '/faqs' },
];

const PublicLayoutContext = createContext(null);

export function usePublicLayout() {
  return useContext(PublicLayoutContext);
}

/**
 * Shared public layout shell with FeeFlex logo navbar, mobile drawer, floating enquiry tab, and footer.
 */
export default function PublicLayout({ children }) {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('All Locations');

  const layoutContextValue = {
    openEnquiryModal: () => navigate('/signup'),
    openAuthModal: (mode) => navigate(mode === 'login' ? '/login' : '/signup'),
    showToast: (msg) => setToastMessage(msg),
    selectedLocation,
    setSelectedLocation,
  };

  const handleNewsletterSubmit = (event) => {
    event.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) {
      setToastMessage('Please enter a valid email address for newsletter updates.');
      return;
    }
    setToastMessage(`Subscribed ${newsletterEmail.trim()} to FeeFlex updates!`);
    setNewsletterEmail('');
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F1F5F9] text-slate-900">

      <header className="mx-5 sticky top-2 z-50 rounded-xl border-b border-white/50 bg-white/5 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur-2xl">
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">

          {/* Logo */}
          <Link
            to="/"
            className="flex shrink-0 items-center rounded-xl transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-2"
            aria-label="FeeFlex Home"
          >
            <img
              src="/logo.png"
              alt="FeeFlex — Find Tutors. Pay Smart."
              className="h-9 w-auto object-contain sm:h-10"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-full border border-white/80 bg-white/40 p-1 shadow-sm ring-1 ring-slate-200/50 lg:flex"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `group relative inline-flex h-10 items-center rounded-full px-4 text-[13px] font-medium transition-all duration-300 ${isActive
                    ? 'bg-white text-blue-700 shadow-sm ring-1 ring-slate-200/70'
                    : 'text-slate-600 hover:bg-white/70 hover:text-blue-700'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <Link
              to="/signup"
              className="inline-flex h-10 items-center justify-center rounded-full border border-blue-200/80 bg-white/50 px-5 text-[13px] font-semibold text-blue-700 shadow-sm transition-all duration-300 hover:border-blue-300 hover:bg-blue-50/80"
            >
              Sign Up
            </Link>

            <Link
              to="/login"
              className="inline-flex h-10 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-blue-500 px-5 text-[13px] font-semibold text-white shadow-[0_4px_14px_rgba(37,99,235,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_7px_20px_rgba(37,99,235,0.28)]"
            >
              Log In
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/80 bg-white/60 text-slate-700 shadow-sm ring-1 ring-slate-200/60 transition-all hover:bg-white lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="border-t border-white/70 bg-white/75 px-4 py-5 shadow-[0_12px_25px_rgba(15,23,42,0.06)] backdrop-blur-2xl lg:hidden">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex h-11 items-center rounded-xl px-4 text-sm font-medium transition-all ${isActive
                      ? 'bg-blue-50/90 text-blue-700 shadow-sm'
                      : 'text-slate-700 hover:bg-white/80 hover:text-blue-700'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-200/60 pt-4">
              <Link
                to="/signup"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex h-11 items-center justify-center rounded-xl border border-blue-200 bg-white/70 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50"
              >
                Sign Up
              </Link>

              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex h-11 items-center justify-center rounded-xl bg-blue-600 text-sm font-semibold text-white shadow-md shadow-blue-600/15 transition-colors hover:bg-blue-700"
              >
                Log In
              </Link>
            </div>
          </div>
        )}
      </header>


      <PublicLayoutContext.Provider value={layoutContextValue}>
        <div className="flex-1">{children}</div>
      </PublicLayoutContext.Provider>

      {/* Right-edge sticky Enquiry for Tuition trigger (desktop vertical tab + mobile pill) */}
      <button
        type="button"
        onClick={() => navigate('/signup')}
        className="fixed top-1/2 right-0 z-30 hidden -translate-y-1/2 items-center gap-2 rounded-l-xl bg-slate-900 px-3 py-4 text-[13px] font-semibold tracking-wide text-white shadow-lg transition-colors hover:bg-blue-600 md:flex"
        style={{ writingMode: 'vertical-rl' }}
      >
        <span>Enquiry for Tuition</span>
      </button>

      <button
        type="button"
        onClick={() => navigate('/signup')}
        className="fixed right-4 bottom-5 z-30 inline-flex h-11 items-center gap-2 rounded-full bg-blue-600 px-4 text-[13px] font-semibold text-white shadow-lg transition-colors hover:bg-blue-700 md:hidden"
      >
        <MessageSquareText className="h-4 w-4" aria-hidden="true" />
        <span>Enquiry</span>
      </button>

      <footer className="border-t border-slate-800 bg-slate-900 text-slate-300">
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <h2 className="font-display text-[13px] font-semibold tracking-wider text-white uppercase">
                Serving Area
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-[13px]">
                {SERVING_AREAS.slice(0, 12).map((city) => (
                  <button
                    key={city}
                    type="button"
                    onClick={() => navigate(`/tutors?city=${encodeURIComponent(city)}`)}
                    className="text-left text-slate-300 transition-colors hover:text-white"
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-3">
              <h2 className="font-display text-[13px] font-semibold tracking-wider text-white uppercase">
                Quick Links
              </h2>
              <ul className="mt-4 space-y-2 text-[13px]">
                {QUICK_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                      className="text-slate-300 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h2 className="font-display text-[13px] font-semibold tracking-wider text-white uppercase">
                Privacy & Compliance
              </h2>
              <ul className="mt-4 space-y-2 text-[13px]">
                {COMPLIANCE_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                      className="text-slate-300 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-2 text-[12px] font-medium text-slate-200 tabular-nums">
                <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span>Website Visitors: 9,82,560</span>
              </div>
            </div>

            <div className="lg:col-span-3">
              <h2 className="font-display text-[13px] font-semibold tracking-wider text-white uppercase">
                Newsletter
              </h2>
              <p className="mt-4 text-[13px] text-slate-300">
                Subscribe to get our latest tutor openings and payment gateway launch updates.
              </p>

              <form onSubmit={handleNewsletterSubmit} className="mt-3 space-y-2.5" noValidate>
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address for newsletter
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="h-11 w-full rounded-lg border border-slate-700 bg-slate-800 px-3 text-[14px] text-white placeholder:text-slate-400 focus:border-blue-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 text-[13px] font-medium text-white transition-colors hover:bg-blue-500"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Subscribe</span>
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 bg-slate-950/60">
          <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-4 py-4 text-[12px] text-slate-400 sm:flex-row sm:px-6 lg:px-8">
            <p>FeeFlex © Copyright 2026 All Rights Reserved • Find Tutors. Pay Smart.</p>

            <button
              type="button"
              onClick={handleScrollTop}
              aria-label="Scroll back to top"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 text-[12px] font-medium text-slate-200 transition-colors hover:bg-slate-700"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>
      </footer>

      <Toast message={toastMessage} onDismiss={() => setToastMessage('')} />
    </div>
  );
}
