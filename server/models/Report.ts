import mongoose, {Schema} from "mongoose";
import { Report } from "../types/models/report.js";

const reportSchema = new Schema<Report>(
  {
    totalStudents: Number,
    totalRecruiters: Number,
    totalJobs: Number,
    activeJobs: Number,
    totalApplications: Number,
    pendingApplications: Number,
    placedStudents: Number,
  },
  {
    timestamps: true,
  },
);

export default mongoose.model<Report>("Report", reportSchema);
