import { authService } from "@/apis/services/auth.services"
import { useMutation } from "@tanstack/react-query"
import type { VerifyOtpRequest } from "@/types/apis/auth.types"


export const useVerifyResetOtp = () => {
    return useMutation({
        mutationKey: ['auth', 'verifyresetotp'],
        mutationFn: async (payload: VerifyOtpRequest) => {
            const response = await authService.verifyResetOtp(payload);

            if(!response.success){
                throw new Error(response.message);
            }

            return response;
        }
    })
}