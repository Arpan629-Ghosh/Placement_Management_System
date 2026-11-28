import dotenv from "dotenv";

dotenv.config();

function checkRequiredEnvVariable(key: string): string {
  const value = process.env[key]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }

  return value;
}

const portValue = process.env.PORT?.trim();
const port = portValue ? Number(portValue) : 5000;
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be an integer between 1 and 65535");
}

export const env = {
  port,
  databaseUrl: checkRequiredEnvVariable("MONGO_URL"),
  jwtSecret: checkRequiredEnvVariable("JWT_SECRET"),
  brevoApiKey: checkRequiredEnvVariable("BREVO_API_KEY"),
  geminiApiKey: checkRequiredEnvVariable("GEMINI_API_KEY"),
  senderEmail: checkRequiredEnvVariable("SENDER_EMAIL"),
  cloudinaryCloudName: checkRequiredEnvVariable("CLOUDINARY_CLOUD_NAME"),
  cloudinaryApiKey: checkRequiredEnvVariable("CLOUDINARY_API_KEY"),
  cloudinarySecretKey: checkRequiredEnvVariable("CLOUDINARY_SECRET_KEY"),
  supabaseUrl: checkRequiredEnvVariable("SUPABASE_URL"),
  supabaseServiceRoleKey: checkRequiredEnvVariable("SUPABASE_SERVICE_ROLE_KEY"),
  productionFrontendUrl: process.env.CLIENT_URL?.trim(),
} as const;
