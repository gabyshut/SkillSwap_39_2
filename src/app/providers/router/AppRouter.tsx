import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { routes } from "../../../app/providers/routes/routers";
import { Layout } from "../../layout/Layout";
import { AuthLayout } from "../../layout/AuthLayout";
import CatalogPage from "../../../../src/pages/catalog/ui/Catalog";
import SkillsPage from "../../../../src/pages/catalog/ui/Skill";
import ProfilePage from "../../../../src/pages/catalog/ui/Profile";
import RegisterPage from "../../../../src/pages/catalog/ui/Registration";
import ErrorsPage from "../../../pages/catalog/ui/Error/errorsPage";

const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [
      { path: routes.home, element: <CatalogPage /> },
      { path: routes.catalog, element: <CatalogPage /> },
      { path: routes.skills, element: <SkillsPage /> },
      { path: routes.profile.public(), element: <ProfilePage /> },
    ],
  },

  {
    element: <Layout />,
    children: [{ path: routes.auth.register, element: <RegisterPage /> }],
  },

  {
    path: "/test-500",
    element: <ErrorsPage errorType="500" />,
  },

  {
    path: "*",
    element: <ErrorsPage errorType="404" />,
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
