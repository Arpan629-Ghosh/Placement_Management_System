import dotenv from "dotenv";

dotenv.config();

function checkRequiredEnvVariable(key: string): string {
  const value = process.env[key]?.trim();

  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }

  return value;
}

function getPositiveIntegerEnv(key: string, fallback: number): number {
  const rawValue = process.env[key]?.trim();

  if (!rawValue) return fallback;

  const value = Number(rawValue);

  if (!Number.isInteger(value) || value <= 0) {
    throw new Error(`${key} must be a positive integer`);
  }

  return value;
}

const portValue = process.env.PORT?.trim();
const port = portValue ? Number(portValue) : 5000;

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be an integer between 1 and 65535");
}

const refreshCookieSameSite =
  process.env.REFRESH_COOKIE_SAME_SITE?.trim() || "lax";

if (!["strict", "lax", "none"].includes(refreshCookieSameSite)) {
  throw new Error(
    "REFRESH_COOKIE_SAME_SITE must be strict, lax, or none",
  );
}

export const env = {
  port,

  databaseUrl: checkRequiredEnvVariable("MONGO_URL"),

  accessTokenSecret:
    process.env.ACCESS_TOKEN_SECRET?.trim() ||
    checkRequiredEnvVariable("JWT_SECRET"),
  jwtAccessExpiresIn: checkRequiredEnvVariable("JWT_ACCESS_EXPIRES_IN"),

  refreshTokenExpiresDays: getPositiveIntegerEnv(
    "REFRESH_TOKEN_EXPIRES_DAYS",
    7,
  ),

  refreshCookieSameSite,

  brevoApiKey: checkRequiredEnvVariable("BREVO_API_KEY"),
  geminiApiKey: checkRequiredEnvVariable("GEMINI_API_KEY"),
  senderEmail: checkRequiredEnvVariable("SENDER_EMAIL"),

  cloudinaryCloudName: checkRequiredEnvVariable("CLOUDINARY_CLOUD_NAME"),
  cloudinaryApiKey: checkRequiredEnvVariable("CLOUDINARY_API_KEY"),
  cloudinarySecretKey: checkRequiredEnvVariable("CLOUDINARY_SECRET_KEY"),

  supabaseUrl: checkRequiredEnvVariable("SUPABASE_URL"),
  supabaseServiceRoleKey: checkRequiredEnvVariable(
    "SUPABASE_SERVICE_ROLE_KEY",
  ),

  productionFrontendUrl: checkRequiredEnvVariable("CLIENT_URL"),
} as const;
