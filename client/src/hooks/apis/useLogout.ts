import { authService } from "@/apis/services/auth.services";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAppDispatch } from "@/app/hooks";
import { clearAuth } from "@/features/auth/authSlice";
import { tokenManager } from "@/features/auth/tokenManager";

export const useLogout = () => {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["auth", "logout"],
    mutationFn: async () => {
      const response = await authService.logout();

      if (!response.success) {
        throw new Error(response.message);
      }

      return response;
    },
    onSettled: () => {
      tokenManager.clearAccessToken();
      dispatch(clearAuth());
      queryClient.clear();
    },
  });
};
