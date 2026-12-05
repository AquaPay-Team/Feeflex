import Reveal from '@/components/common/Reveal.jsx';

/**
 * Minimalistic 3-step Tutor Process section with hairline dividers and subtle hover focus.
 *
 * @param {object} props
 * @param {(mode: 'tutor') => void} props.onOpenAuthModal
 */
export default function TutorProcessSection({ onOpenAuthModal }) {
  return (
    <section id="tutor-process" className="py-12 px-3 sm:px-5 max-w-[1440px] mx-auto">
      <Reveal variant="fade-up">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#012954]/80">
            For Educators
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mt-2">
            Tutor Process
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Start receiving verified student enquiries in three simple steps.
          </p>
        </div>
      </Reveal>

      <Reveal variant="fade-scale" delay={80}>
        <div className="glass-card rounded-3xl p-2 sm:p-3">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200/70">
            {/* Step 01 */}
            <div className="group px-6 py-7 sm:px-8 sm:py-8 rounded-2xl transition-colors duration-200 hover:bg-white/60 text-center flex flex-col items-center">
              <span className="text-[11px] font-semibold tracking-[0.16em] text-slate-400 mb-3">
                STEP 01
              </span>
              <div className="text-[#012954] transition-transform duration-200 group-hover:scale-105">
                <svg className="w-10 h-10" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                  <path
                    d="M24 8c-3.9 0-6.8 2.9-6.8 7.2 0 4.2 3 7.6 6.8 7.6s6.8-3.4 6.8-7.6C30.8 10.9 27.9 8 24 8Z"
                    stroke="currentColor"
                    strokeWidth="2.2"
                  />
                  <path
                    d="M17.3 13.8c1.6-3.8 5.2-5.6 8.8-5.3 2.9.2 4.6 2 4.8 4.4-2.8-1-5.8-.5-8.5.7-1.6.7-3.4.9-5.1.2Z"
                    fill="currentColor"
                  />
                  <path
                    d="M11.5 39c.6-6.2 4.9-10.2 10.2-11.2L24 33l2.3-5.2c5.3 1 9.6 5 10.2 11.2H11.5Z"
                    fill="currentColor"
                  />
                  <path d="M24 27.5 22.3 33 24 37l1.7-4-1.7-5.5Z" fill="#FFFFFF" />
                </svg>
              </div>
              <h3 className="font-display text-lg font-semibold text-slate-900 mt-4 mb-2">
                Create Free Profile
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed max-w-[280px]">
                Add your contact details, city, qualifications, and credentials to highlight your profile.
              </p>
            </div>

            {/* Step 02 */}
            <div className="group px-6 py-7 sm:px-8 sm:py-8 rounded-2xl transition-colors duration-200 hover:bg-white/60 text-center flex flex-col items-center">
              <span className="text-[11px] font-semibold tracking-[0.16em] text-slate-400 mb-3">
                STEP 02
              </span>
              <div className="text-[#012954] transition-transform duration-200 group-hover:scale-105">
                <svg className="w-10 h-10" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                  <path
                    d="M11 10h20v24l-5 4H11V10Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path d="M26 38v-4h5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                  <path
                    d="M15.5 16h11M15.5 21h11M15.5 26h7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="17.5" cy="31.5" r="3" stroke="currentColor" strokeWidth="1.8" />
                  <path
                    d="M27 29.5 36.5 16l2.5 1.8L29.5 31.3 25.8 33l1.2-3.5Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <h3 className="font-display text-lg font-semibold text-slate-900 mt-4 mb-2">
                Get Student Enquiries
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed max-w-[280px]">
                Verify with FeeFlex Education to receive enquiries on mobile and email, and schedule demo classes.
              </p>
            </div>

            {/* Step 03 */}
            <div className="group px-6 py-7 sm:px-8 sm:py-8 rounded-2xl transition-colors duration-200 hover:bg-white/60 text-center flex flex-col items-center">
              <span className="text-[11px] font-semibold tracking-[0.16em] text-slate-400 mb-3">
                STEP 03
              </span>
              <div className="text-[#012954] transition-transform duration-200 group-hover:scale-105">
                <svg className="w-10 h-10" viewBox="0 0 48 48" fill="currentColor" aria-hidden="true">
                  <path d="M15 11h18v3.6H26.4c1.3 1.2 2.2 2.8 2.5 4.6H33v3.6h-4.1c-.6 4.4-4 7.5-8.9 7.8l9.2 8.4h-5.3l-9.9-9.1v-2.9h4.6c3.2 0 5.5-1.6 6.1-4.2H15v-3.6h9.5c-.6-2.5-2.7-4.6-6.2-4.6H15V11Z" />
                </svg>
              </div>
              <h3 className="font-display text-lg font-semibold text-slate-900 mt-4 mb-2">
                Earn Handsome Income
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed max-w-[280px]">
                Connect with motivated students nearby and grow a steady, reliable tutoring income.
              </p>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Minimal Bottom CTA */}
      <Reveal variant="fade-up" delay={140}>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 text-center">
          <span className="text-sm text-slate-500">Reach out to more students</span>
          <button
            type="button"
            onClick={() => onOpenAuthModal('tutor')}
            className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#012954] hover:bg-[#023870] text-white font-medium text-sm shadow-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Create your profile now</span>
            <svg
              className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </Reveal>
    </section>
  );
}
