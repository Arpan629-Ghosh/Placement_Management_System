export interface SignupRequest {
  name: string;
  email: string;
  password: string;
  role: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface EmailRequest {
  email: string;
}

export interface VerifyOtpRequest extends EmailRequest {
  otp: string;
}

export interface ResetPasswordRequest extends VerifyOtpRequest {
  newPassword: string;
}

export interface SignupPayload {
  userId: string;
}

export interface VerifyEmailPayload {
  userId: string;
  role: "student" | "recruiter" | "admin";
  status: "active" | "blocked";
  emailVerified: boolean;
}

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  emailVerified?: boolean;
  status: "active" | "blocked";
  resetPasswordToken?: string;
  resetPasswordExpires?: Date;
}

export interface LoginPayload {
  accessToken: string;
  user: User;
}

export interface UserPayload {
  user: User;
}

export type AuthUser = LoginPayload["user"];
