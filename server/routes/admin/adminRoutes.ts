import express from "express";
import {
  approveRecruiter,
  rejectRecruiter,
  getAllRecruiters,
} from "../../controllers/admin/adminRecruiter.js";

import { authMiddleware } from "../../middlewares/auth/middleware.js";
import { isAdmin } from "../../middlewares/role/middleware.js";
import {
  generateReport,
  getAllUsers,
  getDashboardStats,
  getGraphAnalytics,
  getReports,
  updateUserStatus,
} from "../../controllers/admin/adminController.js";

const router = express.Router();

router.use(authMiddleware, isAdmin);

router.get("/stats", getDashboardStats);

router.get("/recruiters/all", getAllRecruiters);

router.patch("/recruiters/:recruiterId/approve", approveRecruiter);

router.patch("/recruiters/:recruiterId/reject", rejectRecruiter);

router.get("/manage/users", getAllUsers);

router.patch("/manage/user/:userId", updateUserStatus);
router.post("/reports/generate", generateReport);

router.get("/reports", getReports);

router.get("/reports/graph", getGraphAnalytics);

export default router;
