import { useEffect, useState } from 'react';
import { Layers, ShieldCheck } from 'lucide-react';
import { SERVICES_DATA, SERVICES_HERO } from '@/data/servicesData';
import ServiceCard from '@/features/services/ServiceCard';
import ServiceSidebar from '@/features/services/ServiceSidebar';

/**
 * Modern glassmorphic Services page:
 * - Distinct animated service-ecosystem hero background
 * - Shows Left Sidebar alongside Card 01 at initial top position
 * - On scroll down, smoothly hides Left Sidebar and expands Card 01 across full screen width,
 *   followed by wide 2-column Bento layout (Cards 02 & 03) and flagship full-width Card 04.
 */
export default function ServicesPage() {
  const [activeSectionId, setActiveSectionId] = useState(SERVICES_DATA[0].id);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled((prev) => {
        if (!prev && y > 380) return true;
        if (prev && y < 200) return false;
        return prev;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleJumpToSection = (sectionId) => {
    setActiveSectionId(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const firstService = SERVICES_DATA[0];
  const middleServices = SERVICES_DATA.slice(1, 3);
  const finalService = SERVICES_DATA[3];

  return (
    <main className="animate-page-enter relative min-h-screen overflow-x-clip bg-gradient-to-br from-slate-100 via-indigo-50/40 to-emerald-50/40 pb-16">
      {/* Subtle ambient washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-indigo-200/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-56 -left-24 h-96 w-96 rounded-full bg-emerald-200/25 blur-3xl"
      />

      {/* Distinct Animated Services Hero Banner */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white/75 backdrop-blur-xl">
        <img
          src="/images/services-hero-bg.svg"
          alt=""
          aria-hidden="true"
          className="animate-services-bg pointer-events-none absolute inset-0 h-full w-full object-cover object-right select-none motion-reduce:animate-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/95 via-white/75 to-transparent"
        />

        <div className="relative mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-wider text-indigo-700 uppercase">
              <span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-indigo-600" />
              <span>{SERVICES_HERO.eyebrow}</span>
            </div>

            <h1 className="mt-3 font-display text-[32px] leading-tight font-bold tracking-tight text-slate-900 sm:text-[40px]">
              {SERVICES_HERO.title}
            </h1>

            <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600 sm:text-[16px]">
              {SERVICES_HERO.subtitle}
            </p>

            <div className="mt-5 inline-flex flex-wrap items-center divide-y divide-slate-300/70 rounded-lg border border-slate-300/70 bg-white/45 backdrop-blur-xs sm:divide-x sm:divide-y-0">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] text-slate-700 tabular-nums">
                <Layers className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                <span>
                  <strong className="font-semibold text-slate-900">{SERVICES_DATA.length}</strong> Core Pillars
                </span>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 text-[13px] text-slate-700">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                <span>Transparent Ecosystem</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main 1440px Layout */}
      <div className="relative mx-auto max-w-[1440px] space-y-6 px-4 pt-6 sm:px-6 lg:px-8">
        {/* Row 1: Left Sidebar visible at top; on scroll down sidebar hides & Card 01 expands full-width */}
        <div className="flex flex-col lg:flex-row lg:items-start">
          <aside
            aria-label="Services navigation"
            className={`hidden overflow-hidden transition-all duration-300 ease-out motion-reduce:transition-none lg:block ${
              isScrolled
                ? 'pointer-events-none mr-0 w-0 max-w-0 opacity-0'
                : 'mr-6 w-[290px] shrink-0 opacity-100 xl:w-[320px]'
            }`}
          >
            <div className="w-[290px] xl:w-[320px]">
              <ServiceSidebar
                services={SERVICES_DATA}
                activeSectionId={activeSectionId}
                onJumpToSection={handleJumpToSection}
              />
            </div>
          </aside>

          <div className="min-w-0 flex-1 transition-all duration-300 ease-out">
            <ServiceCard service={firstService} animationIndex={0} />
          </div>
        </div>

        {/* Row 2: Cards 02 & 03 side-by-side full-width Bento layout */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          {middleServices.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              animationIndex={index + 1}
              layout="stacked"
            />
          ))}
        </div>

        {/* Row 3: Card 04 Full-Width Flagship Fee & PG Showcase */}
        {finalService && (
          <ServiceCard service={finalService} animationIndex={3} />
        )}
      </div>
    </main>
  );
}
