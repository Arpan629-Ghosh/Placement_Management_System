import mongoose from "mongoose";

export interface User{
    _id?: mongoose.Types.ObjectId
    name: string;
    email: string;
    passwordHash: string;
    role?: "student" | "recruiter" | "admin";
    emailVerified?: boolean;
    status?: "active" | "blocked";
    resetPasswordToken?: string;
    resetPasswordExpires?: Date;
}