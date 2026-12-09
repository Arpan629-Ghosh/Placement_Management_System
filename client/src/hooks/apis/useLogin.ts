
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { authService } from "@/apis/services/auth.services";
import { useAppDispatch } from "@/app/hooks";
import { tokenManager } from "@/features/auth/tokenManager";
import { setAuthenticated } from "@/features/auth/authSlice";
import { currentUserQueryKey } from "./useGetCurrentUser";

import type { LoginRequest } from "@/types/apis/auth.types";

export const useLogin = () => {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["auth", "login"],

    mutationFn: async (payload: LoginRequest) => {
      const response = await authService.login(payload);

      if (!response.success) {
        throw new Error(response.message);
      }

      return response;
    },

    onSuccess: (response) => {
      const { accessToken, user } = response.payload;

      tokenManager.setAccessToken(accessToken);

      dispatch(setAuthenticated(user));

      queryClient.setQueryData(currentUserQueryKey, user);
    },
  });
};
