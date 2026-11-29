export interface EmailOTP {
  email: string;
  otp: string;
  expiresAt?: Date;
}