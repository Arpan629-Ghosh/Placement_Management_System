import type { RequestHandler } from "express";

import User from "../../models/User.js";
import { AppError } from "../../errors/AppError.js";
import { verifyAccessToken } from "../../lib/jwt.js";

export const authMiddleware: RequestHandler = async (req, _res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
      throw new AppError(401, "Access token is required");
    }

    const token = authHeader.slice("Bearer ".length);

    const decoded = verifyAccessToken(token);

    const user = await User.findById(decoded.id).select("-passwordHash");

    if (!user) {
      throw new AppError(401, "User no longer exists");
    }

    if (user.status !== "active") {
      throw new AppError(403, "Your account is not active");
    }

    if (!user.emailVerified) {
      throw new AppError(403, "Please verify your email");
    }

    req.user = user;

    next();
  } catch (error) {
    next(error);
  }
};