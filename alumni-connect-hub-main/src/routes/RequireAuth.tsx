import { Navigate, useLocation } from "react-router-dom";
import { isAuthenticated } from "@/lib/http";

type Props = {
  children: React.ReactElement;
};

const RequireAuth = ({ children }: Props) => {
  const location = useLocation();

  if (!isAuthenticated()) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return children;
};

export default RequireAuth;

