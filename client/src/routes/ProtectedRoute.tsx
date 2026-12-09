
import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

import { useAppSelector } from "@/app/hooks";
import Loader from "@/components/ui/Loader";
import type { AuthUser } from "@/types/apis/auth.types";

type ProtectedRouteProps = {
  children: ReactNode;
  role?: AuthUser["role"];
};

const ProtectedRoute = ({
  children,
  role,
}: ProtectedRouteProps) => {
  const { user, status } = useAppSelector((state) => state.auth);

  if (status === "checking") {
    return <Loader text="Checking authentication..." />;
  }

  if (status === "unauthenticated" || !user) {
    return <Navigate to="/login" replace />;
  }

  if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
