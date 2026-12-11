
import { Suspense, lazy, useEffect } from 'react';
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';

import ErrorBoundary from '@/components/feedback/ErrorBoundary';
import PublicLayout from '@/layouts/PublicLayout';

// Public Pages
const HomePage = lazy(() => import('@/pages/public/Home/HomePage'));
const TutorsPage = lazy(() => import('@/pages/public/Tutors/TutorsPage'));
const SearchTutorsPage = lazy(() => import('@/pages/public/Tutors/SearchTutorsPage'));
const ServicesPage = lazy(() => import('@/pages/public/Services/ServicesPage'));
const ContactPage = lazy(() => import('@/pages/public/Contact/ContactPage'));
const AboutPage = lazy(() => import('@/pages/public/About/AboutPage'));

// Quick Link Pages
const HowItWorksPage = lazy(() =>
  import('@/pages/public/HowItWorks/HowItWorksPage')
);
const WhyFeeFlexPage = lazy(() =>
  import('@/pages/public/WhyFeeFlex/WhyFeeFlexPage')
);
const TutorProcessPage = lazy(() =>
  import('@/pages/public/TutorProcess/TutorProcessPage')
);

// Legal and Information Pages
const PrivacyPolicyPage = lazy(() =>
  import('@/pages/public/PrivacyPolicy/PrivacyPolicyPage')
);
const TermsOfServicePage = lazy(() =>
  import('@/pages/public/TermsOfService/TermsOfServicePage')
);
const RefundCancellationPage = lazy(() =>
  import('@/pages/public/RefundCancellation/RefundCancellationPage')
);
const DisclaimerPage = lazy(() =>
  import('@/pages/public/Disclaimer/DisclaimerPage')
);
const FAQPage = lazy(() =>
  import('@/pages/public/FAQ/FAQPage')
);

// Authentication Pages
const SignUpPage = lazy(() =>
  import('@/pages/auth/Register/SignUpPage')
);
const LoginPage = lazy(() =>
  import('@/pages/auth/Login/LoginPage')
);
const NotFoundPage = lazy(() =>
  import('@/pages/public/NotFound/NotFoundPage')
);

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <PublicLayout>
        <ErrorBoundary>
          <Suspense
            fallback={
              <div
                className="flex min-h-[60vh] items-center justify-center"
                aria-busy="true"
                aria-label="Loading page"
              >
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600" />
              </div>
            }
          >
            <Routes>
            {/* Main Pages */}
            <Route path="/" element={<HomePage />} />
            <Route path="/tutors" element={<TutorsPage />} />
            <Route path="/search-tutors" element={<SearchTutorsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/about-us" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />

            {/* Contact */}
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/contact-us" element={<ContactPage />} />

            {/* Quick Link Pages */}
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/why-feeflex" element={<WhyFeeFlexPage />} />
            <Route path="/tutor-process" element={<TutorProcessPage />} />

            {/* Privacy Policy */}
            <Route path="/privacy" element={<PrivacyPolicyPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />

            {/* Terms */}
            <Route path="/terms" element={<TermsOfServicePage />} />
            <Route path="/terms-of-service" element={<TermsOfServicePage />} />

            {/* Refund and Cancellation */}
            <Route path="/refund" element={<RefundCancellationPage />} />
            <Route
              path="/refund-cancellation"
              element={<RefundCancellationPage />}
            />

            {/* Disclaimer */}
            <Route path="/disclaimer" element={<DisclaimerPage />} />

            {/* FAQs */}
            <Route path="/faqs" element={<FAQPage />} />
            <Route path="/faq" element={<FAQPage />} />

            {/* Authentication */}
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/register" element={<SignUpPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signin" element={<LoginPage />} />

            {/* Fallback */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          </Suspense>
        </ErrorBoundary>
      </PublicLayout>
    </BrowserRouter>
  );
}
