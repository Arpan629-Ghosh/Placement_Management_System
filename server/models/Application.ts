import mongoose, {Schema} from "mongoose";
import { Application } from "../types/models/application.js";

const applicationSchema = new Schema<Application>(
  {
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },

    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    resumeSnapshot: {
      url: String,
      public_id: String,
    },

    coverLetter: {
      type: String,
      trim: true,
    },

    recruiterRemarks: {
      type: String,
      trim: true,
    },

    status: {
      type: String,
      enum: [
        "applied",
        "under_review",
        "shortlisted",
        "interview_scheduled",
        "selected",
        "rejected",
      ],
      default: "applied",
    },

    interview: {
      scheduled: {
        type: Boolean,
        default: false,
      },
      date: Date,
      mode: {
        type: String,
        enum: ["online", "offline"],
      },
      location: String,
      meetingLink: String,
      feedback: {
        type: String,
        trim: true,
      },
    },

    statusHistory: [
      {
        status: {
          type: String,
          enum: [
            "applied",
            "under_review",
            "shortlisted",
            "interview_scheduled",
            "selected",
            "rejected",
          ],
        },

        updatedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],

    appliedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

//Prevent duplicate applications
applicationSchema.index({ student: 1, job: 1 }, { unique: true });

// Performance indexes
applicationSchema.index({ student: 1 });
applicationSchema.index({ job: 1 });
applicationSchema.index({ status: 1 });

const Application = mongoose.model<Application>("Application", applicationSchema);
export default Application;
