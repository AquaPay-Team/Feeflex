import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import PublicLayout from '@/layouts/PublicLayout';
import HomePage from '@/pages/public/Home/HomePage';
import TutorsPage from '@/pages/public/Tutors/TutorsPage';
import ServicesPage from '@/pages/public/Services/ServicesPage';
import InfoPage from '@/pages/public/StaticInfo/InfoPage';
import PrivacyPolicyPage from '@/pages/public/PrivacyPolicy/PrivacyPolicyPage';
import SignUpPage from '@/pages/auth/Register/SignUpPage';
import LoginPage from '@/pages/auth/Login/LoginPage';

export default function App() {
  return (
    <BrowserRouter>
      <PublicLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tutors" element={<TutorsPage />} />
          <Route path="/about" element={<InfoPage pageKey="about" />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/contact" element={<InfoPage pageKey="contact" />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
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
