import { createAppAsyncThunk } from "@/app/asyncThunk";

import {
  createProfileAPI,
  getProfileAPI,
  updateProfileAPI,
  deleteProfileAPI,
  uploadResumeAPI,
  uploadProfilePictureAPI,
  getJobsAPI,
  applyForJobAPI,
  getApplicationsAPI,
  getApplicationDetailsAPI,
  getDashboardAPI,
  getJobDetailsAPI,
  getApplicationStatusAPI,
  getRecommendedJobsAPI,
} from "./studentApi";

// ======================================
// DASHBOARD
// ======================================

export const getDashboard = createAppAsyncThunk<any, void>(
  "student/getDashboard",
  async (_, { rejectWithValue }) => {
    try {
      return await getDashboardAPI();
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

// ======================================
// CREATE PROFILE
// ======================================

export const createProfile = createAppAsyncThunk<any, any>(
  "student/createProfile",
  async (data, { rejectWithValue }) => {
    try {
      return await createProfileAPI(data);
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

// ======================================
// GET PROFILE
// ======================================

export const getProfile = createAppAsyncThunk<any, void>(
  "student/getProfile",
  async (_, { rejectWithValue }) => {
    try {
      return await getProfileAPI();
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

// ======================================
// UPDATE PROFILE
// ======================================

export const updateProfile = createAppAsyncThunk<any, any>(
  "student/updateProfile",
  async (data, { rejectWithValue }) => {
    try {
      return await updateProfileAPI(data);
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

// ======================================
// DELETE PROFILE
// ======================================

export const deleteProfile = createAppAsyncThunk<any, void>(
  "student/deleteProfile",
  async (_, { rejectWithValue }) => {
    try {
      return await deleteProfileAPI();
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

// ======================================
// UPLOAD RESUME
// ======================================

export const uploadResume = createAppAsyncThunk<any, any>(
  "student/uploadResume",
  async (formData, { rejectWithValue }) => {
    try {
      return await uploadResumeAPI(formData);
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

// ======================================
// UPLOAD PROFILE PICTURE
// ======================================

export const uploadProfilePicture = createAppAsyncThunk<any, any>(
  "student/uploadProfilePicture",
  async (formData, { rejectWithValue }) => {
    try {
      return await uploadProfilePictureAPI(formData);
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

// ======================================
// GET JOBS
// ======================================

export const getJobs = createAppAsyncThunk<any, any>(
  "student/getJobs",
  async (params, { rejectWithValue }) => {
    try {
      return await getJobsAPI(params);
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

export const getJobDetails = createAppAsyncThunk<any, any>(
  "student/getJobDetails",
  async (jobId, { rejectWithValue }) => {
    try {
      return await getJobDetailsAPI(jobId);
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

// ======================================
// APPLY FOR JOB
// ======================================

export const applyForJob = createAppAsyncThunk<any, any>(
  "student/applyForJob",
  async (jobId, { rejectWithValue }) => {
    try {
      return await applyForJobAPI(jobId);
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

// ======================================
// GET APPLICATIONS
// ======================================

export const getApplications = createAppAsyncThunk<any, any>(
  "student/getApplications",
  async (params, { rejectWithValue }) => {
    try {
      return await getApplicationsAPI(params);
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

// ======================================
// GET APPLICATION DETAILS
// ======================================

export const getApplicationDetails = createAppAsyncThunk<any, any>(
  "student/getApplicationDetails",
  async (applicationId, { rejectWithValue }) => {
    try {
      return await getApplicationDetailsAPI(applicationId);
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

// ======================================
// GET APPLICATION STATUS
// ======================================

export const getApplicationStatus = createAppAsyncThunk<any, any>(
  "student/getApplicationStatus",

  async (jobId, { rejectWithValue }) => {
    try {
      return await getApplicationStatusAPI(jobId);
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

// ==============================
// GET JOB RECOMMENDATIONS
// ==============================

export const getRecommendedJobs = createAppAsyncThunk<any, void>(
  "student/getRecommendedJobs",
  async (_, thunkAPI) => {
    try {
      return await getRecommendedJobsAPI();
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data || {
          success: false,
          message: "Unable to fetch recommendations",
        },
      );
    }
  },
);
