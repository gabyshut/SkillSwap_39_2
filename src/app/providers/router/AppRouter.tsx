import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { routes } from "./routers";
import { Layout } from "../../layout/Layout";
import ProfilePage from "../../../pages/profile/ProfilePage";
import RegistrationPage from "../../../pages/registration/RegistrationPage";
import { CatalogPage } from "../../../pages/catalog/CatalogPage";
import ErrorPage from "../../../pages/error/ErrorPage";
import { SkillsPage } from "../../../pages/skills";
import { ProtectedRoute } from "./ProtectedRoute";
import LoginPage from "../../../pages/login/ui/LoginPage";
import { FavoritesPage } from "../../../pages/favorites/FavoritesPage";

const router = createBrowserRouter([
  {
    path: routes.home,
    element: <Layout />,
    children: [
      { path: routes.home, element: <CatalogPage /> },
      { path: routes.catalog, element: <CatalogPage /> },
      { path: routes.skills(), element: <SkillsPage /> },
      { path: routes.profile.public(), element: <ProfilePage /> },
      {
        element: <ProtectedRoute />,
        children: [
          { path: routes.profile.private, element: <ProfilePage /> },
          { path: routes.profile.favorites, element: <FavoritesPage /> },
        ],
      },
      { path: routes.errorpage, element: <ErrorPage errorType="404" /> },
      { path: routes.auth.register, element: <RegistrationPage /> },
    ],
  },
  { path: routes.auth.login, element: <LoginPage /> },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
