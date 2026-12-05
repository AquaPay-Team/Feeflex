import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import feeflexLogo from '@/assets/images/feeflex-logo.png';
import { NAV_LINKS } from '@/data/landingData.js';
import { ROUTES } from '@/routes/routeConfig.js';

/**
 * Floating glassmorphic navbar matching the exact FeeFlex design.
 *
 * @param {object} props
 * @param {(mode: 'login' | 'signup' | 'tutor') => void} props.onOpenAuthModal
 */
export default function Navbar({ onOpenAuthModal }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === ROUTES.PUBLIC.HOME;

  const resolveHref = (href) => (isHome ? href : `/${href}`);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-2 z-40 px-3 sm:px-5 max-w-[1440px] mx-auto">
      <nav className="glass-nav rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to={ROUTES.PUBLIC.HOME} className="flex items-center group" aria-label="FeeFlex Education Home">
          <img
            src={feeflexLogo}
            alt="FeeFlex — Find Tutors. Pay Smart."
            className="h-9 sm:h-10 w-auto object-contain mix-blend-multiply group-hover:scale-[1.02] transition-transform"
          />
        </Link>

        {/* Desktop Navigation Links */}
        <ul className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              {item.active && isHome ? (
                <a
                  href={resolveHref(item.href)}
                  className="text-[#012954] font-semibold relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:rounded-full after:bg-[#012954]"
                >
                  {item.label}
                </a>
              ) : (
                <a href={resolveHref(item.href)} className="hover:text-[#012954] transition-colors">
                  {item.label}
                </a>
              )}
            </li>
          ))}
        </ul>

        {/* Auth Buttons & Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenAuthModal('signup')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-[#012954] bg-white/55 hover:bg-white/85 backdrop-blur-md border border-white/80 rounded-xl shadow-xs transition-all cursor-pointer"
          >
            Sign Up
          </button>
          <button
            type="button"
            onClick={() => onOpenAuthModal('login')}
            className="btn-primary-gradient inline-flex items-center justify-center px-4 sm:px-5 py-2 text-sm font-semibold text-white rounded-xl cursor-pointer"
          >
            Log In
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            className="md:hidden p-2 rounded-xl bg-white/70 border border-slate-200/70 text-slate-700 hover:bg-white cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div className="md:hidden mt-2 glass-card-elevated rounded-2xl p-4 space-y-2">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={resolveHref(item.href)}
              onClick={handleLinkClick}
              className={
                item.active && isHome
                  ? 'block px-3 py-2 rounded-xl text-sm font-semibold text-[#012954] bg-[#012954]/10'
                  : 'block px-3 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-white/80'
              }
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2 border-t border-slate-200/60 flex gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAuthModal('signup');
              }}
              className="w-1/2 py-2 text-sm font-semibold text-[#012954] bg-white/80 border border-slate-200 rounded-xl cursor-pointer"
            >
              Sign Up
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAuthModal('login');
              }}
              className="w-1/2 py-2 text-sm font-semibold text-white btn-primary-gradient rounded-xl cursor-pointer"
            >
              Log In
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
