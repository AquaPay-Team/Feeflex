import { useEffect } from 'react';
import AuthPortalShell from '@/features/authentication/AuthPortalShell';
import SignUpForm from '@/features/authentication/SignUpForm';

/**
 * FeeFlex Education Portal Tutor Registration (Sign Up) page rendered inside PublicLayout.
 */
export default function SignUpPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <AuthPortalShell
      mode="signup"
      heading="Tutor Registration"
      subheading="Create an educator profile. A temporary dashboard password will be generated systematically and emailed directly to the tutor."
    >
      <SignUpForm />
    </AuthPortalShell>
  );
}
