import { axiosInstance } from "../axiosInstance";

export const otpVerify = async (phoneNumber: string, code: string) => {
  return axiosInstance.post("/api/auth/otp/verify", {
    phoneNumber,
    code,
  });
};
