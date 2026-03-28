import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';

const AuthRedirect = ({ children, to }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-32 w-32 border-b-2 border-emerald-500"></div></div>;
  }

  if (user) {
    return <Navigate to={to} replace />;
  }

  return children;
};

export default AuthRedirect;
