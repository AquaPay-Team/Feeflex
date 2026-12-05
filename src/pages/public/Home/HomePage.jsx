import { useState } from 'react';
import { usePublicLayout } from '@/layouts/PublicLayout';
import ArticleModal from '@/features/tutor-discovery/components/ArticleModal.jsx';
import HeroSection from '@/features/tutor-discovery/components/HeroSection.jsx';
import RecentTutorsSection from '@/features/tutor-discovery/components/RecentTutorsSection.jsx';
import ReviewsSection from '@/features/tutor-discovery/components/ReviewsSection.jsx';
import SubjectsSection from '@/features/tutor-discovery/components/SubjectsSection.jsx';
import TutorProcessSection from '@/features/tutor-discovery/components/TutorProcessSection.jsx';
import TutorSearchSection from '@/features/tutor-discovery/components/TutorSearchSection.jsx';
import TuitionZoneSection from '@/features/tutor-discovery/components/TuitionZoneSection.jsx';

/**
 * FeeFlex Home landing page matching the exact layout, design, and color scheme.
 */
export default function HomePage() {
  const {
    openEnquiryModal,
    openAuthModal,
    showToast,
    selectedLocation,
    setSelectedLocation,
  } = usePublicLayout();
  const [activeArticle, setActiveArticle] = useState(null);

  return (
    <>
      <HeroSection />

      <TutorSearchSection
        selectedLocation={selectedLocation}
        onLocationChange={setSelectedLocation}
        onOpenEnquiryModal={openEnquiryModal}
        onShowToast={showToast}
      />

      <TutorProcessSection onOpenAuthModal={openAuthModal} />

      <SubjectsSection onSelectSubject={openEnquiryModal} />

      <RecentTutorsSection onOpenEnquiryModal={openEnquiryModal} />

      <TuitionZoneSection onOpenArticle={setActiveArticle} />

      <ReviewsSection />

      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
        onBookMentor={() => openEnquiryModal()}
      />
    </>
  );
}
