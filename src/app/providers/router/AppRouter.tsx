import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { routes } from '../../../app/providers/routes/routers';
import { Layout } from '../../layout/Layout';

import SkillsPage from '../../../../src/pages/catalog/ui/Skill';
import ProfilePage from '../../../../src/pages/catalog/ui/Profile';
import RegisterPage from '../../../../src/pages/catalog/ui/Registration';
import { CatalogPage } from '../../../pages/catalog/CatalogPage';
import ErrorsPage from '../../../pages/catalog/ui/Error/errorsPage';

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
