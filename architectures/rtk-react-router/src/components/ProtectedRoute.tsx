import { Navigate } from "react-router-dom";
import { APP_ROUTES } from "../constants/routes";
import { useAppSelector } from "../app/hooks";

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to={APP_ROUTES.auth} replace />;
  }

  return <>{children}</>;
};