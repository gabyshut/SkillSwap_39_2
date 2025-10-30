import { Navigate, Outlet } from "react-router-dom";
import { useAuthContext } from "../auth/authProvider.tsx";
import { ProfileMenu } from "../../../widgets/profile_menu/profile_menu.tsx";
import { ProfileMenuItems } from "../../../shared/lib/constants/constants.ts";
import { routes } from "./routers";
import styles from "./ProfileProtectedRoute.module.css";

export function ProfileProtectedRoute() {
  const { user, loading } = useAuthContext();

  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to={routes.auth.login} replace />;

  return (
    <div className={styles.container}>
      <ProfileMenu profileMenuItems={ProfileMenuItems} />
      <Outlet />
    </div>
  );
}
