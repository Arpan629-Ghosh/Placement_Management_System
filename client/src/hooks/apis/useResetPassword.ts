import { authService } from "@/apis/services/auth.services"
import { useMutation } from "@tanstack/react-query"
import type { ResetPasswordRequest } from "@/types/apis/auth.types"


export const useResetPassword = () => {
    return useMutation({
        mutationKey: ["auth", "resetpassword"],

        mutationFn: async (payload: ResetPasswordRequest) => {
            const response = await authService.resetPassword(payload);

            if(!response.success){
                throw new Error(response.message);
            }

            return response;
        }
    })
}