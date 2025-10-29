import { Navigate, Outlet } from 'react-router-dom';
import { useAuthContext } from '../auth/authProvider';
import { routes } from './routers';

export function ProtectedRoute() {
    const { user, loading } = useAuthContext();

    if (loading) return <div>Loading...</div>;
    if (!user) return <Navigate to={routes.auth.login} replace />;

    return <Outlet />;
}
