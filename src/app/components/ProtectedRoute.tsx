import { Navigate } from "react-router-dom";
import { APP_ROUTES } from "../../constants/routes";
import { useAuthStore } from "../../store/authStore";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  if (!isAuthenticated) {
    return <Navigate replace to={APP_ROUTES.auth} />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;