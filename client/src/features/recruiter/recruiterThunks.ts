import { createAppAsyncThunk } from "@/app/asyncThunk";

import {
  getRecruiterDashboardAPI,
  createRecruiterProfileAPI,
  getRecruiterProfileAPI,
  updateRecruiterProfileAPI,
  deleteRecruiterProfileAPI,
  createJobAPI,
  getRecruiterJobsAPI,
  updateJobAPI,
  deleteJobAPI,
  getApplicationsByJobAPI,
  updateApplicationStatusAPI,
  scheduleInterviewAPI,
  getRecruiterApplicationDetailsAPI,
  getAllApplicationsAPI,
  getAllInterviewsAPI,
  getRankedApplicantsAPI,
} from "./recruiterAPI";

// ======================================
// DASHBOARD
// ======================================

export const getRecruiterDashboard = createAppAsyncThunk<any, void>(
  "recruiter/getRecruiterDashboard",
  async (_, { rejectWithValue }) => {
    try {
      return await getRecruiterDashboardAPI();
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

// ======================================
// PROFILE
// ======================================

export const createRecruiterProfile = createAppAsyncThunk<any, any>(
  "recruiter/createRecruiterProfile",
  async (data, { rejectWithValue }) => {
    try {
      return await createRecruiterProfileAPI(data);
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

export const getRecruiterProfile = createAppAsyncThunk<any, void>(
  "recruiter/getRecruiterProfile",
  async (_, { rejectWithValue }) => {
    try {
      return await getRecruiterProfileAPI();
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

export const updateRecruiterProfile = createAppAsyncThunk<any, any>(
  "recruiter/updateRecruiterProfile",
  async (data, { rejectWithValue }) => {
    try {
      return await updateRecruiterProfileAPI(data);
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

export const deleteRecruiterProfile = createAppAsyncThunk<any, void>(
  "recruiter/deleteRecruiterProfile",
  async (_, { rejectWithValue }) => {
    try {
      return await deleteRecruiterProfileAPI();
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

// ======================================
// JOBS
// ======================================

export const createJob = createAppAsyncThunk<any, any>(
  "recruiter/createJob",
  async (data, { rejectWithValue }) => {
    try {
      return await createJobAPI(data);
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

export const getRecruiterJobs = createAppAsyncThunk<any, void>(
  "recruiter/getRecruiterJobs",
  async (_, { rejectWithValue }) => {
    console.log("API HIT");
    try {
      return await getRecruiterJobsAPI();
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

export const updateJob = createAppAsyncThunk<any, any>(
  "recruiter/updateJob",
  async ({ jobId, data }, { rejectWithValue }) => {
    try {
      return await updateJobAPI({ jobId, data });
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

export const deleteJob = createAppAsyncThunk<any, any>(
  "recruiter/deleteJob",
  async (jobId, { rejectWithValue }) => {
    try {
      return await deleteJobAPI(jobId);
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

// ======================================
// APPLICATIONS
// ======================================

export const getApplicationsByJob = createAppAsyncThunk<any, any>(
  "recruiter/getApplicationsByJob",
  async (jobId, { rejectWithValue }) => {
    try {
      return await getApplicationsByJobAPI(jobId);
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

export const updateApplicationStatus = createAppAsyncThunk<any, any>(
  "recruiter/updateApplicationStatus",
  async ({ applicationId, status }, { rejectWithValue }) => {
    try {
      return await updateApplicationStatusAPI({
        applicationId,
        status,
      });
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

export const scheduleInterview = createAppAsyncThunk<any, any>(
  "recruiter/scheduleInterview",
  async ({ applicationId, interviewData }, { rejectWithValue }) => {
    try {
      return await scheduleInterviewAPI({
        applicationId,
        interviewData,
      });
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

export const getRecruiterApplicationDetails = createAppAsyncThunk<any, any>(
  "recruiter/getRecruiterApplicationDetails",
  async (applicationId, { rejectWithValue }) => {
    try {
      return await getRecruiterApplicationDetailsAPI(applicationId);
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);
export const getAllApplications = createAppAsyncThunk<any, void>(
  "recruiter/getAllApplications",
  async (_, { rejectWithValue }) => {
    try {
      return await getAllApplicationsAPI();
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

export const getAllInterviews = createAppAsyncThunk<any, void>(
  "recruiter/getAllInterviews",
  async (_, { rejectWithValue }) => {
    try {
      return await getAllInterviewsAPI();
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

// ============================================
// AI Candidate Ranking
// ============================================

export const getRankedApplicants = createAppAsyncThunk<any, any>(
  "recruiter/getRankedApplicants",
  async (jobId, thunkAPI) => {
    try {
      return await getRankedApplicantsAPI(jobId);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data || {
          message: "Failed to fetch ranked candidates",
        },
      );
    }
  },
);
