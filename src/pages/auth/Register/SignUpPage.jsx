import { useEffect } from 'react';
import SignUpForm from '@/features/authentication/SignUpForm';

/**
 * FeeFlex Education Portal Tutor Registration page.
 */
export default function SignUpPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return <SignUpForm />;
}
