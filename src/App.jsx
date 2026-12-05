import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import PublicLayout from '@/layouts/PublicLayout';

const HomePage = lazy(() => import('@/pages/public/Home/HomePage'));
const TutorsPage = lazy(() => import('@/pages/public/Tutors/TutorsPage'));
const ServicesPage = lazy(() => import('@/pages/public/Services/ServicesPage'));
const ContactPage = lazy(() => import('@/pages/public/Contact/ContactPage'));
const AboutPage = lazy(() => import('@/pages/public/About/AboutPage'));
const HowItWorksPage = lazy(() => import('@/pages/public/HowItWorks/HowItWorksPage'));
const WhyFeeFlexPage = lazy(() => import('@/pages/public/WhyFeeFlex/WhyFeeFlexPage'));
const TutorProcessPage = lazy(() => import('@/pages/public/TutorProcess/TutorProcessPage'));
const InfoPage = lazy(() => import('@/pages/public/StaticInfo/InfoPage'));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <PublicLayout>
        <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/tutors" element={<TutorsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/why-feeflex" element={<WhyFeeFlexPage />} />
            <Route path="/tutor-process" element={<TutorProcessPage />} />
            <Route path="/privacy" element={<InfoPage pageKey="privacy" />} />
            <Route path="/terms" element={<InfoPage pageKey="terms" />} />
            <Route path="/refund" element={<InfoPage pageKey="refund" />} />
            <Route path="/disclaimer" element={<InfoPage pageKey="disclaimer" />} />
            <Route path="/faqs" element={<InfoPage pageKey="faqs" />} />
            <Route path="*" element={<Navigate to="/tutors" replace />} />
          </Routes>
        </Suspense>
      </PublicLayout>
    </BrowserRouter>
  );
}
