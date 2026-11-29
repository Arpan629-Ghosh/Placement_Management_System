import express from "express";
import { authMiddleware } from "../../middlewares/auth/middleware.js";
import { isStudent } from "../../middlewares/role/middleware.js";
import {
  applyForJob,
  createStudentProfile,
  deleteStudentProfile,
  getApplicationDetails,
  getAvailaibleJobs,
  getMyApplication,
  getStudentProfile,
  updateStudentProfile,
  uploadResume,
  uploadProfilePicture,
  getStudentDashboard,
  getJobDetails,
  getApplicationStatus,
  getRecommendedJobs,
} from "../../controllers/student/studentController.js";
import upload from "../../middlewares/upload/multer.js";
import imageUpload from "../../middlewares/upload/imageUpload.js";

const router = express.Router();

// router.get("/resume/preview", proxyResumePreview);
router.use(authMiddleware, isStudent);

router.get("/dashboard",  getStudentDashboard);

/* ===============================
   Student Profile CRUD
================================= */

// CREATE Profile
router.post("/profile", createStudentProfile);

// GET My Profile
router.get("/profile", getStudentProfile);

// UPDATE My Profile
router.put("/profile", updateStudentProfile);

// DELETE My Profile (optional but clean)
router.delete("/profile", deleteStudentProfile);

router.post(
  "/upload-resume",
  upload.single("resume"),
  uploadResume,
);

router.post(
  "/upload-profile-picture",
  imageUpload.single("profilePicture"),
  uploadProfilePicture,
);

router.get("/jobs", getAvailaibleJobs);

router.post("/apply/:jobId", applyForJob);

router.get("/jobs/:jobId", getJobDetails);

router.get("/applications", getMyApplication);
router.get(
  "/jobs/:jobId/application-status",
  getApplicationStatus,
);

router.get(
  "/applications/:applicationId",
  getApplicationDetails,
);

router.get("/recommended-jobs", getRecommendedJobs);
export default router;
