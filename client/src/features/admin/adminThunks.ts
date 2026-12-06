import { createAppAsyncThunk } from "@/app/asyncThunk";

import {
  getAdminDashboardAPI,
  getDashboardStatsAPI,
  getGraphAnalyticsAPI,
  getRecruitersAPI,
  approveRecruiterAPI,
  rejectRecruiterAPI,
  getUsersAPI,
  updateUserStatusAPI,
  generateReportAPI,
  getReportsAPI,
} from "./adminAPI";

// ======================================
// DASHBOARD
// ======================================

export const getAdminDashboard = createAppAsyncThunk<any, void>(
  "admin/getDashboard",
  async (_, { rejectWithValue }) => {
    try {
      return await getAdminDashboardAPI();
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

export const getDashboardStats = createAppAsyncThunk<any, void>(
  "admin/getDashboardStats",
  async (_, { rejectWithValue }) => {
    try {
      return await getDashboardStatsAPI();
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

export const getGraphAnalytics = createAppAsyncThunk<any, void>(
  "admin/getGraphAnalytics",
  async (_, { rejectWithValue }) => {
    try {
      return await getGraphAnalyticsAPI();
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

// ======================================
// RECRUITER APPROVALS
// ======================================

export const getRecruiters = createAppAsyncThunk<any, void>(
  "admin/getRecruiters",
  async (_, { rejectWithValue }) => {
    try {
      return await getRecruitersAPI();
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

export const approveRecruiter = createAppAsyncThunk<any, any>(
  "admin/approveRecruiter",
  async (recruiterId, { rejectWithValue }) => {
    try {
      return await approveRecruiterAPI(recruiterId);
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

export const rejectRecruiter = createAppAsyncThunk<any, any>(
  "admin/rejectRecruiter",
  async (recruiterId, { rejectWithValue }) => {
    try {
      return await rejectRecruiterAPI(recruiterId);
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

// ======================================
// USER MANAGEMENT
// ======================================

export const getUsers = createAppAsyncThunk<any, any>(
  "admin/getUsers",
  async (params, { rejectWithValue }) => {
    try {
      return await getUsersAPI(params);
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

export const updateUserStatus = createAppAsyncThunk<any, any>(
  "admin/updateUserStatus",
  async (data, { rejectWithValue }) => {
    try {
      return await updateUserStatusAPI(data);
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

// ======================================
// REPORTS
// ======================================

export const generateReport = createAppAsyncThunk<any, void>(
  "admin/generateReport",
  async (_, { rejectWithValue }) => {
    try {
      return await generateReportAPI();
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);

export const getReports = createAppAsyncThunk<any, void>(
  "admin/getReports",
  async (_, { rejectWithValue }) => {
    try {
      return await getReportsAPI();
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  },
);
