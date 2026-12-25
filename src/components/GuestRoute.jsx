import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Only for guests: logged-in users are sent to Home.
export default function GuestRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();

  // Wait until the saved token has been verified before deciding.
  if (loading) return null;
  if (isAuthenticated) return <Navigate to="/" replace />;
  return children;
}
