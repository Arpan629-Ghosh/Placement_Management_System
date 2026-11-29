import type { RequestHandler } from "express";
import { AppError } from "../../errors/AppError.js";
import RecruiterProfile from "../../models/RecruiterProfile.js";

export const isRecruiterApproved: RequestHandler = async (req, _res, next) => {
  try {
    const profile = await RecruiterProfile.findOne({
      user: req.user.id,
    });

    if (!profile || profile.approvalStatus !== "approved") {
      return next(
        new AppError(403, "Your account is under review. Approval required."),
      );
    }

    next();
  } catch (error: unknown) {
    console.error(error);
    next(new AppError(500, "Server Error"));
  }
};
