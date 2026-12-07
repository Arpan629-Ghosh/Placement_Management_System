import { useEffect } from "react";
import { isAxiosError } from "axios";
import { useQuery } from "@tanstack/react-query";
import { authService } from "@/apis/services/auth.services";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import {
  clearAuth,
  setUser,
} from "@/features/auth/authSlice";
import type { AuthUser } from "@/types/apis/auth.types";

export const currentUserQueryKey = ["auth", "currentUser"] as const;

export const useGetCurrentUser = () => {
  const dispatch = useAppDispatch();
  const token = useAppSelector((state) => state.auth.token);

  const query = useQuery<AuthUser>({
    queryKey: currentUserQueryKey,
    enabled: Boolean(token),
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
    if (!token || !query.data) return;

    dispatch(setUser(query.data));
    localStorage.setItem("user", JSON.stringify(query.data));
  }, [dispatch, query.data, token]);

  useEffect(() => {
    if (
      !query.isError ||
      !isAxiosError(query.error) ||
      query.error.response?.status !== 401
    ) {
      return;
    }

    localStorage.removeItem("token");
    localStorage.removeItem("user");
    dispatch(clearAuth());
  }, [dispatch, query.error, query.isError]);

  return query;
};
