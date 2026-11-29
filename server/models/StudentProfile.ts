import mongoose, {Schema} from "mongoose";
import { Certification, StudentProfile, WorkExperience } from "../types/models/studentProfile.js";

const workExperienceSchema = new Schema<WorkExperience>(
  {
    company: {
      type: String,
      trim: true,
    },
    role: {
      type: String,
      trim: true,
    },
    startDate: Date,
    endDate: Date,
    currentlyWorking: {
      type: Boolean,
      default: false,
    },
  },
  { _id: false },
);

const certificationSchema = new Schema<Certification>(
  {
    title: {
      type: String,
      trim: true,
    },
    issuedBy: {
      type: String,
      trim: true,
    },
    year: Number,
  },
  { _id: false },
);

const studentProfileSchema = new Schema<StudentProfile>(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    rollNumber: {
      type: String,
      trim: true,
    },

    contactNumber: {
      type: String,
      trim: true,
    },

    department: {
      type: String,
      trim: true,
    },

    yearOfPassing: Number,

    resume: {
      url: String,
      filename: String,
    },

    skills: [
      {
        type: String,
        trim: true,
      },
    ],

    certifications: [certificationSchema],

    workExperience: [workExperienceSchema],

    profilePicture: {
      url: String,
      public_id: String,
    },

    availabilityStatus: {
      type: String,
      enum: ["open", "placed", "not_looking"],
      default: "open",
    },

    resumeAnalysis: {
      resumeScore: Number,

      domain: String,

      skills: [String],

      projects: [
        {
          title: String,
          description: String,
          technologies: [String],
        },
      ],

      experience: [
        {
          title: String,
          company: String,
          duration: String,
          description: [String],
        },
      ],

      education: [
        {
          degree: String,
          institution: String,
          dates: String,
          details: String,
        },
      ],

      missingSkills: [String],

      strengths: {
        type: [String],
        default: [],
      },

      weaknesses: {
        type: [String],
        default: [],
      },

      suggestions: [String],

      analyzedAt: Date,
    },
  },
  {
    timestamps: true,
  },
);

studentProfileSchema.index({ department: 1, yearOfPassing: 1 });

const StudentProfile = mongoose.model<StudentProfile>("StudentProfile", studentProfileSchema);

export default StudentProfile;
