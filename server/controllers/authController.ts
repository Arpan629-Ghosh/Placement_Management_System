import bcrypt from "bcrypt";
import { AppError } from "../errors/AppError.js";
import {
  createEmailOtp,
  createPasswordResetOtp,
  createRefreshSession,
  createUser,
  consumeRefreshSession,
  deleteOtpRecordByEmail,
  deleteOtpRecordById,
  fetchRefreshSession,
  findOtpRecordByEmail,
  findUserByEmail,
  findUserById,
  isUserAlreadyExist,
  revokeActiveRefreshSessions,
  updateUserEmailVerifiedField,
} from "../repository/auth.repository.js";
import { signAccessToken } from "../lib/jwt.js";
import type {
  LoginPayload,
  RefreshUserSessionPayload,
} from "../types/controllerPayload/authPayloadTypes.js";
import type { User } from "../types/models/user.js";
import { sendOTPEmail } from "../services/sendOTPEmail.js";
import { generateRefreshToken, hashRefreshToken } from "../lib/refreshToken.js";
import { env } from "../config/env.js";

export const registerUser = async (
  name: string,
  email: string,
  password: string,
  role: string,
): Promise<User> => {
  if (!email || !password || !role || !name) {
    throw new AppError(400, "name, email, password and role are required!");
  }

  if (password.length < 6) {
    throw new AppError(400, "Password must be atleast 6 character long");
  }

  const normalizeEmail = email.toLowerCase().trim();

  const userExists = await isUserAlreadyExist(normalizeEmail);

  if (userExists) {
    throw new AppError(400, "Email already registered");
  }

  const newUser = await createUser(name, normalizeEmail, password, role);

  return newUser;
};

export const verifyEmail = async (
  email: string,
  otp: string,
): Promise<User> => {
  if (!email || !otp) {
    throw new AppError(400, "Email and OTP are required");
  }

  const normalizeEmail = email.toLowerCase().trim();

  const otpRecord = await findOtpRecordByEmail(normalizeEmail);

  if (!otpRecord?._id) {
    throw new AppError(404, "OTP not found or expired");
  }

  if (otp.length < 6 || otpRecord.otp !== otp) {
    throw new AppError(400, "Invalid OTP");
  }

  if (!otpRecord.expiresAt || otpRecord.expiresAt < new Date()) {
    await deleteOtpRecordById(otpRecord._id);
    throw new AppError(400, "OTP Expired");
  }

  const user = await updateUserEmailVerifiedField(
    normalizeEmail,
    otpRecord._id,
  );

  await deleteOtpRecordById(otpRecord._id);

  return user;
};

export const resendOTP = async (email: string): Promise<void> => {
  if (!email) {
    throw new AppError(400, "Email is required");
  }

  const normalizeEmail = email.toLowerCase().trim();

  const user = await findUserByEmail(normalizeEmail);

  if (!user) {
    throw new AppError(404, "User not found");
  }

  if (user.emailVerified) {
    throw new AppError(404, "Email already verified. No need to resend OTP.");
  }

  await deleteOtpRecordByEmail(normalizeEmail);

  const otp = await createEmailOtp(normalizeEmail);

  await sendOTPEmail(
    "emailVerification",
    "Verify your Email - PMS",
    normalizeEmail,
    otp,
  );
};

export const loginUser = async (
  email: string,
  password: string,
): Promise<LoginPayload> => {
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    throw new AppError(400, "Email and password are required");
  }

  const normalizeEmail = email.trim().toLowerCase();
  const user = await findUserByEmail(normalizeEmail);

  if (!user) {
    throw new AppError(401, "Invalid email or password");
  }

  const isMatch = await bcrypt.compare(password, user.passwordHash);

  if (!isMatch) {
    throw new AppError(401, "Invalid email or password");
  }

  if (!user.emailVerified) {
    throw new AppError(401, "Please verify your email before logging in");
  }

  if (user.status !== "active") {
    throw new AppError(403, `Your account is ${user.status}. Contact admin.`);
  }

  const role = user.role;
  if (!role) {
    throw new AppError(
      403,
      "Your account has no assigned role. Contact admin.",
    );
  }

  const accessToken = signAccessToken({
    id: user._id.toString(),
    email: user.email,
    role,
  });

  const refreshToken = generateRefreshToken();
  const tokenHash = hashRefreshToken(refreshToken);

  const expiresAt = new Date(
    Date.now() + env.refreshTokenExpiresDays * 24 * 60 * 60 * 1000,
  );

  await createRefreshSession(user._id, tokenHash, expiresAt);

  const payload = {
    accessToken,
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role,
      status: user.status,
    },
  };

  return {
    payload,
    refreshToken,
  };
};

export const forgotPassword = async (email: string): Promise<void> => {
  if (!email) {
    throw new AppError(400, "Email is required");
  }

  const normalizeEmail = email.toLowerCase().trim();

  const user = await findUserByEmail(normalizeEmail);

  if (!user) {
    throw new AppError(404, "User not found");
  }

  const otp = await createPasswordResetOtp(user);
  await sendOTPEmail("passwordReset", "Password Reset OTP", user.email, otp);
};

export const verifyResetOtp = async (
  email: string,
  otp: string,
): Promise<void> => {
  if (!email || !otp) {
    throw new AppError(400, "Email and OTP are required");
  }

  const normalizeEmail = email.toLowerCase().trim();
  const user = await findUserByEmail(normalizeEmail);

  if (
    !user ||
    !user.resetPasswordToken ||
    !user.resetPasswordExpires ||
    user.resetPasswordExpires.getTime() <= Date.now()
  ) {
    throw new AppError(400, "Invalid or expired OTP");
  }

  const isMatch = await bcrypt.compare(otp, user.resetPasswordToken);

  if (!isMatch) {
    throw new AppError(400, "Incorrect OTP");
  }
};

export const resetPassword = async (
  email: string,
  otp: string,
  newPassword: string,
): Promise<void> => {
  if (!email || !otp || !newPassword) {
    throw new AppError(400, "All fields are required");
  }

  if (newPassword.length < 6) {
    throw new AppError(400, "Password must be at least 6 characters long");
  }

  const normalizeEmail = email.toLowerCase().trim();
  const user = await findUserByEmail(normalizeEmail);

  if (
    !user ||
    !user.resetPasswordToken ||
    !user.resetPasswordExpires ||
    user.resetPasswordExpires.getTime() <= Date.now()
  ) {
    throw new AppError(400, "Invalid or expired OTP");
  }

  const isMatch = await bcrypt.compare(otp, user.resetPasswordToken);
  if (!isMatch) {
    throw new AppError(400, "Incorrect OTP");
  }

  user.passwordHash = await bcrypt.hash(newPassword, 10);

  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;

  await user.save();
};

export const refreshUserSession = async (
  rawRefreshToken: string,
): Promise<RefreshUserSessionPayload> => {
  if (!rawRefreshToken) {
    throw new AppError(401, "Refresh token is required");
  }

  const oldTokenHash = hashRefreshToken(rawRefreshToken);
  const now = new Date();

  const oldSession = await fetchRefreshSession(oldTokenHash);

  if (!oldSession) {
    throw new AppError(401, "Invalid refresh token");
  }

  if (oldSession.revokedAt) {
    await revokeActiveRefreshSessions(oldSession.userId, now);

    throw new AppError(
      401,
      "Refresh token reuse detected. Please log in again.",
    );
  }

  if (oldSession.expiresAt <= now) {
    throw new AppError(401, "Refresh token has expired. Please log in again.");
  }

  const user = await findUserById(oldSession.userId.toString());

  if (!user || user.status !== "active" || !user.emailVerified || !user.role) {
    await revokeActiveRefreshSessions(oldSession.userId, now);

    throw new AppError(
      401,
      "Your session is no longer valid. Please log in again.",
    );
  }

  const newRefreshToken = generateRefreshToken();
  const newTokenHash = hashRefreshToken(newRefreshToken);

  const consumedSession = await consumeRefreshSession(
    oldTokenHash,
    newTokenHash,
    now,
  );

  if (!consumedSession) {
    await revokeActiveRefreshSessions(oldSession.userId, now);

    throw new AppError(
      401,
      "Refresh token reuse detected. Please log in again.",
    );
  }

  const expiresAt = new Date(
    Date.now() + env.refreshTokenExpiresDays * 24 * 60 * 60 * 1000,
  );

  await createRefreshSession(oldSession.userId, newTokenHash, expiresAt);

  const accessToken = signAccessToken({
    id: oldSession.userId.toString(),
    email: user.email,
    role: user.role,
  });

  return {
    refreshToken: newRefreshToken,
    payload: {
      accessToken,
      user: {
        id: oldSession.userId.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
      },
    },
  };
};

export const getMe = async (
  userId: string,
): Promise<Omit<User, "passwordHash">> => {
  const user = await findUserById(userId);
  if (!user) {
    throw new AppError(404, "User not found");
  }

  return user;
};
