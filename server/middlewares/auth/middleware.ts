import type { RequestHandler } from "express";
import User from "../../models/User.js";
import { AppError } from "../../errors/AppError.js";
import { verifyAccessToken } from "../../lib/jwt.js";

export const authMiddleware: RequestHandler = async (req, _res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
      return next(new AppError(401, "Access token is required!"));
    }

    const token = authHeader.slice("Bearer ".length);

    const decoded = verifyAccessToken(token);

    const user = await User.findById(decoded.id).select("-passwordHash");

    if (!user) {
      return next(new AppError(401, "User no longer exists"));
    }

    if (user.status === "blocked") {
      return next(new AppError(401, "Your account is blocked"));
    }

    req.user = user;

    next();
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Authentication failed";
    next(new AppError(401, message));
  }
};
