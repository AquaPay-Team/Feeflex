import { useEffect } from 'react';
import LoginForm from '@/features/authentication/LoginForm';

/**
 * FeeFlex Education Portal Log In / Sign In page.
 */
export default function LoginPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return <LoginForm />;
}
