import { authService } from "@/apis/services/auth.services";
import { useMutation } from "@tanstack/react-query";
import type { SignupRequest } from "@/types/apis/auth.types";

export const useSignup = () => {
  return useMutation({
    mutationKey: ["auth", "signup"],

    mutationFn: async (payload: SignupRequest) => {
      const response = await authService.signup(payload);

      if (!response.success) {
        throw new Error(response.message);
      }

      return response;
    },
  });
};
