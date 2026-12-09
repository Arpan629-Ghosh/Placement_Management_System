import mongoose from "mongoose";

export interface EmailOTP {
  _id?: mongoose.ObjectId;
  email: string;
  otp: string;
  expiresAt?: Date;
}