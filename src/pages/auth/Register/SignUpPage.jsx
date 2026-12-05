import { useEffect } from 'react';
import AuthPortalShell from '@/features/authentication/AuthPortalShell';
import SignUpForm from '@/features/authentication/SignUpForm';

/**
 * FeeFlex Education Portal Sign Up / Registration page rendered inside PublicLayout.
 */
export default function SignUpPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <AuthPortalShell
      mode="signup"
      heading="Create Account"
      subheading="Join FeeFlex as a Student, Parent, Tutor, or Coaching Institute."
    >
      <SignUpForm />
    </AuthPortalShell>
  );
}
