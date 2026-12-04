import { BrowserRouter, Route, Routes } from 'react-router-dom';
import AdminLayout from '@/layouts/AdminLayout.jsx';
import AuthLayout from '@/layouts/AuthLayout.jsx';
import InstituteLayout from '@/layouts/InstituteLayout.jsx';
import ParentLayout from '@/layouts/ParentLayout.jsx';
import PublicLayout from '@/layouts/PublicLayout.jsx';
import TutorLayout from '@/layouts/TutorLayout.jsx';
import ProtectedRoutes from './ProtectedRoutes.jsx';
import PublicRoutes from './PublicRoutes.jsx';
import { ROUTES } from './routeConfig.js';

/**
 * Centralized application router skeleton.
 */
export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicRoutes />}>
          <Route element={<PublicLayout />}>
            <Route path={ROUTES.PUBLIC.HOME} element={<main>FeeFlex</main>} />
          </Route>
          <Route element={<AuthLayout />}>
            <Route path={ROUTES.AUTH.LOGIN} element={<main>Auth</main>} />
          </Route>
        </Route>

        <Route element={<ProtectedRoutes />}>
          <Route path={ROUTES.PARENT.ROOT} element={<ParentLayout />} />
          <Route path={ROUTES.TUTOR.ROOT} element={<TutorLayout />} />
          <Route path={ROUTES.INSTITUTE.ROOT} element={<InstituteLayout />} />
          <Route path={ROUTES.ADMIN.ROOT} element={<AdminLayout />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
