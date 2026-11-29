import mongoose, {Schema} from "mongoose";
import { Job } from "../types/models/job.js";

const jobSchema = new Schema<Job>(
  {
    recruiter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "RecruiterProfile",
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    jobType: {
      type: String,
      enum: ["full_time", "part_time", "internship", "contract"],
      required: true,
    },

    location: {
      type: String,
      trim: true,
    },

    companyName: {
      type: String,
      required: true,
    },

    eligibilityCriteria: {
      minCGPA: Number,
      departmentAllowed: [String],
      allowedYears: [Number],
    },

    salaryRange: {
      min: Number,
      max: Number,
    },

    applicationDeadline: {
      type: Date,
      required: true,
    },

    requiredSkills: [String],

    visibility: {
      type: String,
      enum: ["public", "private"],
      default: "public",
    },

    status: {
      type: String,
      enum: ["open", "closed"],
      default: "open",
    },

    jobAnalysis: {
      extractedSkills: [String],

      preferredSkills: [String],

      experienceLevel: String,

      education: String,

      keywords: [String],

      aiStatus: {
        type: String,
        enum: ["pending", "completed", "failed"],
        default: "pending",
      },

      analyzedAt: Date,
    },

    pendingAnalysis: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

jobSchema.index({ status: 1 });
jobSchema.index({ applicationDeadline: 1 });
jobSchema.index({ recruiter: 1 });

const Job = mongoose.model<Job>("Job", jobSchema);
export default Job;
