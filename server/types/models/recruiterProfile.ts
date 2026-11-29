import { Types } from "mongoose";

export interface RecruiterProfile {
  user: Types.ObjectId;

  companyName: string;
  companyWebsite?: string;
  designation: string;
  contactNumber: string;

  approvalStatus?: "pending" | "approved" | "rejected";

  companyLogo?: {
    url?: string;
    public_id?: string;
  };
}