import type { RequestHandler } from "express";
import { AppError } from "../../errors/AppError.js";

export const isAdmin: RequestHandler = (req, _res, next) => {
  if (req.user.role !== "admin") {
    return next(new AppError(403, "Access denied: Admin only"));
  }
  next();
};

export const isStudent: RequestHandler = (req, _res, next) => {
  if (req.user.role !== "student") {
    return next(new AppError(403, "Access denied: Student only"));
  }
  if(req.user.status !== "active") {
    return next(new AppError(403, "Your account is blocked, contact admin"));
  }
  next();
};

export const isRecruiter: RequestHandler = (req, _res, next) => {
  if (req.user.role !== "recruiter") {
    return next(new AppError(403, "Access denied: Recruiter only"));
  }

  if (req.user.status !== "active") {
    return next(new AppError(403, "Your account is blocked, contact admin"));
  }
  next();
};
