import { useAppSelector as useSelector } from "@/app/hooks";
import { Navigate } from "react-router-dom";
import Loader from "@/components/ui/Loader";

const ProtectedRoute = ({ children, role }) => {
  const { user, token, loading } = useSelector((state) => state.auth);

  if (token && loading) {
    return <Loader text="Checking authentication..." />;
  }

  // ❌ not logged in
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // ❌ role mismatch
  if (role && user?.role !== role) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
