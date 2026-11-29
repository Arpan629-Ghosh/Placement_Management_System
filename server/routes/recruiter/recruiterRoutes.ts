import express from "express";
import { authMiddleware } from "../../middlewares/auth/middleware.js";
import { isRecruiter } from "../../middlewares/role/middleware.js";
import imageUpload from "../../middlewares/upload/imageUpload.js";
import {
  createRecruiterProfile,
  deleteRecruiterProfile,
  getRecruiterDashboard,
  getRecruiterProfile,
  updateRecruiterProfile,
} from "../../controllers/recruiter/recruiterController.js";
import { isRecruiterApproved } from "../../middlewares/approve-recruiter/isRecruiterApproved.js";
import {
  createJob,
  deleteJob,
  getRecruiterJobs,
  updateJob,
} from "../../controllers/recruiter/jobController.js";
import {
  getAllApplications,
  getAllInterviews,
  getApplicationDetailsForRecruiter,
  getApplicationsByJob,
  scheduleInterview,
  updateApplicationStatus,
} from "../../controllers/recruiter/applicationController.js";
import { getRankedApplicants } from "../../controllers/recruiter/recruiterRankingController.js";

const router = express.Router();
router.use(authMiddleware, isRecruiter);

router.get(
  "/dashboard",
  isRecruiterApproved,
  getRecruiterDashboard,
);

router.post(
  "/profile",
  imageUpload.single("companyLogo"),
  createRecruiterProfile,
);

router.get("/profile", getRecruiterProfile);

router.put(
  "/profile",
  imageUpload.single("companyLogo"),
  updateRecruiterProfile,
);

router.delete("/profile", deleteRecruiterProfile);

router.post(
  "/job",
  isRecruiterApproved,
  createJob,
);

router.get(
  "/job",
  isRecruiterApproved,
  getRecruiterJobs,
);
router.put(
  "/job/:jobId",
  isRecruiterApproved,
  updateJob,
);
router.delete(
  "/job/:jobId",
  isRecruiterApproved,
  deleteJob,
);

router.get(
  "/jobs/:jobId/applications",
  isRecruiterApproved,
  getApplicationsByJob,
);

router.patch(
  "/applications/:applicationId/status",
  isRecruiterApproved,
  updateApplicationStatus,
);

router.post(
  "/applications/:applicationId/interview",
  isRecruiterApproved,
  scheduleInterview,
);

router.get(
  "/applications/:applicationId",
  isRecruiterApproved,
  getApplicationDetailsForRecruiter,
);

router.get(
  "/applications",
  isRecruiterApproved,
  getAllApplications,
);

router.get(
  "/interviews",
  isRecruiterApproved,
  getAllInterviews,
);

router.get(
  "/jobs/:jobId/ranking",
  isRecruiterApproved,
  getRankedApplicants,
);
export default router;
