
import { Types } from "mongoose";

export type JobType =
  | "full_time"
  | "part_time"
  | "internship"
  | "contract";

export type JobVisibility = "public" | "private";

export type JobStatus = "open" | "closed";

export type AIAnalysisStatus =
  | "pending"
  | "completed"
  | "failed";


export interface EligibilityCriteria {
  minCGPA?: number;
  departmentAllowed?: string[];
  allowedYears?: number[];
}



export interface SalaryRange {
  min?: number;
  max?: number;
}


export interface JobAnalysis {
  extractedSkills?: string[];
  preferredSkills?: string[];
  experienceLevel?: string;
  education?: string;
  keywords?: string[];

  aiStatus?: AIAnalysisStatus;
  analyzedAt?: Date;
}



export interface Job {
  recruiter: Types.ObjectId;

  title: string;
  description: string;

  jobType: JobType;

  location?: string;
  companyName: string;

  eligibilityCriteria?: EligibilityCriteria;

  salaryRange?: SalaryRange;

  applicationDeadline: Date;

  requiredSkills?: string[];

  visibility?: JobVisibility;
  status?: JobStatus;

  jobAnalysis?: JobAnalysis;

  pendingAnalysis?: boolean;
}
