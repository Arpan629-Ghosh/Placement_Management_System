import mongoose, { Schema } from "mongoose";
import { RefreshSession } from "../types/models/refreshSession.js";

const refreshSessionSchema = new Schema<RefreshSession>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    tokenHash: {
      type: String,
      required: true,
      unique: true,
    },

    expiresAt: {
      type: Date,
      required: true,
    },

    revokedAt: {
      type: Date,
      default: null,
    },

    replacedByTokenHash: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

refreshSessionSchema.index(
  { expiresAt: 1 },
  { expireAfterSeconds: 0 },
);

const RefreshSession = mongoose.model<RefreshSession>(
  "RefreshSession",
  refreshSessionSchema,
);

export default RefreshSession;