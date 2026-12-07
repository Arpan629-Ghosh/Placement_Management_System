import axiosInstance from "../axiosInstance";
import { ENDPOINTS } from "../endPoints";
import type { ApiResponse } from "@/types/apis/common.types";
import type {
  EmailRequest,
  LoginRequest,
  LoginPayload,
  ResetPasswordRequest,
  SignupPayload,
  SignupRequest,
  UserPayload,
  VerifyEmailPayload,
  VerifyOtpRequest,
} from "@/types/apis/auth.types";

export const authService = {
  signup: async (payload: SignupRequest) => {
    const response = await axiosInstance.post<ApiResponse<SignupPayload>>(
      ENDPOINTS.AUTH.SIGNUP,
      payload,
    );

    return response.data;
  },

  verifyEmail: async (payload: VerifyOtpRequest) => {
    const response = await axiosInstance.post<ApiResponse<VerifyEmailPayload>>(
      ENDPOINTS.AUTH.VERIFYEMAIL,
      payload,
    );

    return response.data;
  },

  resendOtp: async (payload: EmailRequest) => {
    const response = await axiosInstance.post<ApiResponse<null>>(
      ENDPOINTS.AUTH.RESENDOTP,
      payload,
    );

    return response.data;
  },

  login: async (payload: LoginRequest) => {
    const response = await axiosInstance.post<ApiResponse<LoginPayload>>(
      ENDPOINTS.AUTH.LOGIN,
      payload,
    );
    return response.data;
  },

  logout: async () => {
    const response = await axiosInstance.post<ApiResponse<null>>(
      ENDPOINTS.AUTH.LOGOUT,
    );

    return response.data;
  },

  forgotPassword: async (payload: EmailRequest) => {
    const response = await axiosInstance.post<ApiResponse<null>>(
      ENDPOINTS.AUTH.FORGOTPASSWORD,
      payload,
    );

    return response.data;
  },

  verifyResetOtp: async (payload: VerifyOtpRequest) => {
    const response = await axiosInstance.post<ApiResponse<null>>(
      ENDPOINTS.AUTH.VERIFYRESETOTP,
      payload,
    );

    return response.data;
  },

  resetPassword: async (payload: ResetPasswordRequest) => {
    const response = await axiosInstance.post<ApiResponse<null>>(
      ENDPOINTS.AUTH.RESETPASSWORD,
      payload,
    );

    return response.data;
  },

  getCurrentUser: async () => {
    const response = await axiosInstance.get<ApiResponse<UserPayload>>(
      ENDPOINTS.AUTH.ME,
    );

    return response.data;
  },
};
