import mongoose from "mongoose";

export interface RefreshSession {
  userId: mongoose.Types.ObjectId;
  tokenHash: string;
  expiresAt: Date;
  revokedAt?: Date | null;
  replacedByTokenHash: string | null;
  createdAt?: Date;
  updatedAt?: Date;
}