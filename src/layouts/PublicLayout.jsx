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
import EnquiryModal from '@/features/tutor-discovery/EnquiryModal';
import AuthPreviewModal from '@/components/common/AuthPreviewModal';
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
  { label: 'Find Tutors', to: '/tutors' },
  { label: 'How it Works', to: '/services' },
  { label: 'Tutor Process', to: '/services' },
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
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [authMode, setAuthMode] = useState(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('All Locations');

  const layoutContextValue = {
    openEnquiryModal: () => setEnquiryOpen(true),
    openAuthModal: (mode) => setAuthMode(mode || 'signup'),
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
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:h-[72px] lg:px-8">
          <Link
            to="/"
            className="flex shrink-0 items-center rounded-lg transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-2 motion-reduce:transition-none motion-reduce:hover:scale-100"
            aria-label="FeeFlex Home"
          >
            <img
              src="/logo.png"
              alt="FeeFlex — Find Tutors. Pay Smart."
              className="h-9 w-auto object-contain sm:h-10"
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1.5 lg:flex"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `group relative inline-flex h-10 items-center rounded-lg px-3.5 text-[14px] font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-blue-50/75 text-blue-700'
                      : 'text-slate-600 hover:bg-slate-100/75 hover:text-blue-700'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-3 bottom-1.5 h-0.5 origin-center rounded-full transition-transform duration-200 ease-out motion-reduce:transition-none ${
                        isActive
                          ? 'scale-x-100 bg-blue-600'
                          : 'scale-x-0 bg-blue-600/80 group-hover:scale-x-100'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <button
              type="button"
              onClick={() => setAuthMode('signup')}
              className="inline-flex h-10 items-center justify-center rounded-lg border border-blue-200/90 bg-blue-50/80 px-4 text-[14px] font-medium text-blue-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-100/80 hover:shadow-xs motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              Sign Up
            </button>
            <button
              type="button"
              onClick={() => setAuthMode('login')}
              className="inline-flex h-10 items-center justify-center rounded-lg bg-slate-900 px-4 text-[14px] font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-600 hover:shadow-[0_6px_16px_-4px_rgba(37,99,235,0.4)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              Log In
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `inline-flex h-11 items-center rounded-lg px-3 text-[14px] font-medium ${
                      isActive
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAuthMode('signup');
                }}
                className="inline-flex h-10 items-center justify-center rounded-lg border border-blue-200 bg-blue-50 px-4 text-[14px] font-medium text-blue-700"
              >
                Sign Up
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAuthMode('login');
                }}
                className="inline-flex h-10 items-center justify-center rounded-lg bg-slate-900 px-4 text-[14px] font-medium text-white"
              >
                Log In
              </button>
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
        onClick={() => setEnquiryOpen(true)}
        className="fixed top-1/2 right-0 z-30 hidden -translate-y-1/2 items-center gap-2 rounded-l-xl bg-slate-900 px-3 py-4 text-[13px] font-semibold tracking-wide text-white shadow-lg transition-colors hover:bg-blue-600 md:flex"
        style={{ writingMode: 'vertical-rl' }}
      >
        <span>Enquiry for Tuition</span>
      </button>

      <button
        type="button"
        onClick={() => setEnquiryOpen(true)}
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

      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        onSubmitted={(msg) => setToastMessage(msg)}
      />

      <AuthPreviewModal
        mode={authMode}
        onClose={() => setAuthMode(null)}
        onSuccess={(msg) => setToastMessage(msg)}
      />

      <Toast message={toastMessage} onDismiss={() => setToastMessage('')} />
    </div>
  );
}
