import express from "express";
import cors from "cors";
import "./utils/cron.js";
import "./jobs/jobAnalysisCron.js";
import connectDB from "./config/db.js";
import path from "path";
import { env } from "./config/env.js";
import { apiRouter } from "./routes/index.js";
import { errorHandler } from "./middlewares/errorHandler/errorHandler.js";
import cookieParser from "cookie-parser";

export function createApp() {
  const app = express();

  connectDB();

  //Middleware
  const allowedOrigins = ["http://localhost:5173", env.productionFrontendUrl];

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
          callback(null, true);
        } else {
          callback(new Error("Not allowed by CORS"));
        }
      },
      credentials: true,
    }),
  );

  app.use(express.json()); // Parse JSON req body

  app.use(cookieParser());
  app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

  //test route
  app.get("/", (req, res) => {
    res.send("Placement Management System Server is runnung");
  });

  app.use("/api",apiRouter);

  app.use(errorHandler);

  return app;
}
