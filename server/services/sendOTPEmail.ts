import { sendEmail } from "../utils/sendEmail.js";

export const sendOTPEmail = async (messageType: string, subject: string, email: string, otp: string) => {
  let emailBody = "";
  switch(messageType){
    case "emailVerification": 
      emailBody =  `
      <h3>Your Email Verification Code</h3>
      <p>Your OTP is <b>${otp}</b></p>
      <p>This OTP expires in 5 minutes.</p>
      `
      break;
    
    case "passwordReset":
      emailBody = `
      <p>Your password reset OTP is:</p>
      <h2>${otp}</h2>
      <p>This OTP is valid for 10 minutes.</p>
      `
  
  }
  await sendEmail({
    to: email,
    subject: subject,
    html: emailBody,
  });
};