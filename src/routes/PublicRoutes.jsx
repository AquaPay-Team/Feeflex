import { Outlet } from 'react-router-dom';

/**
 * Placeholder route wrapper for public and guest-only routes.
 */
export default function PublicRoutes() {
  return <Outlet />;
}
