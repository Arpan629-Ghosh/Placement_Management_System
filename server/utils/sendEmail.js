import SibApiV3Sdk from "sib-api-v3-sdk";
import { env } from "../config/env.js";

const client = SibApiV3Sdk.ApiClient.instance;

client.authentications["api-key"].apiKey = env.brevoApiKey;

const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();

export const sendEmail = async ({ to, subject, html }) => {
  await apiInstance.sendTransacEmail({
    sender: {
      name: "PMS System",
      email: env.senderEmail,
    },
    to: [{ email: to }],
    subject,
    htmlContent: html,
  });
};
