import express from "express";
import {
  forgotPassword,
  getMe,
  refreshUserSession,
  registerUser,
  resetPassword,
  verifyResetOtp,
} from "../../controllers/authController.js";
import { verifyEmail } from "../../controllers/authController.js";
import { resendOTP } from "../../controllers/authController.js";
import { loginUser } from "../../controllers/authController.js";
import { authMiddleware } from "../../middlewares/auth/middleware.js";
import { getRefreshCookieOptions, REFRESH_COOKIE_NAME, refreshCookieOptions } from "../../config/authCookie.js";
import { hashRefreshToken } from "../../lib/refreshToken.js";
import RefreshSession from "../../models/RefreshSession.js";

const router = express.Router();
router.post("/register", async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    const newUser = await registerUser(name, email, password, role);

    res.status(201).json({
      success: true,
      message:
        "Registration successful. Check your email for OTP verification.",
      payload: {
        userId: newUser._id?.toString(),
      },
    });
  } catch (error) {
    next(error);
  }
});
router.get("/me", authMiddleware, async (req, res, next) => {
  try {
    const user = await getMe(req.user.id);

    res.status(200).json({
      success: true,
      message: "User fetched successfully",
      payload: {
        user: user,
      },
    });
  } catch (error) {
    next(error);
  }
}); // protect middleware (JWT)
router.post("/verify-email", async (req, res, next) => {
  try {
    const { email, otp } = req.body;
    const user = await verifyEmail(email, otp);

    res.status(200).json({
      success: true,
      message: "Email verified successfully",
      payload: {
        userId: user._id?.toString(),
        role: user.role,
        status: user.status,
        emailVerified: user.emailVerified,
      },
    });
  } catch (error) {
    next(error);
  }
});
router.post("/resend-otp", async(req, res, next) => {
  try {
    const {email} = req.body;
    await resendOTP(email);
    res.status(200).json({
      success: true,
      message: "New OTP sent to your email",
      payload: null,
    });
  } catch (error) {
    next(error)
  }
});
router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const { payload, refreshToken } = await loginUser(email, password);

    res.cookie(
      REFRESH_COOKIE_NAME,
      refreshToken,
      getRefreshCookieOptions(),
    );

    res.status(200).json({
      success: true,
      message: "User logged in successfully",
      payload,
    });
  } catch (error) {
    next(error);
  }
});

router.post("/refresh", async (req, res, next) => {
  try {
    const refreshToken = req.cookies?.[REFRESH_COOKIE_NAME];

    const { payload, refreshToken: newRefreshToken } =
      await refreshUserSession(refreshToken);

    res.cookie(
      REFRESH_COOKIE_NAME,
      newRefreshToken,
      getRefreshCookieOptions(),
    );

    res.status(200).json({
      success: true,
      message: "Session refreshed successfully",
      payload,
    });
  } catch (error) {
    next(error);
  }
});

router.post("/logout", async (req, res, next) => {
  try {
    const refreshToken = req.cookies?.[REFRESH_COOKIE_NAME];

    if (refreshToken) {
      const tokenHash = hashRefreshToken(refreshToken);

      await RefreshSession.updateOne(
        {
          tokenHash,
          revokedAt: null,
        },
        {
          $set: { revokedAt: new Date() },
        },
      );
    }

    res.clearCookie(REFRESH_COOKIE_NAME, refreshCookieOptions);

    res.status(200).json({
      success: true,
      message: "Logout successful",
    });
  } catch (error) {
    next(error);
  }
});
router.post("/forgot-password", async(req, res, next) => {
  try {
    const {email} = req.body;
    await forgotPassword(email);
    res.status(200).json({
      success: true,
      message: "OTP sent to registered email",
    });
  } catch (error) {
    next(error)
  }
});

router.post("/verify-reset-otp", async(req, res, next) => {
  try {
    const { email, otp } = req.body;
    await verifyResetOtp(email, otp);
    res.status(200).json({
      success: true,
      message: "OTP verified",
    });
  } catch (error) {
    next(error);
  }
});

router.post("/reset-password", async(req, res, next) => {
  try {
    const { email, otp, newPassword } = req.body;
    await resetPassword(email, otp, newPassword);
    res.status(200).json({
      success: true,
      message: "Password reset successfully",
    });
  } catch (error) {
    next(error);
  }
});

export default router;
