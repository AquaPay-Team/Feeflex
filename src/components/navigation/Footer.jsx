import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SERVING_AREA_GRID } from '@/data/landingData.js';
import { ROUTES } from '@/routes/routeConfig.js';

/**
 * Modern dark glassmorphic footer matching the exact FeeFlex layout.
 *
 * @param {object} props
 * @param {(city: string) => void} props.onQuickSelectLocation
 * @param {() => void} props.onOpenEnquiryModal
 * @param {(message: string) => void} props.onShowToast
 */
export default function Footer({ onQuickSelectLocation, onOpenEnquiryModal, onShowToast }) {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (event) => {
    event.preventDefault();
    setEmail('');
    onShowToast('Subscribed! You will receive the latest FeeFlex study updates.');
  };

  return (
    <footer
      id="footer"
      className="mt-10 pt-12 pb-8 px-4 sm:px-6 glass-footer text-slate-300"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Column 1: SERVING AREA */}
          <div>
            <h4 className="font-display font-bold text-sm tracking-[0.14em] text-white uppercase mb-5">
              SERVING AREA
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-slate-400">
              {SERVING_AREA_GRID.map((city) => (
                <a
                  key={city}
                  href="#search-tutors"
                  onClick={() => onQuickSelectLocation(city)}
                  className="hover:text-sky-400 transition-colors"
                >
                  {city}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: QUICK LINKS */}
          <div>
            <h4 className="font-display font-bold text-sm tracking-[0.14em] text-white uppercase mb-5">
              QUICK LINKS
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="#home" className="hover:text-sky-400 transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#tutor-process" className="hover:text-sky-400 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#tutor-process" className="hover:text-sky-400 transition-colors">
                  How it Works
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-sky-400 transition-colors">
                  Why FeeFlex Education
                </a>
              </li>
              <li>
                <a href="#tutor-process" className="hover:text-sky-400 transition-colors">
                  Tutor Process
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenEnquiryModal()}
                  className="hover:text-sky-400 transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: PRIVACY & COMPLIANCE */}
          <div>
            <h4 className="font-display font-bold text-sm tracking-[0.14em] text-white uppercase mb-5">
              PRIVACY &amp; COMPLIANCE
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400 mb-5">
              <li>
                <Link
                  to={ROUTES.PUBLIC.PRIVACY_POLICY}
                  className="hover:text-sky-400 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <a
                  href="#footer"
                  onClick={() => onShowToast('Terms of Service document opened.')}
                  className="hover:text-sky-400 transition-colors"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="#footer"
                  onClick={() => onShowToast('Refund & Cancellation Policy opened.')}
                  className="hover:text-sky-400 transition-colors"
                >
                  Refund &amp; Cancellation
                </a>
              </li>
              <li>
                <a
                  href="#footer"
                  onClick={() => onShowToast('Disclaimer notice opened.')}
                  className="hover:text-sky-400 transition-colors"
                >
                  Disclaimer
                </a>
              </li>
              <li>
                <a
                  href="#footer"
                  onClick={() => onShowToast('Frequently Asked Questions opened.')}
                  className="hover:text-sky-400 transition-colors"
                >
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: NEWSLETTER */}
          <div>
            <h4 className="font-display font-bold text-sm tracking-[0.14em] text-white uppercase mb-5">
              NEWSLETTER
            </h4>
            <p className="text-sm text-slate-300 mb-3">
              Subscribe to get our latest updates <span className="text-rose-400">*</span>
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <input
                type="email"
                id="newsletter-email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-sky-400 focus:bg-white/15 transition-all"
              />
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#012954] hover:bg-[#023870] border border-white/15 text-white font-semibold text-sm shadow-lg shadow-[#012954]/25 transition-all cursor-pointer"
              >
                Send
              </button>
            </form>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p className="text-center sm:text-left">FeeFlex © Copyright 2026 All Rights Reserved</p>
          <div className="flex items-center gap-4">
            <span className="text-slate-500">Empowering Verified Home &amp; Online Tutoring</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
