import { Navigate, Outlet } from 'react-router-dom';
import { useAuthContext } from '../auth/authProvider';
import { routes } from './routers';
import { ProfileMenu } from '../../../pages/profile/components/profile_menu/profile_menu';
import styles from './ProtectedRoute.module.css';

export function ProtectedRoute() {
  const { user, loading } = useAuthContext();

  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to={routes.auth.login} replace />;

  return (
    <div className={styles.profile_nav}>
      <ProfileMenu />
      <Outlet />
    </div>
  );
}
