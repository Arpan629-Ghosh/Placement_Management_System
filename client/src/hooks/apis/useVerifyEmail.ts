import { authService } from "@/apis/services/auth.services";
import { useMutation } from "@tanstack/react-query";
import type { VerifyOtpRequest } from "@/types/apis/auth.types";

export const useVerifyEmail = () => {
    return useMutation({
        mutationKey: ['auth', 'verifyEmail'],

        mutationFn: async(payload: VerifyOtpRequest) => {
            const response = await authService.verifyEmail(payload);

            if(!response.success){
                throw new Error(response.message);
            }

            return response;
        }
    })
}