import axios from "axios";

export const sendOtpSms = async (phoneNumber: string | undefined, otp: string | undefined) => {
  try {
    const res = await axios({
      method: "post",
      url: "https://api.sms.ir/v1/send/verify",
      headers: {
        "Content-Type": "application/json",
        Accept: "text/plain",
        "x-api-key": process.env.SMS_API_KEY,
      },
      data: {
        mobile: phoneNumber,
        templateId: "628941",
        parameters: [{ name: "OTP", value: otp }],
      },
    });
    return res;
  } catch (error) {
    console.error("Error sending SMS to:", phoneNumber, "Error details:", error);
    return error;
  }
};
