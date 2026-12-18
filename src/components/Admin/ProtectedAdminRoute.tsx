import { Navigate, Outlet } from 'react-router-dom';
import { useNewsStore } from '../../store/newsStore';

export function ProtectedAdminRoute() {
  const isAdminAuthenticated = useNewsStore((s) => s.isAdminAuthenticated);

  if (!isAdminAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  return <Outlet />;
}
