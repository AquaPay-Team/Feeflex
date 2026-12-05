
import { useEffect } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';

import PublicLayout from '@/layouts/PublicLayout';
import HomePage from '@/pages/public/Home/HomePage';
import TutorsPage from '@/pages/public/Tutors/TutorsPage';
import ServicesPage from '@/pages/public/Services/ServicesPage';
import ContactPage from '@/pages/public/Contact/ContactPage';
import AboutPage from '@/pages/public/About/AboutPage';
import InfoPage from '@/pages/public/StaticInfo/InfoPage';
import PrivacyPolicyPage from '@/pages/public/PrivacyPolicy/PrivacyPolicyPage';
import SignUpPage from '@/pages/auth/Register/SignUpPage';
import LoginPage from '@/pages/auth/Login/LoginPage';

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
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tutors" element={<TutorsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />

          {/* Contact */}
          <Route path="/contact" element={<ContactPage />} />

          {/* Privacy Policy */}
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />

          {/* Static Information Pages */}
          <Route path="/terms" element={<InfoPage pageKey="terms" />} />
          <Route path="/refund" element={<InfoPage pageKey="refund" />} />
          <Route path="/disclaimer" element={<InfoPage pageKey="disclaimer" />} />
          <Route path="/faqs" element={<InfoPage pageKey="faqs" />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/register" element={<SignUpPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="*" element={<Navigate to="/tutors" replace />} />
        </Routes>
      </PublicLayout>
    </BrowserRouter>
  );
}
