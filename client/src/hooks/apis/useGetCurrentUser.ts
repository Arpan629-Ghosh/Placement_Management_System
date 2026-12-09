import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { authService } from "@/apis/services/auth.services";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { setAuthenticated } from "@/features/auth/authSlice";
import type { AuthUser } from "@/types/apis/auth.types";

export const currentUserQueryKey = ["auth", "currentUser"] as const;

export const useGetCurrentUser = () => {
  const dispatch = useAppDispatch();
  const status = useAppSelector((state) => state.auth.status);

  const query = useQuery<AuthUser>({
    queryKey: currentUserQueryKey,
    enabled: status === "authenticated",
    retry: false,
    queryFn: async () => {
      const response = await authService.getCurrentUser();

      if (!response.success) {
        throw new Error(response.message);
      }

      if (!response.payload.user) {
        throw new Error("The current user response did not include a user.");
      }

      return response.payload.user;
    },
  });

  useEffect(() => {
    if (status !== "authenticated" || !query.data) return;

    dispatch(setAuthenticated(query.data));
  }, [dispatch, query.data, status]);

  return query;
};
