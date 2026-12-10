
import { useEffect } from 'react';
import AuthPortalShell from '@/features/authentication/AuthPortalShell';
import LoginForm from '@/features/authentication/LoginForm';

/**
 * FeeFlex Education Portal Log In / Sign In page rendered inside PublicLayout.
 */
export default function LoginPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <AuthPortalShell
      mode="login"
      heading="Welcome Back"
      subheading="Sign in to access your classes, verified tutors, and fee records."
    >
      <LoginForm />
    </AuthPortalShell>
  );
}
