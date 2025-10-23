import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { routes } from '../../../app/providers/routes/routers';
import { Layout } from '../../layout/Layout';
import { AuthLayout } from '../../layout/AuthLayout';
import CatalogPage from '../../../../src/pages/catalog/ui/Catalog'
import SkillsPage from '../../../../src/pages/catalog/ui/Skill'
import ProfilePage from '../../../../src/pages/catalog/ui/Profile'
import RegisterPage from '../../../../src/pages/catalog/ui/Registration'
import ErrorPage from '../../../../src/pages/catalog/ui/Error'
import LoginPage from '../../../pages/login/ui/LoginPage';

const router = createBrowserRouter([

  {
    element: <AuthLayout />,
    children: [
      { path: routes.home,            element: <CatalogPage  /> },
      { path: routes.catalog,         element: <CatalogPage  /> },
      { path: routes.skills,          element: <SkillsPage /> },
      { path: routes.profile.public(),element: <ProfilePage /> },
    ],
  },


  {
    element: <Layout />,
    children: [
      { path: routes.auth.login, element: <LoginPage /> },
      { path: routes.auth.register, element: <RegisterPage /> },
    ],
  },

const router = createBrowserRouter([
    {
        element: <Layout />,
        children: [
            { path: routes.home, element: <CatalogPage /> },
            { path: routes.catalog, element: <CatalogPage /> },
            { path: routes.skills, element: <SkillsPage /> },
            { path: routes.profile.public(), element: <ProfilePage /> },
            { path: routes.profile.private, element: <ProfilePage /> },
            { path: routes.errorpage, element: <ErrorsPage errorType='404' /> },
            { path: routes.auth.register, element: <RegisterPage /> },
        ],
    },
]);

export function AppRouter() {
    return <RouterProvider router={router} />;
}
