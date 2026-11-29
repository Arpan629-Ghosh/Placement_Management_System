import express from "express";

import { authMiddleware } from "../../middlewares/auth/middleware.js";
import {
  getMyNotifications,
  markAllAsRead,
  markAsRead,
} from "../../controllers/Notification/notification.js";
const router = express.Router();
router.use(authMiddleware);

router.get("/", getMyNotifications);
router.patch("/:id/read", markAsRead);
router.patch("/read-all", markAllAsRead);
export default router;
