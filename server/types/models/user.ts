export interface User{
    name: string;
    email: string;
    passwordHash: string;
    role?: "student" | "recruiter" | "admin";
    emailVerified?: boolean;
    status?: "active" | "blocked";
    resetPasswordToken?: string;
    resetPasswordExpires?: Date;
}