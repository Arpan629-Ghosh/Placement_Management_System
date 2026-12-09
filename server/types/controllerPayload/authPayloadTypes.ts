export interface VerifyEmailPayload {
  userId: string;
  role: "student" | "admin" | "recruiter";
  status: "active" | "blocked";
  emailVerified: boolean;
}

interface LoginUser {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
}

export interface LoginPayload {
  payload: {
    accessToken: string;
    user: LoginUser;
  };
  refreshToken: string;
}

export interface RefreshUserSessionPayload {
  payload: LoginPayload["payload"];
  refreshToken: string;
}
