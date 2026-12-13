import { Navigate, useLocation } from 'react-router-dom';
import { usePortal } from '../context/PortalContext.jsx';
export default function ProtectedRoute({ children }) {
  const { isLoggedIn } = usePortal(); const location = useLocation();
  return isLoggedIn ? children : <Navigate to="/login" replace state={{ from: location }} />;
}
