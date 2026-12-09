import { useAppSelector as useSelector } from "@/app/hooks";
import { Navigate } from "react-router-dom";
import Loader from "@/components/ui/Loader";

const PublicRoute = ({ children }) => {
  const { user, status } = useSelector((state) => state.auth);

  if (status === "checking") {
    return <Loader text="Checking authentication..." />;
  }

  if (status === "authenticated" && user) {
    return <Navigate to={`/${user.role}/dashboard`} replace />;
  }

  return children;
};

export default PublicRoute;
