import { authService } from "@/apis/services/auth.services"
import { useMutation } from "@tanstack/react-query"
import type { EmailRequest } from "@/types/apis/auth.types"


export const useResendOtp = () => {
    return useMutation({
        mutationKey: ["auth", "resendOtp"],

        mutationFn: async (payload: EmailRequest) => {
            const response = await authService.resendOtp(payload);

            if(!response.success){
                throw new Error(response.message);
            }

            return response;
        }
    })
}