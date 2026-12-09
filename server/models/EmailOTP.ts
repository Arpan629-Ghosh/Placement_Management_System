import mongoose, {Schema} from "mongoose";
import type { EmailOTP } from "../types/models/emailOtp.js";

const emailOTPSchema = new Schema<EmailOTP>(
  {
    email: {
      type: String,
      required: true,
    },

    otp: {
      type: String,
      required: true,
    },

    expiresAt: {
      type: Date,
    },
  },
  { timestamps: true }
);

const EmailOTP = mongoose.model<EmailOTP>("EmailOTP", emailOTPSchema);
export default EmailOTP;
