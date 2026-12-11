import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth(), loc = useLocation();
  if (loading) return <div className="center">Loading…</div>;
  return user ? children : <Navigate to="/login" state={{ from: loc }} replace />;
}
