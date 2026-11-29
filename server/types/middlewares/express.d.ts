import type { HydratedDocument } from "mongoose";
import type { User as UserFields } from "../models/user.js";

declare global {
  namespace Express {
    interface Request {
      user: Omit<HydratedDocument<UserFields>, "passwordHash">;
    }
  }
}

export {};
