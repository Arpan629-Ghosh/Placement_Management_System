
import { Types } from "mongoose";

export type ApplicationStatus =
  | "applied"
  | "under_review"
  | "shortlisted"
  | "interview_scheduled"
  | "selected"
  | "rejected";

export type InterviewMode = "online" | "offline";

export interface ResumeSnapshot {
  url?: string;
  public_id?: string;
}



export interface Interview {
  scheduled?: boolean;
  date?: Date;
  mode?: InterviewMode;
  location?: string;
  meetingLink?: string;
  feedback?: string;
}



export interface StatusHistory {
  status?: ApplicationStatus;
  updatedAt?: Date;
}


export interface Application {
  job: Types.ObjectId;
  student: Types.ObjectId;

  resumeSnapshot?: ResumeSnapshot;

  coverLetter?: string;
  recruiterRemarks?: string;

  status?: ApplicationStatus;

  interview?: Interview;

  statusHistory?: StatusHistory[];

  appliedAt?: Date;
}
