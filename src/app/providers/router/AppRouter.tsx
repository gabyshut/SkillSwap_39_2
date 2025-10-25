import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { routes } from '../routes/routers.tsx';
import { Layout } from '../../layout/Layout';
import ProfilePage from '../../../pages/profile/ProfilePage';
import RegistrationPage from '../../../pages/registration/RegistrationPage';
import { CatalogPage } from '../../../pages/catalog';
import ErrorPage from '../../../pages/error/ErrorPage';
import { SkillsPage } from '../../../pages/skill';
import { ProtectedRoute } from './ProtectedRoute';
import LoginPage from '../../../pages/login/ui/LoginPage';

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: routes.home, element: <CatalogPage /> },
      { path: routes.catalog, element: <CatalogPage /> },
      { path: routes.skills(), element: <SkillsPage /> },
      { path: routes.profile.public(), element: <ProfilePage /> },
      { path: routes.profile.private, element: <ProfilePage /> },
      { path: routes.errorpage, element: <ErrorPage errorType="404" /> },
      { path: routes.auth.register, element: <RegistrationPage /> },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
