import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Spinner from './Spinner';

// Default: only signed-in users. With guestOnly: only signed-out users (login / register).
export default function ProtectedRoute({ guestOnly = false }) {
  const { user, initializing } = useSelector((s) => s.auth);
  if (initializing) return <Spinner full />;
  if (guestOnly) return user ? <Navigate to="/" replace /> : <Outlet />;
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}
