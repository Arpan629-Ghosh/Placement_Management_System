import { Types } from "mongoose";

export interface WorkExperience {
    company?: string;
    role?: string;
    startDate?: Date;
    endDate?: Date;
    currentlyWorking?: boolean;
}

export interface Certification{
    title?: string;
    issuedBy?: string;
    year?: number
}

export interface ResumeProject{
    title?: string;
    description?: string;
    technologies?: string[];
}

export interface ResumeExperience{
    title?: string;
    company?: string;
    duration?: string;
    description?: string[];
}

export interface ResumeEducation{
    degree?: string;
    institution?: string;
    dates?: string;
    details?: string;
}

export interface ResumeAnalysis{
    resumeScore?: number;
    domain?: string;
    skills?: string[];
    projects?: ResumeProject[];
    experience?: ResumeExperience[];
    education?: ResumeEducation[];
    missingSkills?: string[];
    strengths?: string[];
    weaknesses?: string[];
    suggestions?: string[];
    analyzedAt?: Date;
}

export interface StudentProfile{
    user: Types.ObjectId;
    rollNumber?: string;
    contactNumber?: string;
    department?: string;
    yearOfPassing?: number;
    resume?:{
        url?: string;
        filename?: string;
    };
    skills?: string[];
    certifications?: Certification[];
    workExperience?: WorkExperience[];
    profilePicture?: {
        url?: string,
        public_id?: string,
    };
    availabilityStatus?: "open" | "placed" | "not_looking";
    resumeAnalysis?: ResumeAnalysis;
}