import { authService } from "@/apis/services/auth.services"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useAppDispatch } from "@/app/hooks"
import { clearAuth } from "@/features/auth/authSlice"
import { currentUserQueryKey } from "./useGetCurrentUser"


export const useLogout = () => {
    const dispatch = useAppDispatch();
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: ['auth', 'logout'],
        mutationFn: async () => {
            const response = await authService.logout();

            if(!response.success){
                throw new Error(response.message);
            }

            return response;
        },
        onSuccess: () => {
            dispatch(clearAuth());
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            queryClient.removeQueries({ queryKey: currentUserQueryKey });
        },
    })
}