import { Outlet } from 'react-router-dom';

/**
 * Placeholder route guard for authenticated role-based routes.
 */
export default function ProtectedRoutes() {
  return <Outlet />;
}
