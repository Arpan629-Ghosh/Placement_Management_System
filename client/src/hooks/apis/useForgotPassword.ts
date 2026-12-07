import { authService } from "@/apis/services/auth.services"
import { useMutation } from "@tanstack/react-query"
import type { EmailRequest } from "@/types/apis/auth.types"


export const useForgotPassword = () => {
    return useMutation({
        mutationKey: ['auth', 'forgotpassword'],

        mutationFn: async(payload: EmailRequest) => {
            const response = await authService.forgotPassword(payload);

            if(!response.success){
                throw new Error(response.message);
            }
            return response;
        }
    })
}