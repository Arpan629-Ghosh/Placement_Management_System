import { authService } from "@/apis/services/auth.services"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useAppDispatch } from "@/app/hooks"
import { setCredentials } from "@/features/auth/authSlice"
import { currentUserQueryKey } from "./useGetCurrentUser"
import type { LoginRequest } from "@/types/apis/auth.types"


export const useLogin = () => {
    const dispatch = useAppDispatch();
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: ['auth', 'login'],

        mutationFn: async (payload: LoginRequest) => {
            const response = await authService.login(payload);

            if(!response.success){
                throw new Error(response.message);
            }

            return response;
        },
        onSuccess: (response) => {
            dispatch(setCredentials({
                token: response.payload.token,
                user: response.payload.user,
            }));
            localStorage.setItem("token", response.payload.token);
            localStorage.setItem("user", JSON.stringify(response.payload.user));
            queryClient.setQueryData(currentUserQueryKey, response.payload.user);
        },
    })
}