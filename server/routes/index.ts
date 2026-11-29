import { Router } from "express";
import authRoutes from "./auth/authRoutes.js";
import studentRoutes from "./student/studentRoutes.js";
import adminRoutes from "./admin/adminRoutes.js";
import recruiterRoutes from "./recruiter/recruiterRoutes.js";
import notificationRoutes from "./notification/notificationRoutes.js"

export const apiRouter = Router();

apiRouter.use("/auth", authRoutes);
apiRouter.use("/admin", adminRoutes);
apiRouter.use("/student", studentRoutes);
apiRouter.use("/recruiter", recruiterRoutes);
apiRouter.use("/notifications", notificationRoutes);