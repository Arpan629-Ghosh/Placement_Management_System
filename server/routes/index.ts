import { Router } from "express";
import authRoutes from "./auth/authRoutes.js";
import adminRoutes from "./admin/adminRoutes.js";
import studentRoutes from "./student/studentRoutes.js";
import recruiterRoutes from "./recruiter/recruiterRoutes.js";
import notificationRoutes from "./notification/notificationRoutes.js"

export const apiRouter = Router();

apiRouter.use("/api/auth", authRoutes);
apiRouter.use("/api/admin", adminRoutes);
apiRouter.use("/api/student", studentRoutes);
apiRouter.use("/api/recruiter", recruiterRoutes);
apiRouter.use("/api/notifications", notificationRoutes);