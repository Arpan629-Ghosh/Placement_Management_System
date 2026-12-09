import mongoose from "mongoose";
import type { HydratedDocument } from "mongoose";
import User from "../models/User.js";
import bcrypt from "bcrypt";
import EmailOTP from "../models/EmailOTP.js";
import { sendOTPEmail } from "../services/sendOTPEmail.js";
import { AppError } from "../errors/AppError.js";
import type { User as UserType } from "../types/models/user.js";
import type { EmailOTP as EmailOTPType} from "../types/models/emailOtp.js";
import RefreshSession from "../models/RefreshSession.js";
import type { RefreshSession as RefreshSessionType } from "../types/models/refreshSession.js";

export async function isUserAlreadyExist(email: string): Promise<boolean> {
  const existingUser = await User.findOne({ email });
  if (existingUser) return true;
  return false;
}

export async function createEmailOtp(email:string): Promise<string> {
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

    await EmailOTP.create({
      email,
      otp,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000),
    });

    return otp;
}

export async function createPasswordResetOtp(
  user: HydratedDocument<UserType>,
): Promise<string> {
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  
      const hashedOTP = await bcrypt.hash(otp, 10);
  
      user.resetPasswordToken = hashedOTP;
      user.resetPasswordExpires = new Date(Date.now() + 10 * 60 * 1000);
  
      await user.save();
      return otp;
}

export async function createUser(
  name: string,
  email: string,
  password: string,
  role: string,
): Promise<UserType> {
  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    const passwordHash = await bcrypt.hash(password, 10);

    const [newUser] = await User.create(
      [
        {
          name,
          email,
          passwordHash,
          role: role.toLowerCase(),
        },
      ],
      { session },
    );

    await EmailOTP.deleteMany({ email }, { session });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    await EmailOTP.create(
      [
        {
          email,
          otp,
          expiresAt: new Date(Date.now() + 5 * 60 * 1000),
        },
      ],
      { session },
    );

    await sendOTPEmail("emailVerification", "Verify your Email - PMS", email, otp);

    await session.commitTransaction();

    return newUser;
  } catch (error) {
    await session.abortTransaction();

    console.error("Register Error:", error);
    console.log(
      "Transaction aborted due to error:",
      error instanceof Error ? error.message : String(error),
    );

    throw new AppError(500, "Registration failed. Please try again.");
  } finally {
    session.endSession();
  }
}

export async function findUserById(
  userId: string,
): Promise<Omit<UserType, "passwordHash"> | null> {
  return User.findById(userId).select("-passwordHash");
}

export async function findUserByEmail(
  email: string,
): Promise<HydratedDocument<UserType> | null> {
  return User.findOne({ email });
}


export async function findOtpRecordByEmail(email: string): Promise<EmailOTPType | null>{
  return await EmailOTP.findOne({ email });
}

export async function deleteOtpRecordById(id: mongoose.ObjectId): Promise<void>{
   await EmailOTP.deleteOne({ _id: id });
}

export async function updateUserEmailVerifiedField(
  email: string,
  id: mongoose.ObjectId,
): Promise<UserType> {
  const user = await findUserByEmail(email);

  if (!user) {
    await deleteOtpRecordById(id);
    throw new AppError(404, "User not found");
  }

  user.emailVerified = true;
  await user.save();

  return user;
}

export async function deleteOtpRecordByEmail(email:string): Promise<void> {
  await EmailOTP.deleteMany({ email });
}

export async function createRefreshSession(userId: mongoose.Types.ObjectId, tokenHash: string, expiresAt: Date): Promise<void>{
  await RefreshSession.create({
    userId,
    tokenHash,
    expiresAt,
  });
}

export async function fetchRefreshSession(oldTokenHash: string): Promise<RefreshSessionType | null>{
  return await RefreshSession.findOne({
    tokenHash: oldTokenHash,
  });
}

export async function revokeActiveRefreshSessions(
  userId: mongoose.Types.ObjectId,
  revokedAt: Date,
): Promise<void> {
  await RefreshSession.updateMany(
    { userId, revokedAt: null },
    { $set: { revokedAt } },
  );
}

export async function consumeRefreshSession(
  tokenHash: string,
  replacementTokenHash: string,
  now: Date,
): Promise<boolean> {
  const consumedSession = await RefreshSession.findOneAndUpdate(
    {
      tokenHash,
      revokedAt: null,
      expiresAt: { $gt: now },
    },
    {
      $set: {
        revokedAt: now,
        replacedByTokenHash: replacementTokenHash,
      },
    },
    { new: true },
  );

  return consumedSession !== null;
}

