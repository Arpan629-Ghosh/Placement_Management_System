import { useAppSelector as useSelector } from "@/app/hooks";
import { Navigate } from "react-router-dom";
import Loader from "@/components/ui/Loader";

const PublicRoute = ({ children }) => {
  const { user, token, loading } = useSelector((state) => state.auth);

  if (token && loading) {
    return <Loader text="Checking authentication..." />;
  }

  // ✅ if logged in → redirect to dashboard
  if (user && token) {
    return <Navigate to={`/${user.role}/dashboard`} replace />;
  }

  return children;
};

export default PublicRoute;
