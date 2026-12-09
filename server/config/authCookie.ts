import type { CookieOptions } from "express";
import { env } from "./env.js";

export const REFRESH_COOKIE_NAME = "refreshToken";

export const refreshCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: env.refreshCookieSameSite === "none" || process.env.NODE_ENV === "production",
  sameSite: env.refreshCookieSameSite as CookieOptions["sameSite"],
  path: "/api",
};

export function getRefreshCookieOptions(): CookieOptions {
  return {
    ...refreshCookieOptions,
    maxAge: env.refreshTokenExpiresDays * 24 * 60 * 60 * 1000,
  };
}
