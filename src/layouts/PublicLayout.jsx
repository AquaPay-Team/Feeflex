import { useCallback, useRef, useState } from 'react';
import { Outlet } from 'react-router-dom';
import ToastBanner from '@/components/feedback/ToastBanner.jsx';
import Footer from '@/components/navigation/Footer.jsx';
import Navbar from '@/components/navigation/Navbar.jsx';
import AuthModal from '@/features/tutor-discovery/components/AuthModal.jsx';
import EnquiryModal from '@/features/tutor-discovery/components/EnquiryModal.jsx';

/**
 * Public layout shell featuring ambient mesh background blobs, navbar, footer,
 * floating enquiry pill, scroll-to-top control, and shared modals/toast.
 */
export default function PublicLayout() {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [prefillSubject, setPrefillSubject] = useState('');
  const [authState, setAuthState] = useState({ isOpen: false, mode: 'login' });
  const [selectedLocation, setSelectedLocation] = useState('');
  const [toastMessage, setToastMessage] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3600);
  }, []);

  const openEnquiryModal = useCallback((subject = '') => {
    setPrefillSubject(typeof subject === 'string' ? subject : '');
    setEnquiryOpen(true);
  }, []);

  const openAuthModal = useCallback((mode = 'login') => {
    setAuthState({ isOpen: true, mode });
  }, []);

  return (
    <>
      {/* 1. Floating Glassmorphic Navbar */}
      <Navbar onOpenAuthModal={openAuthModal} />

      <main>
        <Outlet
          context={{
            openEnquiryModal,
            openAuthModal,
            showToast,
            selectedLocation,
            setSelectedLocation,
          }}
        />
      </main>

      {/* 10. Modern Glassmorphic Footer */}
      <Footer
        onQuickSelectLocation={setSelectedLocation}
        onOpenEnquiryModal={openEnquiryModal}
        onShowToast={showToast}
      />

      {/* 9. Floating 'Enquiry for Tuition' Side Pill & Scroll-To-Top Button */}
      <button
        type="button"
        onClick={() => openEnquiryModal()}
        className="fixed right-0 top-1/2 -translate-y-1/2 z-40 vertical-writing py-4 px-2.5 rounded-l-2xl bg-[#012954] hover:bg-[#023870] text-white font-display font-bold text-xs tracking-wider shadow-xl shadow-[#012954]/30 border-l border-y border-white/30 hover:pr-3.5 transition-all cursor-pointer"
      >
        Enquiry for Tuition
      </button>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
        className="fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full bg-[#012954] hover:bg-[#023870] text-white shadow-lg shadow-[#012954]/30 border border-white/40 flex items-center justify-center hover:scale-110 transition-all cursor-pointer"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 15l7-7 7 7" />
        </svg>
      </button>

      {/* Modals & Toast */}
      <EnquiryModal
        isOpen={enquiryOpen}
        prefillSubject={prefillSubject}
        onClose={() => setEnquiryOpen(false)}
        onShowToast={showToast}
      />

      <AuthModal
        isOpen={authState.isOpen}
        initialMode={authState.mode}
        onClose={() => setAuthState((prev) => ({ ...prev, isOpen: false }))}
        onShowToast={showToast}
      />

      <ToastBanner message={toastMessage} />
    </>
  );
}
